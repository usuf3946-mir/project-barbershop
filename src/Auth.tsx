
import { Navigate, useLocation } from 'react-router'
import type { ReactNode } from 'react'

type AuthProps = {
  children: ReactNode
}

const Auth = ({ children }: AuthProps) => {
  const token = localStorage.getItem('access_token')
  const location = useLocation()

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return <>{children}</>
}

export default Auth
