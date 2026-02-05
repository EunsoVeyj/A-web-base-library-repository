import React from 'react'

const UserSidebar = ({ activeMenu, setActiveMenu }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'search-books', label: 'Search Books' },
    { id: 'my-downloads', label: 'My Downloads' },
    { id: 'request-access', label: 'Request Access' },
    { id: 'pending-requests', label: 'Pending Requests' },
    { id: 'activity-logs', label: 'Activity Logs' },
    { id: 'logout', label: 'Logout' }
  ]

  return (
    <div className='sticky left-0 top-0 w-64 h-screen bg-gradient-to-b from-green-900 to-green-800 text-gray-100 shadow-lg'>
      <div className='px-5 py-6 border-b border-green-700 bg-green-950'>
        <h2 className='text-2xl font-bold text-white'>Student Portal</h2>
        <p className='text-xs text-green-300 mt-1'>Digital Library</p>
      </div>
      <nav>
        <ul className='mt-5'>
          {menuItems.map((item) => (
            <li key={item.id}>
              <button 
                onClick={() => setActiveMenu(item.id)}
                className={`w-full text-left block px-5 py-3 transition-all duration-300 font-medium ${
                  activeMenu === item.id 
                    ? 'bg-green-500 border-l-4 border-yellow-400 pl-4 shadow-md' 
                    : 'hover:bg-green-700'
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

export default UserSidebar
