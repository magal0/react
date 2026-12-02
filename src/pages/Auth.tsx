import { useEffect } from 'react'
import { useNavigate } from 'react-router'

const Auth = ({ children }) => {
  const token = localStorage.getItem("access_token")
  const navigate = useNavigate()
  useEffect(() => {

    if (!token) {
      navigate('/login')
    }

  }, [navigate])
  return (
    <>
      {children}
    </>
  )
}

export default Auth