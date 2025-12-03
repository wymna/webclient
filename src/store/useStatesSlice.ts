import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { UseStates } from '@type/user';

const initialState: UseStates = {
    currentState: 'loginForm',
    states: {
        'loginForm': {
          submit: 'loading'
        },
        'loading': {
          success: 'profile',
          failure: 'error'
        },
        'profile': {
          viewProfile: 'profile',
          logout: 'loginForm'
        },
        'error': {
          tryAgain: 'loading'
        }
      }
};


const userStatesSlice = createSlice({
    name: 'userStatesSlice',
    initialState,
    reducers: {
      setUserState(state, action: PayloadAction<string>) {
        const useCurrentState = state.currentState;
        const name = action.payload;
        console.log("user", action.payload)

        const nextState = state.states[useCurrentState][action.payload]
        return { ...state, currentState: nextState};
      },
    },
  });

  export const { setUserState } = userStatesSlice.actions;
  export default userStatesSlice.reducer;