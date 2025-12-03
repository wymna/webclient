import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { CustomRouteObject, routesConfig } from 'routes';

interface AppState {
  isAutherticate: boolean;
  navExpanded: boolean;
  errorInformation: { [id: string]: customErrorInformation };
  routeConfig: CustomRouteObject[];
}

const initialState = {
  isAutherticate: false,
  navExpanded: false,
  errorInformation: {},
  routeConfig: [],
} as AppState;
export interface customErrorInformation {
  id: string;
  createdAt: string;
  endAt: string;
  message: string;
  status: number;
}
const appSlice = createSlice({
  name: 'appSlice',
  initialState,
  reducers: {
    setLoginStatus(state, action: PayloadAction<boolean>) {
      return { ...state, ...{ isAutherticate: action.payload } };
    },
    setNavExpanded(state, action: PayloadAction<boolean>) {
      return { ...state, ...{ navExpanded: action.payload } };
    },
    setErrorInformation(state, action: PayloadAction<{ message: string; status: number; data: unknown } | any>) {
      console.log(`api error: ${action.payload}`);
      const errorMsg = `${(action.payload.data as any)?.Message || action.payload.message}`;
      const newErrorInformation: customErrorInformation = {
        id: `${Date.now()}-${action.payload.status}`,
        createdAt: `${Date.now()}`,
        endAt: `${Date.now()}`,
        message: errorMsg,
        status: action.payload.status,
      };

      return {
        ...state,
        errorInformation: {
          ...state.errorInformation,
          [newErrorInformation.id]: newErrorInformation,
        },
      };
    },
    removeErrorInformation(state, action: PayloadAction<string>) {
      const { [action.payload]: modifiedInformation, ...rest } = state.errorInformation;
      const newErrorInformation: customErrorInformation = {
        ...modifiedInformation,
        endAt: `${Date.now()}`,
      };
      return {
        ...state,
        errorInformation: {
          ...state.errorInformation,
          [newErrorInformation.id]: newErrorInformation,
        },
      };
    },
    clearAllErrorInformations(state) {
      return {
        ...state,
        errorInformation: {},
      };
    },
  },
});

export const { setLoginStatus, setNavExpanded, setErrorInformation, removeErrorInformation, clearAllErrorInformations } = appSlice.actions;
export default appSlice.reducer;
