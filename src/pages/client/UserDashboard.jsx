import React, { useState } from 'react'
import UserSidebar from './UserSidebar'
import SearchBooks from './SearchBooks'
import MyDownloads from './MyDownloads'
import RequestAccessPermissions from './RequestAccessPermissions'
import PendingRequests from './PendingRequests'
import UserActivityLogs from './UserActivityLogs'

const UserDashboard = ({ onLogout }) => {
  const [activeMenu, setActiveMenu] = useState('dashboard')

  const handleLogout = () => {
    setActiveMenu('logout')
    onLogout()
  }

  const handleRequestAccess = (book) => {
    setActiveMenu('request-access')
  }

  const renderPage = () => {
    switch(activeMenu) {
      case 'search-books':
        return <SearchBooks onRequestAccess={handleRequestAccess} />
      case 'my-downloads':
        return <MyDownloads />
      case 'request-access':
        return <RequestAccessPermissions />
      case 'pending-requests':
        return <PendingRequests />
      case 'activity-logs':
        return <UserActivityLogs />
      default:
        return (
          <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
            <div className='max-w-6xl'>
              <h1 className='text-3xl font-bold text-gray-900 mb-8'>Student Dashboard</h1>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-green-900'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Available Books</h3>
                  <p className='text-4xl font-bold text-green-900'>45</p>
                </div>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Downloaded</h3>
                  <p className='text-4xl font-bold text-blue-500'>12</p>
                </div>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-yellow-500'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Pending Requests</h3>
                  <p className='text-4xl font-bold text-yellow-500'>3</p>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-md p-6 mb-8'>
                <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Welcome to the Digital Library</h2>
                <p className='text-gray-700 mb-4'>
                  Access thousands of books, papers, and educational materials. Search our collection, download public materials, 
                  and request access to private resources.
                </p>
                <div className='grid grid-cols-2 gap-4'>
                  <button onClick={() => setActiveMenu('search-books')} className='bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition'>
                    🔍 Search Books
                  </button>
                  <button onClick={() => setActiveMenu('request-access')} className='bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition'>
                    🔓 Request Access
                  </button>
                </div>
              </div>

              <div className='grid grid-cols-2 gap-6'>
                <div className='bg-green-50 rounded-lg shadow-md p-6 border-l-4 border-green-900'>
                  <h3 className='text-lg font-semibold text-gray-900 mb-2'>📚 Features</h3>
                  <ul className='text-gray-700 space-y-2'>
                    <li>✓ Search books and papers</li>
                    <li>✓ Download public materials</li>
                    <li>✓ Request access to private PDFs</li>
                    <li>✓ Track your downloads</li>
                  </ul>
                </div>
                <div className='bg-blue-50 rounded-lg shadow-md p-6 border-l-4 border-blue-900'>
                  <h3 className='text-lg font-semibold text-gray-900 mb-2'>📊 Your Activity</h3>
                  <ul className='text-gray-700 space-y-2'>
                    <li>Last download: 2 days ago</li>
                    <li>Pending requests: 3</li>
                    <li>Total accessed: 15 PDFs</li>
                    <li>Storage used: 15.8 MB</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  if (activeMenu === 'logout') {
    handleLogout()
  }

  return (
    <div className='flex'>
      <UserSidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      {renderPage()}
    </div>
  )
}

export default UserDashboard
