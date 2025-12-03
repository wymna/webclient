import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type AuthUser = {
  username: string
  roles?: string[]
}

export type AuthState = {
  status: 'idle' | 'loading' | 'error' | 'authenticated'
  token: string | null
  user: AuthUser | null
  error: string | null
}

const initialState: AuthState = {
  status: 'idle',
  token: null,
  user: null,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.status = 'loading'
      state.error = null
    },
    loginSuccess(state, action: PayloadAction<{ token: string; user: AuthUser }>) {
      state.status = 'authenticated'
      state.token = action.payload.token
      state.user = action.payload.user
      state.error = null
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.status = 'error'
      state.error = action.payload
      state.token = null
      state.user = null
    },
    logout(state) {
      state.status = 'idle'
      state.token = null
      state.user = null
      state.error = null
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions
export default authSlice.reducer

export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.status === 'authenticated'
export const selectAuthStatus = (state: { auth: AuthState }) => state.auth.status
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error
export const selectAuthUser = (state: { auth: AuthState }) => state.auth.user