import { saveToken } from '@/lib/token'
import axios from 'axios'
import { useNavigate } from 'react-router'
const api = "https://test-swagger-2ph6.onrender.com"
const Login = () => {
  const navigate = useNavigate()

  async function LoginFn(obj) {
    try {
      const { data } = await axios.post(api + "/auth/login", obj)
      saveToken(data.token)
      if (data.token) {
        navigate("/home")
      }
    } catch (error) {
      console.error(error);

    }
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    let obj = {
      email: e.target.email.value,
      password: e.target.password.value,
    }
    LoginFn(obj)
  }

  return (
    <div>

      <form onSubmit={handleSubmit} className=' grid w-[250px] mx-auto gap-5' action="">

        <input className='p-2 border-2 rounded-2xl' type="text" name='email' placeholder='email' />
        <input className='p-2 border-2 rounded-2xl' type="text" name='password' placeholder='password' />

        <button type='submit'>submit</button>

      </form>





    </div>
  )
}

export default Login