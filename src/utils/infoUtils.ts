import {userInstanceState} from "../store/userInstanceSlice";

type userInfoType = keyof userInstanceState
// export const getUserInfo = (key:userInfoType):string| number
const storage = localStorage;
export const getUserInfo =  <K extends userInfoType>(key: K): userInstanceState[K]=>{
    const userInfo = JSON.parse(storage.getItem('userInfo') || '{}');
    if(key) return userInfo[key];
    return userInfo
}
export const getAllUserInfo = ():userInstanceState=>{
    const userInfo = JSON.parse(storage.getItem('userInfo') || '{}');
    return userInfo
}
export const setUserInfo = (param:Partial<userInstanceState>)=>{
    const userInfo = JSON.parse(storage.getItem('userInfo') || '{}');
    const newInfo = {...userInfo,...param};
    storage.setItem('userInfo',JSON.stringify(newInfo))
}
export const clearUserInfo = ()=>{
    storage.removeItem('userInfo') ;
}
