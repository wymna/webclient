import { isRejectedWithValue } from "@reduxjs/toolkit";
import { Middleware, MiddlewareAPI } from "redux";
import { setErrorInformation } from "@store/appSlice";

export const errorHandMiddleware: Middleware = (api: MiddlewareAPI) => (next) => (action) => {

  try {
    if (isRejectedWithValue(action)) {
      const { error } = action.payload.data;
      if (error) {
        next(setErrorInformation(error));
      } else {
        next(setErrorInformation(action.payload ?? "unknown"));
      }
    }
    return next(action);
  } catch (error) {
    next(setErrorInformation(action.payload ?? "unknown"));
  }
};