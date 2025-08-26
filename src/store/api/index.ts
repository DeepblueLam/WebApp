import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { 
  User, 
  Professor, 
  SearchCriteria, 
  SearchResult, 
  Connection, 
  Consultation, 
  Verification, 
  VerificationQuestion,
  Notification,
  LoginForm,
  RegisterForm,
  ProfileForm,
  ApiResponse,
  PaginatedResponse 
} from '../../shared/types';
import type { RootState } from '../index';

/**
 * RTK Query API 切片
 * 定义所有与后端交互的API端点
 */
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
    prepareHeaders: (headers, { getState }) => {
      // 自动添加认证头
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: [
    'User', 
    'Professor', 
    'Connection', 
    'Consultation', 
    'Verification', 
    'Notification'
  ],
  endpoints: (builder) => ({
    // ============ 认证相关 ============
    login: builder.mutation<
      ApiResponse<{ user: User; token: string }>,
      LoginForm
    >({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),

    register: builder.mutation<
      ApiResponse<{ user: User; token: string }>,
      RegisterForm
    >({
      query: (userData) => ({
        url: 'auth/register',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['User'],
    }),

    logout: builder.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: 'auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['User'],
    }),

    refreshToken: builder.mutation<
      ApiResponse<{ token: string }>,
      void
    >({
      query: () => ({
        url: 'auth/refresh',
        method: 'POST',
      }),
    }),

    forgotPassword: builder.mutation<
      ApiResponse<null>,
      { email: string }
    >({
      query: (data) => ({
        url: 'auth/forgot-password',
        method: 'POST',
        body: data,
      }),
    }),

    resetPassword: builder.mutation<
      ApiResponse<null>,
      { token: string; password: string }
    >({
      query: (data) => ({
        url: 'auth/reset-password',
        method: 'POST',
        body: data,
      }),
    }),

    // ============ 用户相关 ============
    getCurrentUser: builder.query<ApiResponse<User>, void>({
      query: () => 'users/me',
      providesTags: ['User'],
    }),

    updateProfile: builder.mutation<
      ApiResponse<User>,
      Partial<ProfileForm>
    >({
      query: (update) => ({
        url: 'users/profile',
        method: 'PATCH',
        body: update,
      }),
      invalidatesTags: ['User'],
    }),

    updateAvatar: builder.mutation<
      ApiResponse<{ avatar: string }>,
      FormData
    >({
      query: (formData) => ({
        url: 'users/avatar',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['User'],
    }),

    // ============ 教授相关 ============
    searchProfessors: builder.query<SearchResult, SearchCriteria>({
      query: (criteria) => ({
        url: 'professors/search',
        params: criteria,
      }),
      providesTags: ['Professor'],
    }),

    getProfessorById: builder.query<ApiResponse<Professor>, string>({
      query: (id) => `professors/${id}`,
      providesTags: (result, error, id) => [{ type: 'Professor', id }],
    }),

    getRecommendedProfessors: builder.query<
      ApiResponse<Professor[]>,
      { limit?: number; page?: number }
    >({
      query: (params) => ({
        url: 'professors/recommendations',
        params,
      }),
      providesTags: ['Professor'],
    }),

    getFeaturedProfessors: builder.query<
      ApiResponse<Professor[]>,
      void
    >({
      query: () => 'professors/featured',
      providesTags: ['Professor'],
    }),

    // ============ 连接相关 ============
    getConnections: builder.query<
      PaginatedResponse<Connection>,
      { page?: number; limit?: number; status?: string }
    >({
      query: (params) => ({
        url: 'connections',
        params,
      }),
      providesTags: ['Connection'],
    }),

    createConnection: builder.mutation<
      ApiResponse<Connection>,
      { professorId: string; message?: string }
    >({
      query: (data) => ({
        url: 'connections',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Connection'],
    }),

    updateConnectionStatus: builder.mutation<
      ApiResponse<Connection>,
      { id: string; status: 'accepted' | 'rejected' }
    >({
      query: ({ id, status }) => ({
        url: `connections/${id}`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['Connection'],
    }),

    deleteConnection: builder.mutation<
      ApiResponse<null>,
      string
    >({
      query: (id) => ({
        url: `connections/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Connection'],
    }),

    // ============ 咨询相关 ============
    getConsultations: builder.query<
      PaginatedResponse<Consultation>,
      { page?: number; limit?: number; status?: string }
    >({
      query: (params) => ({
        url: 'consultations',
        params,
      }),
      providesTags: ['Consultation'],
    }),

    createConsultation: builder.mutation<
      ApiResponse<Consultation>,
      {
        consultantId: string;
        professorId: string;
        content: string;
        duration: number;
      }
    >({
      query: (data) => ({
        url: 'consultations',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Consultation'],
    }),

    updateConsultationStatus: builder.mutation<
      ApiResponse<Consultation>,
      {
        id: string;
        status: 'in_progress' | 'completed' | 'cancelled';
        rating?: number;
        review?: string;
      }
    >({
      query: ({ id, ...data }) => ({
        url: `consultations/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Consultation'],
    }),

    // ============ 验证相关 ============
    getVerificationQuestions: builder.query<
      ApiResponse<VerificationQuestion[]>,
      string
    >({
      query: (professorId) => `professors/${professorId}/verification-questions`,
      providesTags: ['Verification'],
    }),

    submitVerification: builder.mutation<
      ApiResponse<Verification>,
      {
        professorId: string;
        answers: string[];
      }
    >({
      query: ({ professorId, answers }) => ({
        url: `professors/${professorId}/verify`,
        method: 'POST',
        body: { answers },
      }),
      invalidatesTags: ['Verification', 'User'],
    }),

    getVerificationHistory: builder.query<
      PaginatedResponse<Verification>,
      { page?: number; limit?: number }
    >({
      query: (params) => ({
        url: 'verifications',
        params,
      }),
      providesTags: ['Verification'],
    }),

    // ============ 通知相关 ============
    getNotifications: builder.query<
      PaginatedResponse<Notification>,
      { page?: number; limit?: number; unread?: boolean }
    >({
      query: (params) => ({
        url: 'notifications',
        params,
      }),
      providesTags: ['Notification'],
    }),

    markNotificationAsRead: builder.mutation<
      ApiResponse<null>,
      string
    >({
      query: (id) => ({
        url: `notifications/${id}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Notification'],
    }),

    markAllNotificationsAsRead: builder.mutation<
      ApiResponse<null>,
      void
    >({
      query: () => ({
        url: 'notifications/read-all',
        method: 'PATCH',
      }),
      invalidatesTags: ['Notification'],
    }),

    deleteNotification: builder.mutation<
      ApiResponse<null>,
      string
    >({
      query: (id) => ({
        url: `notifications/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Notification'],
    }),

    // ============ 数据统计相关 ============
    getUserStats: builder.query<
      ApiResponse<{
        totalConnections: number;
        totalConsultations: number;
        totalPoints: number;
        verifiedProfessors: number;
      }>,
      void
    >({
      query: () => 'users/stats',
      providesTags: ['User'],
    }),

    getProfessorStats: builder.query<
      ApiResponse<{
        totalProfessors: number;
        totalUniversities: number;
        totalDepartments: number;
        popularResearchAreas: Array<{ name: string; count: number }>;
      }>,
      void
    >({
      query: () => 'professors/stats',
      providesTags: ['Professor'],
    }),

    // ============ 文件上传相关 ============
    uploadFile: builder.mutation<
      ApiResponse<{ url: string; filename: string }>,
      FormData
    >({
      query: (formData) => ({
        url: 'files/upload',
        method: 'POST',
        body: formData,
      }),
    }),
  }),
});

// 导出自动生成的hooks
export const {
  // 认证相关
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,

  // 用户相关
  useGetCurrentUserQuery,
  useUpdateProfileMutation,
  useUpdateAvatarMutation,

  // 教授相关
  useSearchProfessorsQuery,
  useGetProfessorByIdQuery,
  useGetRecommendedProfessorsQuery,
  useGetFeaturedProfessorsQuery,

  // 连接相关
  useGetConnectionsQuery,
  useCreateConnectionMutation,
  useUpdateConnectionStatusMutation,
  useDeleteConnectionMutation,

  // 咨询相关
  useGetConsultationsQuery,
  useCreateConsultationMutation,
  useUpdateConsultationStatusMutation,

  // 验证相关
  useGetVerificationQuestionsQuery,
  useSubmitVerificationMutation,
  useGetVerificationHistoryQuery,

  // 通知相关
  useGetNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
  useDeleteNotificationMutation,

  // 统计相关
  useGetUserStatsQuery,
  useGetProfessorStatsQuery,

  // 文件上传
  useUploadFileMutation,
} = api;