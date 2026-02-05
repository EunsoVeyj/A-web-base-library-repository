import React, { useState } from 'react'

const ManageUsers = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' }
  ])

  const handleDeleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id))
  }

  const handleStatusToggle = (id) => {
    setUsers(users.map(user => 
      user.id === id 
        ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' }
        : user
    ))
  }

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Manage Users</h1>
        
        <div className='bg-white rounded-lg shadow-md overflow-hidden'>
          <table className='w-full'>
            <thead className='bg-blue-900 text-white'>
              <tr>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Name</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Email</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Role</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Status</th>
                <th className='px-6 py-4 text-center text-sm font-semibold'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className='border-b hover:bg-gray-100 transition'>
                  <td className='px-6 py-4 text-gray-900'>{user.name}</td>
                  <td className='px-6 py-4 text-gray-700'>{user.email}</td>
                  <td className='px-6 py-4 text-gray-700'><span className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'>{user.role}</span></td>
                  <td className='px-6 py-4'>
                    <button 
                      onClick={() => handleStatusToggle(user.id)}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        user.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {user.status}
                    </button>
                  </td>
                  <td className='px-6 py-4 text-center'>
                    <button 
                      onClick={() => handleDeleteUser(user.id)}
                      className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition'
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ManageUsers
