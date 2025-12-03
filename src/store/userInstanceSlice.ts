import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { User } from '@type/user';

export type userInstanceState = Partial<Omit<User,'creationTime'>> & {token?:string};

const initialState = {
  name: '',
  roles: [],
  email: '',
  gender: 1,
  telephone: '',
  token: '',
  id: 0,
  regions: [],
} as unknown as userInstanceState;

const userInstanceSlice = createSlice({
  name: 'userInstanceSlice',
  initialState,
  reducers: {
    setUserLoginInfo(state, action: PayloadAction<userInstanceState>) {
      return { ...state, ...action.payload };
    },
  },
});

export const { setUserLoginInfo } = userInstanceSlice.actions;
export default userInstanceSlice.reducer;
