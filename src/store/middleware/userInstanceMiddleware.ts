import { Middleware, MiddlewareAPI } from "redux";
import { clearUserInfo, setUserInfo } from "@utils/infoUtils";

export const userInstanceMiddleware: Middleware = (api: MiddlewareAPI) => (next) => (action:any) => {
    if(action?.type?.startsWith("userInstanceSlice")){
        if(action.payload.token){
            setUserInfo(action.payload);
        }else{
            clearUserInfo();
        }
    }
    return next(action);
  };