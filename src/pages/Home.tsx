
import { useNavigate } from 'react-router'
import { removeToken } from '../token'

const Home = () => {
    const navigate = useNavigate()

    const logout = () => {
        removeToken()
        navigate('/login')
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-5">
            <h1 className="text-3xl font-bold">
                Welcome!
            </h1>

            <p>You are logged in</p>

            <button
                onClick={logout}
                className="bg-red-500 text-white px-6 py-2 rounded-lg"
            >
                Logout
            </button>
        </div>
    )
}

export default Home
