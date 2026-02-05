import React, { useState } from 'react'

const SuperAdminSidebar = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard')

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'manage-users', label: 'Manage Users' },
    { id: 'approve-delete', label: 'Approve Delete Request' },
    { id: 'activity-logs', label: 'View Activity Logs' },
    { id: 'settings', label: 'Settings' },
    { id: 'logout', label: 'Logout' }
  ]

  const handleMenuClick = (menuId) => {
    setActiveMenu(menuId)
  }

  return (
    <div className='sticky left-0 top-0 w-64 h-screen bg-gradient-to-b from-blue-900 to-blue-800 text-gray-100 shadow-lg'>
      <div className='px-5 py-6 border-b border-blue-700 bg-blue-950'>
        <h2 className='text-2xl font-bold text-white'>Super Admin</h2>
        <p className='text-xs text-blue-300 mt-1'>Admin Panel</p>
      </div>
      <nav>
        <ul className='mt-5'>
          {menuItems.map((item) => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                onClick={() => handleMenuClick(item.id)}
                className={`block px-5 py-3 transition-all duration-300 font-medium ${
                  activeMenu === item.id 
                    ? 'bg-blue-500 border-l-4 border-yellow-400 pl-4 shadow-md' 
                    : 'hover:bg-blue-700'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default SuperAdminSidebar
