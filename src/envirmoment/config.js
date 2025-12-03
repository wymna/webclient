import { el } from "date-fns/locale";

export const baseUrl = (baseUrl) => {
    const origin = window.location.origin;
    if (process.env.MOCK === 'on') {
        return `${origin}/mocks`
    }
    return baseUrl;
}

const getFetchUrl = (backendEnv) => {
    if (backendEnv === 'LOCAL') {
        return 'https://localhost:51533'
    } else if (backendEnv === 'DEV') {
        return 'http://47.120.50.58:7770'
    } else if (backendEnv === 'PROD') {
        return 'http://39.106.225.47:8890'
    } else {
        return ''
    }
}
export const fetchUrl = getFetchUrl(process.env.BACKEND).replace(/\/+$/, '')