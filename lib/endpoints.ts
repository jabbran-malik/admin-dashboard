
const Base_Url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
export const endpoints = {
    AUTH: {
        LOGIN: "/auth/login",
        LOGOUT: "/auth/logout",
        REGISTER: "/auth/register",
    },
    USER: {
        GET_ALL: "/auth/login",
        GET_BY_ID: "/auth/logout",
        DELETE_BY_ID: "/auth/register",
        UPDATE_BY_ID: "/auth/register",
        CREATE: "/auth/register",
    },
}