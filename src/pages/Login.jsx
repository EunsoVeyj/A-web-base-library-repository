import React, { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [error, setError] = useState('')
  const { login } = useContext(AuthContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!username || !password) {
      setError('Username and password are required')
      return
    }

    if (login(username, password, role)) {
      onLogin(role)
    } else {
      setError('Login failed. Please try again.')
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-blue-700'>
      <div className='w-full max-w-md'>
        <div className='bg-white rounded-lg shadow-2xl p-8'>
          <h1 className='text-3xl font-bold text-blue-900 text-center mb-2'>Library Repository</h1>
          <p className='text-gray-600 text-center mb-8'>Digital Library Management System</p>

          <form onSubmit={handleSubmit}>
            <div className='mb-6'>
              <label className='block text-gray-700 font-semibold mb-2'>Username</label>
              <input
                type='text'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-900'
                placeholder='Enter your username'
              />
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 font-semibold mb-2'>Password</label>
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-900'
                placeholder='Enter your password'
              />
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 font-semibold mb-2'>Login As</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-900'
              >
                <option value='user'>Student/User</option>
                <option value='admin'>Admin</option>
                <option value='superadmin'>Super Admin</option>
              </select>
            </div>

            {error && (
              <div className='mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded'>
                {error}
              </div>
            )}

            <button
              type='submit'
              className='w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition'
            >
              Login
            </button>
          </form>

          <p className='text-gray-600 text-sm text-center mt-6'>
            Demo: Use any username and password to login
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
