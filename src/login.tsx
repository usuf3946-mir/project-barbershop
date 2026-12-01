
import axios from 'axios'
import { useNavigate } from 'react-router'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { saveToken } from './token'

const api = 'https://test-swagger-2ph6.onrender.com'

const Login = () => {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const login = async (e: FormEvent) => {
        e.preventDefault()
        setError('')

        try {
            const res = await axios.post(api + '/auth/login', {
                email,
                password
            })

            if (res.data.token) {
                saveToken(res.data.token)
                navigate('/')
            } else {
                setError('Token не получен')
            }
        } catch (err) {
            setError('Неправильный Email или Password')
            console.log(err)
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form
                onSubmit={login}
                className="bg-white p-8 rounded-xl shadow-md w-[350px] grid gap-5"
            >
                <h1 className="text-2xl font-bold text-center">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="p-3 border rounded-lg"
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="p-3 border rounded-lg"
                    required
                />

                {error && (
                    <p className="text-red-500">{error}</p>
                )}

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-3 rounded-lg"
                >
                    Login
                </button>
            </form>
        </div>
    )
}

export default Login
