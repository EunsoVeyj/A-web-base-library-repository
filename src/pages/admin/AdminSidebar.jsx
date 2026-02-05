import React, { useState } from 'react'

const AdminSidebar = ({ activeMenu, setActiveMenu }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'upload-pdf', label: 'Upload PDF' },
    { id: 'manage-pdfs', label: 'Manage PDFs' },
    { id: 'approve-access', label: 'Approve Access Requests' },
    { id: 'activity-logs', label: 'Activity Logs' },
    { id: 'logout', label: 'Logout' }
  ]

  return (
    <div className='sticky left-0 top-0 w-64 h-screen bg-gradient-to-b from-indigo-900 to-indigo-800 text-gray-100 shadow-lg'>
      <div className='px-5 py-6 border-b border-indigo-700 bg-indigo-950'>
        <h2 className='text-2xl font-bold text-white'>Admin Panel</h2>
        <p className='text-xs text-indigo-300 mt-1'>Content Manager</p>
      </div>
      <nav>
        <ul className='mt-5'>
          {menuItems.map((item) => (
            <li key={item.id}>
              <button 
                onClick={() => setActiveMenu(item.id)}
                className={`w-full text-left block px-5 py-3 transition-all duration-300 font-medium ${
                  activeMenu === item.id 
                    ? 'bg-indigo-500 border-l-4 border-yellow-400 pl-4 shadow-md' 
                    : 'hover:bg-indigo-700'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default AdminSidebar
