import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Professor } from '../../shared/types';

interface DiscoveryState {
  // 当前卡片栈
  cardStack: Professor[];
  
  // 当前卡片索引
  currentIndex: number;
  
  // 滑动历史
  swipeHistory: Array<{
    professor: Professor;
    direction: 'left' | 'right' | 'up';
    timestamp: number;
  }>;
  
  // 感兴趣的教授
  interestedProfessors: Professor[];
  
  // 声称认识的教授
  claimedProfessors: Professor[];
  
  // 推荐算法设置
  preferences: {
    researchAreas: string[];
    universities: string[];
    departments: string[];
    excludeViewed: boolean;
  };
  
  // 加载状态
  loading: {
    cards: boolean;
    verification: boolean;
  };
  
  // 错误信息
  error: string | null;
  
  // 验证相关
  verification: {
    isOpen: boolean;
    professor: Professor | null;
    questions: Array<{
      id: string;
      question: string;
      options: string[];
    }>;
    answers: string[];
    currentQuestionIndex: number;
    score: number;
    passed: boolean;
  };
  
  // 统计信息
  stats: {
    totalSwiped: number;
    totalInterested: number;
    totalClaimed: number;
    totalVerified: number;
  };
}

const initialState: DiscoveryState = {
  cardStack: [],
  currentIndex: 0,
  swipeHistory: [],
  interestedProfessors: JSON.parse(localStorage.getItem('interestedProfessors') || '[]'),
  claimedProfessors: JSON.parse(localStorage.getItem('claimedProfessors') || '[]'),
  preferences: {
    researchAreas: [],
    universities: [],
    departments: [],
    excludeViewed: true,
  },
  loading: {
    cards: false,
    verification: false,
  },
  error: null,
  verification: {
    isOpen: false,
    professor: null,
    questions: [],
    answers: [],
    currentQuestionIndex: 0,
    score: 0,
    passed: false,
  },
  stats: {
    totalSwiped: 0,
    totalInterested: 0,
    totalClaimed: 0,
    totalVerified: 0,
  },
};

export const discoverySlice = createSlice({
  name: 'discovery',
  initialState,
  reducers: {
    // 设置卡片栈
    setCardStack: (state, action: PayloadAction<Professor[]>) => {
      state.cardStack = action.payload;
      state.currentIndex = 0;
    },

    // 滑动卡片
    swipeCard: (state, action: PayloadAction<'left' | 'right' | 'up'>) => {
      const direction = action.payload;
      const currentProfessor = state.cardStack[state.currentIndex];
      
      if (currentProfessor) {
        // 记录滑动历史
        state.swipeHistory.push({
          professor: currentProfessor,
          direction,
          timestamp: Date.now(),
        });
        
        // 根据滑动方向处理
        if (direction === 'right') {
          // 感兴趣
          if (!state.interestedProfessors.some(p => p.id === currentProfessor.id)) {
            state.interestedProfessors.push(currentProfessor);
            localStorage.setItem('interestedProfessors', JSON.stringify(state.interestedProfessors));
          }
          state.stats.totalInterested += 1;
        } else if (direction === 'up') {
          // 声称认识
          if (!state.claimedProfessors.some(p => p.id === currentProfessor.id)) {
            state.claimedProfessors.push(currentProfessor);
            localStorage.setItem('claimedProfessors', JSON.stringify(state.claimedProfessors));
          }
          state.stats.totalClaimed += 1;
        }
        
        // 移动到下一张卡片
        state.currentIndex += 1;
        state.stats.totalSwiped += 1;
      }
    },

    // 撤销上一次滑动
    undoSwipe: (state) => {
      if (state.swipeHistory.length > 0 && state.currentIndex > 0) {
        const lastSwipe = state.swipeHistory.pop()!;
        state.currentIndex -= 1;
        
        // 撤销相应的操作
        if (lastSwipe.direction === 'right') {
          state.interestedProfessors = state.interestedProfessors.filter(
            p => p.id !== lastSwipe.professor.id
          );
          localStorage.setItem('interestedProfessors', JSON.stringify(state.interestedProfessors));
          state.stats.totalInterested -= 1;
        } else if (lastSwipe.direction === 'up') {
          state.claimedProfessors = state.claimedProfessors.filter(
            p => p.id !== lastSwipe.professor.id
          );
          localStorage.setItem('claimedProfessors', JSON.stringify(state.claimedProfessors));
          state.stats.totalClaimed -= 1;
        }
        
        state.stats.totalSwiped -= 1;
      }
    },

    // 设置推荐偏好
    setPreferences: (state, action: PayloadAction<Partial<DiscoveryState['preferences']>>) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },

    // 开始验证
    startVerification: (state, action: PayloadAction<{ 
      professor: Professor; 
      questions: DiscoveryState['verification']['questions'] 
    }>) => {
      state.verification = {
        isOpen: true,
        professor: action.payload.professor,
        questions: action.payload.questions,
        answers: new Array(action.payload.questions.length).fill(''),
        currentQuestionIndex: 0,
        score: 0,
        passed: false,
      };
    },

    // 回答问题
    answerQuestion: (state, action: PayloadAction<{ index: number; answer: string }>) => {
      const { index, answer } = action.payload;
      if (state.verification.answers[index] !== undefined) {
        state.verification.answers[index] = answer;
      }
    },

    // 下一个问题
    nextQuestion: (state) => {
      if (state.verification.currentQuestionIndex < state.verification.questions.length - 1) {
        state.verification.currentQuestionIndex += 1;
      }
    },

    // 上一个问题
    prevQuestion: (state) => {
      if (state.verification.currentQuestionIndex > 0) {
        state.verification.currentQuestionIndex -= 1;
      }
    },

    // 提交验证
    submitVerification: (state, action: PayloadAction<{ score: number; passed: boolean }>) => {
      state.verification.score = action.payload.score;
      state.verification.passed = action.payload.passed;
      
      if (action.payload.passed) {
        state.stats.totalVerified += 1;
      }
    },

    // 关闭验证
    closeVerification: (state) => {
      state.verification = {
        isOpen: false,
        professor: null,
        questions: [],
        answers: [],
        currentQuestionIndex: 0,
        score: 0,
        passed: false,
      };
    },

    // 移除感兴趣的教授
    removeInterested: (state, action: PayloadAction<string>) => {
      state.interestedProfessors = state.interestedProfessors.filter(
        p => p.id !== action.payload
      );
      localStorage.setItem('interestedProfessors', JSON.stringify(state.interestedProfessors));
    },

    // 移除声称认识的教授
    removeClaimed: (state, action: PayloadAction<string>) => {
      state.claimedProfessors = state.claimedProfessors.filter(
        p => p.id !== action.payload
      );
      localStorage.setItem('claimedProfessors', JSON.stringify(state.claimedProfessors));
    },

    // 设置加载状态
    setLoading: (state, action: PayloadAction<{ type: keyof DiscoveryState['loading']; loading: boolean }>) => {
      state.loading[action.payload.type] = action.payload.loading;
    },

    // 设置错误信息
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // 清除错误
    clearError: (state) => {
      state.error = null;
    },

    // 重置卡片栈
    resetCards: (state) => {
      state.cardStack = [];
      state.currentIndex = 0;
    },

    // 重置滑动历史
    resetSwipeHistory: (state) => {
      state.swipeHistory = [];
    },

    // 重置统计
    resetStats: (state) => {
      state.stats = {
        totalSwiped: 0,
        totalInterested: 0,
        totalClaimed: 0,
        totalVerified: 0,
      };
    },

    // 重置状态
    resetState: (state) => {
      state.cardStack = [];
      state.currentIndex = 0;
      state.swipeHistory = [];
      state.loading = {
        cards: false,
        verification: false,
      };
      state.error = null;
      state.verification = initialState.verification;
    },
  },
});

export const {
  setCardStack,
  swipeCard,
  undoSwipe,
  setPreferences,
  startVerification,
  answerQuestion,
  nextQuestion,
  prevQuestion,
  submitVerification,
  closeVerification,
  removeInterested,
  removeClaimed,
  setLoading,
  setError,
  clearError,
  resetCards,
  resetSwipeHistory,
  resetStats,
  resetState,
} = discoverySlice.actions;

// 选择器
export const selectCardStack = (state: { discovery: DiscoveryState }) => 
  state.discovery.cardStack;

export const selectCurrentCard = (state: { discovery: DiscoveryState }) => 
  state.discovery.cardStack[state.discovery.currentIndex] || null;

export const selectCurrentIndex = (state: { discovery: DiscoveryState }) => 
  state.discovery.currentIndex;

export const selectInterestedProfessors = (state: { discovery: DiscoveryState }) => 
  state.discovery.interestedProfessors;

export const selectClaimedProfessors = (state: { discovery: DiscoveryState }) => 
  state.discovery.claimedProfessors;

export const selectDiscoveryPreferences = (state: { discovery: DiscoveryState }) => 
  state.discovery.preferences;

export const selectVerification = (state: { discovery: DiscoveryState }) => 
  state.discovery.verification;

export const selectDiscoveryStats = (state: { discovery: DiscoveryState }) => 
  state.discovery.stats;

export const selectDiscoveryLoading = (state: { discovery: DiscoveryState }) => 
  state.discovery.loading;

export const selectDiscoveryError = (state: { discovery: DiscoveryState }) => 
  state.discovery.error;

export const selectHasMoreCards = (state: { discovery: DiscoveryState }) => 
  state.discovery.currentIndex < state.discovery.cardStack.length;

export const selectCanUndo = (state: { discovery: DiscoveryState }) => 
  state.discovery.swipeHistory.length > 0 && state.discovery.currentIndex > 0;

export default discoverySlice.reducer;