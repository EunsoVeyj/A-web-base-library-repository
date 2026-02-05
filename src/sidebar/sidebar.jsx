import React, { useState } from 'react'

const Sidebar = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard')

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'profile', label: 'Profile' },
    { id: 'settings', label: 'Settings' },
    { id: 'logout', label: 'Logout' }
  ]

  const handleMenuClick = (menuId) => {
    setActiveMenu(menuId)
  }

  return (
    <div className='sticky left-0 top-0 w-64 h-screen bg-blue-900 text-gray-100 shadow-lg'>
      <div className='px-5 py-6 border-b border-blue-800'>
        <h2 className='text-2xl font-semibold'>Library</h2>
      </div>
      <nav>
        <ul className='mt-5'>
          {menuItems.map((item) => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                onClick={() => handleMenuClick(item.id)}
                className={`block px-5 py-3 transition-colors duration-300 ${
                  activeMenu === item.id 
                    ? 'bg-blue-500 border-l-4 border-blue-400 pl-4' 
                    : 'hover:bg-blue-800'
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

export default Sidebar


