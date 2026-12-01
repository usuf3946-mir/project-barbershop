
import { Navigate } from 'react-router'
import { getToken } from './token'
import type { ReactNode } from 'react'

const Auth = ({ children }: { children: ReactNode }) => {
    const token = getToken()

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default Auth
