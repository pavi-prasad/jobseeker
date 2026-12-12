
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/authSlice'
import { useNavigate, Link } from 'react-router-dom'

const Navbar = () => {

    const user = useSelector((s) => s.auth.user)
    const token = useSelector((s) => s.auth.token)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        navigate('/login')
    }

    return (
        <nav className="bg-blue-950 text-white px-8 py-4 shadow-lg">
            <div className="flex justify-between items-center">

                <h1 className="text-2xl font-bold text-blue-400">
                    GetJob
                </h1>

                <div className="flex items-center gap-8">

                    <Link
                        to="/"
                        className="hover:text-blue-400 transition duration-300 font-medium"
                    >
                        Home
                    </Link>

                    {
                        user && token ? (
                            <div className="flex items-center gap-5">

                                <h2 className="text-gray-200 font-medium">
                                    Welcome, <span className="text-blue-400 font-bold">{user.username}</span>
                                </h2>

                                <button
                                    onClick={handleLogout}
                                    className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-semibold transition duration-300"
                                >
                                    Logout
                                </button>

                            </div>
                        ) : (
                            <div className="flex items-center gap-4">

                                <Link
                                    to="/login"
                                    className="hover:text-blue-400 transition duration-300"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-semibold transition duration-300"
                                >
                                    Register
                                </Link>

                            </div>
                        )
                    }

                </div>
            </div>
        </nav>
    )
}

export default Navbar
