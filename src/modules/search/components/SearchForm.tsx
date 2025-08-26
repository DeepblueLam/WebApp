import React, { useState, useRef, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { 
  setKeyword, 
  setSortBy, 
  setUniversity, 
  setDepartment, 
  addResearchArea, 
  removeResearchArea,
  toggleAdvancedSearch,
  resetCriteria 
} from '@/store/slices/searchSlice';
import { useSearchProfessorsQuery } from '@/store/api';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { cn } from '@/shared/utils/theme';

/**
 * 搜索图标
 */
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

/**
 * 筛选图标
 */
const FilterIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
  </svg>
);

/**
 * 重置图标
 */
const ResetIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

/**
 * 热门搜索标签组件
 */
const PopularTags: React.FC<{ onTagClick: (tag: string) => void }> = ({ onTagClick }) => {
  const popularTags = [
    '机器学习', '人工智能', '计算机视觉', '自然语言处理',
    '数据挖掘', '深度学习', '区块链', '量子计算'
  ];

  return (
    <div className="mb-4">
      <h3 className="text-sm font-medium text-neutral-700 mb-2">热门搜索</h3>
      <div className="flex flex-wrap gap-2">
        {popularTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagClick(tag)}
            className="px-3 py-1 text-sm bg-neutral-100 hover:bg-primary-50 hover:text-primary-600 rounded-full transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * 研究领域标签组件
 */
const ResearchAreaTags: React.FC<{
  selectedAreas: string[];
  onAdd: (area: string) => void;
  onRemove: (area: string) => void;
}> = ({ selectedAreas, onAdd, onRemove }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    const area = inputValue.trim();
    if (area && !selectedAreas.includes(area)) {
      onAdd(area);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-2">
        研究领域
      </label>
      <div className="flex space-x-2 mb-2">
        <Input
          placeholder="输入研究领域..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          size="sm"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAdd}
          disabled={!inputValue.trim()}
        >
          添加
        </Button>
      </div>
      {selectedAreas.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedAreas.map((area) => (
            <span
              key={area}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-700"
            >
              {area}
              <button
                onClick={() => onRemove(area)}
                className="ml-2 text-primary-500 hover:text-primary-700"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * 搜索表单组件
 */
const SearchForm: React.FC<{ onSearch?: () => void }> = ({ onSearch }) => {
  const dispatch = useAppDispatch();
  const criteria = useAppSelector(state => state.search.criteria);
  const showAdvancedSearch = useAppSelector(state => state.search.showAdvancedSearch);
  const searchHistory = useAppSelector(state => state.search.history);
  
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeywordChange = (value: string) => {
    dispatch(setKeyword(value));
    setShowSuggestions(value.length > 0);
  };

  const handleSearch = () => {
    if (criteria.keyword?.trim()) {
      onSearch?.();
      setShowSuggestions(false);
    }
  };

  const handleTagClick = (tag: string) => {
    dispatch(setKeyword(tag));
    handleSearch();
  };

  const handleReset = () => {
    dispatch(resetCriteria());
    inputRef.current?.focus();
  };

  const sortOptions = [
    { value: 'relevance', label: '相关度' },
    { value: 'citations', label: '引用数' },
    { value: 'recent', label: '最新发表' },
    { value: 'alphabetical', label: '字母顺序' },
  ];

  return (
    <Card className="w-full">
      {/* 主搜索框 */}
      <div className="relative mb-4">
        <Input
          ref={inputRef}
          placeholder="搜索教授、大学、研究领域..."
          prefix={<SearchIcon />}
          suffix={
            criteria.keyword && (
              <button
                onClick={() => dispatch(setKeyword(''))}
                className="text-neutral-400 hover:text-neutral-600"
              >
                ×
              </button>
            )
          }
          value={criteria.keyword}
          onChange={(e) => handleKeywordChange(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          onFocus={() => setShowSuggestions((criteria.keyword?.length || 0) > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          size="lg"
          block
        />

        {/* 搜索建议和历史 */}
        {showSuggestions && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-neutral-200 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
            {searchHistory.length > 0 && (
              <div className="p-3 border-b border-neutral-100">
                <h4 className="text-sm font-medium text-neutral-700 mb-2">搜索历史</h4>
                <div className="space-y-1">
                  {searchHistory.slice(0, 5).map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleTagClick(item)}
                      className="w-full text-left px-2 py-1 text-sm text-neutral-600 hover:bg-neutral-50 rounded"
                    >
                      🕒 {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 搜索操作按钮 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex space-x-2">
          <Button
            variant="primary"
            icon={<SearchIcon />}
            onClick={handleSearch}
            disabled={!criteria.keyword?.trim()}
          >
            搜索
          </Button>
          
          <Button
            variant="outline"
            icon={<FilterIcon />}
            onClick={() => dispatch(toggleAdvancedSearch())}
          >
            {showAdvancedSearch ? '收起筛选' : '高级筛选'}
          </Button>
          
          <Button
            variant="ghost"
            icon={<ResetIcon />}
            onClick={handleReset}
          >
            重置
          </Button>
        </div>

        {/* 排序选择 */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-neutral-600">排序:</span>
          <select
            value={criteria.sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as any))}
            className="text-sm border border-neutral-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 热门搜索标签 */}
      {!showAdvancedSearch && (
        <PopularTags onTagClick={handleTagClick} />
      )}

      {/* 高级搜索面板 */}
      {showAdvancedSearch && (
        <div className="border-t border-neutral-200 pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 学校筛选 */}
            <Input
              label="学校"
              placeholder="输入学校名称..."
              value={criteria.university || ''}
              onChange={(e) => dispatch(setUniversity(e.target.value))}
            />

            {/* 院系筛选 */}
            <Input
              label="院系"
              placeholder="输入院系名称..."
              value={criteria.department || ''}
              onChange={(e) => dispatch(setDepartment(e.target.value))}
            />
          </div>

          {/* 研究领域标签 */}
          <ResearchAreaTags
            selectedAreas={criteria.researchAreas || []}
            onAdd={(area) => dispatch(addResearchArea(area))}
            onRemove={(area) => dispatch(removeResearchArea(area))}
          />
        </div>
      )}
    </Card>
  );
};

export default SearchForm;