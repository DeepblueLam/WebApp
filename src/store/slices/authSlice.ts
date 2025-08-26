import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { User } from '../../shared/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
  rememberMe: boolean
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  loading: false,
  error: null,
  rememberMe: localStorage.getItem('rememberMe') === 'true',
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string; rememberMe: boolean }>) => {
      state.loading = false
      state.isAuthenticated = true
      state.user = action.payload.user
      state.token = action.payload.token
      state.rememberMe = action.payload.rememberMe
      state.error = null
      
      // 保存到localStorage
      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('rememberMe', action.payload.rememberMe.toString())
      if (action.payload.rememberMe) {
        localStorage.setItem('user', JSON.stringify(action.payload.user))
      }
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.error = action.payload
      
      // 清除localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.loading = false
      state.error = null
      state.rememberMe = false
      
      // 清除localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('rememberMe')
    },
    clearError: (state) => {
      state.error = null
    },
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
        // 更新localStorage中的用户信息
        if (state.rememberMe) {
          localStorage.setItem('user', JSON.stringify(state.user))
        }
      }
    },
    initializeAuth: (state) => {
      const token = localStorage.getItem('token')
      const userStr = localStorage.getItem('user')
      const rememberMe = localStorage.getItem('rememberMe') === 'true'
      
      if (token && userStr && rememberMe) {
        try {
          const user = JSON.parse(userStr)
          state.token = token
          state.user = user
          state.isAuthenticated = true
          state.rememberMe = rememberMe
        } catch (error) {
          // 如果解析失败，清除localStorage
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          localStorage.removeItem('rememberMe')
        }
      }
    },
  },
})

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearError,
  updateProfile,
  initializeAuth,
} = authSlice.actions