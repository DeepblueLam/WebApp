# 教授连接平台 Web 应用设计文档

## 1. 概述

### 1.1 产品定位
教授连接平台是一个帮助学生与教授建立联系的社交Web应用。通过智能搜索、随机漫游和社交网络功能，让学生能够发现、了解并联系感兴趣的教授，同时为认识教授的用户提供咨询服务平台。

### 1.2 核心价值
- **智能发现**：多维度搜索帮助学生找到合适的教授
- **社交验证**：通过认识教授的用户提供可信的联系渠道
- **知识分享**：构建学术社交网络，促进知识传播
- **咨询服务**：为用户提供教授相关的咨询和指导服务

### 1.3 技术栈
- **前端框架**：React 18 + TypeScript
- **状态管理**：Redux Toolkit + RTK Query
- **路由管理**：React Router v6
- **UI组件库**：Ant Design + 自定义组件
- **样式方案**：Tailwind CSS + CSS-in-JS
- **动画库**：Framer Motion
- **构建工具**：Vite
- **测试框架**：Jest + React Testing Library + Cypress

## 2. 技术架构

### 2.1 整体架构

```mermaid
graph TB
    A[表现层 Presentation Layer] --> B[业务逻辑层 Business Logic Layer]
    B --> C[数据访问层 Data Access Layer]
    C --> D[外部服务层 External Services]
    
    subgraph "表现层"
        A1[React组件]
        A2[路由管理]
        A3[状态管理]
        A4[UI交互]
    end
    
    subgraph "业务逻辑层"
        B1[用户认证]
        B2[教授搜索]
        B3[社交连接]
        B4[咨询服务]
    end
    
    subgraph "数据访问层"
        C1[API客户端]
        C2[缓存管理]
        C3[数据转换]
        C4[错误处理]
    end
    
    subgraph "外部服务"
        D1[认证服务]
        D2[搜索服务]
        D3[通知服务]
        D4[文件存储]
    end
```

### 2.2 前端架构设计

```mermaid
graph LR
    A[App.tsx] --> B[Router配置]
    B --> C[Layout组件]
    C --> D[页面组件]
    
    D --> D1[认证页面]
    D --> D2[搜索页面]
    D --> D3[漫游页面]
    D --> D4[个人中心]
    
    E[状态管理] --> E1[Auth Store]
    E --> E2[Professor Store]
    E --> E3[UI Store]
    
    F[共享组件] --> F1[UI组件]
    F --> F2[业务组件]
    F --> F3[布局组件]
```

### 2.3 模块化目录结构

```
src/
├── components/                 # 共享组件
│   ├── ui/                    # 基础UI组件
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   └── Card/
│   ├── business/              # 业务组件
│   │   ├── ProfessorCard/
│   │   ├── SearchForm/
│   │   └── SwipeCard/
│   └── layout/                # 布局组件
│       ├── Header/
│       ├── Sidebar/
│       └── Footer/
├── modules/                   # 功能模块
│   ├── auth/                  # 认证模块
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   ├── search/                # 搜索模块
│   ├── discovery/             # 漫游发现模块
│   └── profile/               # 个人中心模块
├── shared/                    # 共享资源
│   ├── hooks/                 # 自定义Hooks
│   ├── utils/                 # 工具函数
│   ├── types/                 # TypeScript类型
│   ├── constants/             # 常量定义
│   └── config/                # 配置文件
├── store/                     # 状态管理
│   ├── slices/                # Redux切片
│   ├── middleware/            # 中间件
│   └── api/                   # RTK Query API
└── assets/                    # 静态资源
    ├── images/
    ├── icons/
    └── styles/
```

## 3. 核心功能模块设计

### 3.1 认证模块

#### 3.1.1 组件架构
```mermaid
graph TD
    A[AuthModule] --> B[LoginForm]
    A --> C[RegisterForm]
    A --> D[ForgotPassword]
    A --> E[ProfileSetup]
    
    B --> F[EmailInput]
    B --> G[PasswordInput]
    B --> H[RememberMe]
    
    C --> I[UserInfoForm]
    C --> J[EmailVerification]
    C --> K[PasswordCreation]
```

#### 3.1.2 认证流程
```mermaid
sequenceDiagram
    participant U as 用户
    participant C as 客户端
    participant A as 认证服务
    participant S as 后端服务
    
    U->>C: 提交登录表单
    C->>A: 发送认证请求
    A-->>C: 返回JWT Token
    C->>S: 使用Token访问API
    S-->>C: 返回用户数据
    C-->>U: 显示个人dashboard
```

#### 3.1.3 状态管理
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  rememberMe: boolean;
}

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  university?: string;
  major?: string;
  level: 'undergraduate' | 'graduate' | 'phd' | 'postdoc' | 'faculty';
  points: number;
  createdAt: string;
}
```

### 3.2 搜索模块

#### 3.2.1 搜索组件层次
```mermaid
graph TD
    A[SearchModule] --> B[SearchPanel]
    A --> C[ResultsList]
    A --> D[ProfessorDetail]
    
    B --> B1[SearchForm]
    B --> B2[FilterPanel]
    B --> B3[SortOptions]
    
    C --> C1[ProfessorCard]
    C --> C2[Pagination]
    C --> C3[LoadMore]
    
    D --> D1[BasicInfo]
    D --> D2[Publications]
    D --> D3[Connections]
```

#### 3.2.2 搜索算法流程
```mermaid
flowchart TD
    A[用户输入] --> B{是否有关键词?}
    B -->|是| C[文本匹配]
    B -->|否| D[使用筛选器]
    
    C --> E[计算相关性分数]
    D --> E
    
    E --> F[应用筛选条件]
    F --> G[排序结果]
    G --> H[分页处理]
    H --> I[返回结果]
```

#### 3.2.3 搜索数据模型
```typescript
interface SearchCriteria {
  keyword?: string;
  university?: string;
  department?: string;
  researchAreas?: string[];
  tags?: string[];
  sortBy: 'relevance' | 'citations' | 'recent' | 'alphabetical';
  page: number;
  limit: number;
}

interface Professor {
  id: string;
  name: string;
  title: string;
  university: string;
  department: string;
  email?: string;
  office?: string;
  phone?: string;
  avatar?: string;
  researchAreas: string[];
  keywords: string[];
  publications: Publication[];
  stats: {
    totalPapers: number;
    totalCitations: number;
    hIndex: number;
  };
  socialConnections: number;
  lastUpdated: string;
}
```

### 3.3 漫游发现模块

#### 3.3.1 漫游组件设计
```mermaid
graph TD
    A[DiscoveryModule] --> B[SwipeContainer]
    A --> C[ProgressIndicator]
    A --> D[ActionButtons]
    A --> E[VerificationModal]
    
    B --> B1[CardStack]
    B --> B2[SwipeGestures]
    B --> B3[AnimationContainer]
    
    E --> E1[QuestionForm]
    E --> E2[VerificationResult]
    E --> E3[ConsultantSetup]
```

#### 3.3.2 滑动交互逻辑
```mermaid
stateDiagram-v2
    [*] --> CardVisible
    CardVisible --> SwipeLeft : 向左滑动
    CardVisible --> SwipeRight : 向右滑动
    CardVisible --> SwipeUp : 向上滑动
    
    SwipeLeft --> NextCard : 不感兴趣
    SwipeRight --> ContactRequest : 想要认识
    SwipeUp --> Verification : 声称认识
    
    ContactRequest --> NextCard : 请求已发送
    Verification --> QuestionModal : 开始验证
    QuestionModal --> VerificationResult : 提交答案
    VerificationResult --> ConsultantMode : 验证成功
    VerificationResult --> NextCard : 验证失败
    
    NextCard --> CardVisible : 显示下一张
    NextCard --> Completed : 无更多卡片
```

#### 3.3.3 推荐算法
```typescript
interface RecommendationEngine {
  // 基于用户画像推荐
  getUserBasedRecommendations(userId: string): Promise<Professor[]>;
  
  // 基于协同过滤推荐
  getCollaborativeRecommendations(userId: string): Promise<Professor[]>;
  
  // 基于内容推荐
  getContentBasedRecommendations(userId: string): Promise<Professor[]>;
  
  // 混合推荐策略
  getHybridRecommendations(userId: string): Promise<Professor[]>;
}

interface RecommendationScore {
  professorId: string;
  score: number;
  reasons: string[];
  factors: {
    profileMatch: number;
    researchInterest: number;
    socialConnection: number;
    activityLevel: number;
  };
}
```

## 4. 状态管理架构

### 4.1 Redux Store 结构

```typescript
interface RootState {
  auth: AuthState;
  professors: ProfessorsState;
  search: SearchState;
  discovery: DiscoveryState;
  profile: ProfileState;
  ui: UIState;
}

// RTK Query API 切片
const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Professor', 'User', 'Connection'],
  endpoints: (builder) => ({
    // 教授相关API
    searchProfessors: builder.query<Professor[], SearchCriteria>({
      query: (criteria) => ({
        url: 'professors/search',
        params: criteria,
      }),
      providesTags: ['Professor'],
    }),
    getProfessorById: builder.query<Professor, string>({
      query: (id) => `professors/${id}`,
      providesTags: ['Professor'],
    }),
    // 用户相关API
    updateProfile: builder.mutation<User, Partial<User>>({
      query: (update) => ({
        url: 'users/profile',
        method: 'PATCH',
        body: update,
      }),
      invalidatesTags: ['User'],
    }),
  }),
});
```

### 4.2 数据流管理

```mermaid
sequenceDiagram
    participant UI as React组件
    participant RTK as RTK Query
    participant Cache as 缓存层
    participant API as 后端API
    
    UI->>RTK: 触发查询
    RTK->>Cache: 检查缓存
    alt 缓存命中
        Cache-->>UI: 返回缓存数据
    else 缓存未命中
        RTK->>API: 发送请求
        API-->>RTK: 返回数据
        RTK->>Cache: 更新缓存
        RTK-->>UI: 返回新数据
    end
```

## 5. 组件设计系统

### 5.1 设计令牌 (Design Tokens)

```typescript
// 颜色系统
export const colors = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9',
    600: '#0284c7',
    900: '#0c4a6e',
  },
  semantic: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  neutral: {
    0: '#ffffff',
    50: '#f8fafc',
    100: '#f1f5f9',
    500: '#64748b',
    900: '#0f172a',
  },
};

// 间距系统
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
};

// 字体系统
export const typography = {
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};
```

### 5.2 基础组件设计

#### 5.2.1 Button 组件
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  disabled,
  loading,
  icon,
  onClick,
  children,
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors';
  const variantClasses = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600',
    secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200',
    outline: 'border border-primary-500 text-primary-500 hover:bg-primary-50',
    ghost: 'text-primary-500 hover:bg-primary-50',
  };
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };
  
  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <Spinner className="mr-2" />}
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};
```

### 5.3 业务组件设计

#### 5.3.1 ProfessorCard 组件
```typescript
interface ProfessorCardProps {
  professor: Professor;
  variant: 'search' | 'swipe' | 'list';
  onConnect?: (professorId: string) => void;
  onViewDetail?: (professorId: string) => void;
  onSwipe?: (direction: 'left' | 'right' | 'up') => void;
}

const ProfessorCard: React.FC<ProfessorCardProps> = ({
  professor,
  variant,
  onConnect,
  onViewDetail,
  onSwipe,
}) => {
  const cardContent = (
    <Card variant="outlined" hover={variant !== 'swipe'}>
      <div className="flex items-start space-x-4">
        <Avatar src={professor.avatar} size="lg" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{professor.name}</h3>
          <p className="text-neutral-600">{professor.university} · {professor.department}</p>
          <div className="mt-2">
            <div className="flex flex-wrap gap-1">
              {professor.researchAreas.map((area, index) => (
                <Tag key={index} size="sm">{area}</Tag>
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center space-x-4 text-sm text-neutral-500">
            <span>📚 {professor.stats.totalPapers}篇</span>
            <span>📈 {professor.stats.totalCitations}次引用</span>
            <span>👥 {professor.socialConnections}位用户认识</span>
          </div>
        </div>
      </div>
      
      {variant === 'search' && (
        <div className="mt-4 flex space-x-2">
          <Button size="sm" onClick={() => onViewDetail?.(professor.id)}>
            查看详情
          </Button>
          <Button variant="outline" size="sm" onClick={() => onConnect?.(professor.id)}>
            我想了解
          </Button>
        </div>
      )}
    </Card>
  );

  if (variant === 'swipe') {
    return (
      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        onDragEnd={(event, info) => {
          const threshold = 100;
          if (info.offset.x > threshold) onSwipe?.('right');
          else if (info.offset.x < -threshold) onSwipe?.('left');
          else if (info.offset.y < -threshold) onSwipe?.('up');
        }}
        className="absolute inset-0"
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
};
```

## 6. 测试策略

### 6.1 单元测试 (Jest + React Testing Library)

```typescript
// 组件测试
describe('ProfessorCard', () => {
  const mockProfessor = {
    id: '1',
    name: 'Dr. John Doe',
    university: 'MIT',
    department: 'Computer Science',
    researchAreas: ['Machine Learning', 'AI'],
    stats: { totalPapers: 50, totalCitations: 1200, hIndex: 25 },
    socialConnections: 5,
  };

  it('应该渲染教授基本信息', () => {
    render(<ProfessorCard professor={mockProfessor} variant="search" />);
    
    expect(screen.getByText('Dr. John Doe')).toBeInTheDocument();
    expect(screen.getByText('MIT · Computer Science')).toBeInTheDocument();
  });

  it('应该调用连接回调函数', () => {
    const onConnect = jest.fn();
    render(
      <ProfessorCard 
        professor={mockProfessor} 
        variant="search" 
        onConnect={onConnect}
      />
    );
    
    fireEvent.click(screen.getByText('我想了解'));
    expect(onConnect).toHaveBeenCalledWith('1');
  });
});
```

### 6.2 集成测试

```typescript
// API集成测试
describe('Professor API', () => {
  it('应该正确搜索教授', async () => {
    const store = setupStore();
    const searchCriteria = { keyword: '机器学习', page: 1, limit: 10 };
    
    const result = await store.dispatch(
      api.endpoints.searchProfessors.initiate(searchCriteria)
    );
    
    expect(result.data).toBeDefined();
    expect(result.data?.length).toBeGreaterThan(0);
  });
});
```

### 6.3 端到端测试 (Cypress)

```typescript
// E2E测试
describe('教授搜索流程', () => {
  beforeEach(() => {
    cy.login(); // 自定义登录命令
  });

  it('用户可以搜索并查看教授详情', () => {
    cy.visit('/home/search');
    
    // 输入搜索关键词
    cy.get('[data-testid=search-input]').type('机器学习');
    cy.get('[data-testid=search-button]').click();
    
    // 等待搜索结果
    cy.get('[data-testid=professor-card]').should('be.visible');
    
    // 点击第一个教授卡片
    cy.get('[data-testid=professor-card]').first().click();
    
    // 验证跳转到详情页
    cy.url().should('include', '/professor/');
    cy.get('[data-testid=professor-detail]').should('be.visible');
  });
});
```