import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RouterProps, useLocation, useMatch, useNavigate, useResolvedPath } from 'react-router';
import { RootState } from 'store';
import { CustomRouteObject, routesConfig } from '../routes';
import { getUserInfo } from '@utils/infoUtils';


export const useIsLogin = ()=>{
  const { pathname, search, hash } = useLocation();
  let isLogin = useMemo(()=>{
      if(getUserInfo("token"))return true;
      return false;
  },[pathname])
  return isLogin;
};



