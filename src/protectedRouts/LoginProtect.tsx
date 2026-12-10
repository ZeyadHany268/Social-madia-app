import React from 'react'
import { Navigate } from 'react-router-dom'


export default function LoginProtect({ children }: { children: React.ReactNode }) {
  
    if(localStorage.getItem("token")){
        return <Navigate to="/" replace />
    } else {
      return <>{children}</>;
    }

}
