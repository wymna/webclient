import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { QueryUserResponse } from '@type/user';

const initialState = {
    data: null
} as unknown as QueryUserResponse;

const userManagentSlice = createSlice({
  name: 'userManagentSlice',
  initialState,
  reducers: {
    setManamentList(state, action: PayloadAction<string>) {
      return { ...state };
    },
  },
});

export const { setManamentList } = userManagentSlice.actions;
export default userManagentSlice.reducer;