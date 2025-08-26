import React, { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import SearchForm from '@/modules/search/components/SearchForm';
import ProfessorCard from '@/components/business/ProfessorCard';
import { Professor } from '@/shared/types';

/**
 * 搜索页面组件
 */
const SearchPage: React.FC = () => {
  const searchResults = useAppSelector(state => state.search.results);
  const isSearching = useAppSelector(state => state.search.loading.search);
  const searchStats = useAppSelector(state => state.search.stats);
  const viewMode = useAppSelector(state => state.search.viewMode);
  
  const [currentResults] = useState<Professor[]>([
    // 模拟数据
    {
      id: '1',
      name: 'Dr. Alice Johnson',
      title: '教授',
      university: '清华大学',
      department: '计算机科学与技术系',
      researchAreas: ['机器学习', '人工智能', '数据挖掘'],
      keywords: ['deep learning', 'neural networks'],
      stats: {
        totalPapers: 85,
        totalCitations: 2150,
        hIndex: 32,
        recentPapers: 8,
      },
      socialConnections: 15,
      lastUpdated: '2024-01-01',
      publications: [],
    },
    {
      id: '2',
      name: 'Dr. Bob Chen',
      title: '副教授',
      university: '北京大学',
      department: '信息科学技术学院',
      researchAreas: ['计算机视觉', '模式识别'],
      keywords: ['computer vision', 'pattern recognition'],
      stats: {
        totalPapers: 42,
        totalCitations: 1280,
        hIndex: 24,
        recentPapers: 5,
      },
      socialConnections: 8,
      lastUpdated: '2024-01-01',
      publications: [],
    },
  ]);

  const handleSearch = () => {
    // 搜索逻辑将由SearchForm内部处理
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        {/* 搜索表单 */}
        <div className="mb-8">
          <SearchForm onSearch={handleSearch} />
        </div>

        {/* 搜索结果统计 */}
        {searchStats.totalResults > 0 && (
          <div className="mb-6">
            <p className="text-neutral-600">
              找到 <span className="font-semibold">{searchStats.totalResults}</span> 位教授
              （用时 {searchStats.searchTime}ms）
            </p>
          </div>
        )}

        {/* 加载状态 */}
        {isSearching && (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
            <p className="mt-4 text-neutral-600">搜索中...</p>
          </div>
        )}

        {/* 搜索结果 */}
        {!isSearching && currentResults.length > 0 && (
          <div className="space-y-6">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentResults.map((professor) => (
                  <ProfessorCard
                    key={professor.id}
                    professor={professor}
                    variant="grid"
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {currentResults.map((professor) => (
                  <ProfessorCard
                    key={professor.id}
                    professor={professor}
                    variant="search"
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* 无结果状态 */}
        {!isSearching && currentResults.length === 0 && searchStats.totalResults === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">
              输入关键词开始搜索
            </h3>
            <p className="text-neutral-600">
              尝试搜索教授姓名、大学、研究领域等
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;