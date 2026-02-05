import React, { useState } from 'react'
import SuperAdminSidebar from './SuperAdminSidebar'
import ManageUsers from './ManageUsers'
import ApproveDeleteRequest from './ApproveDeleteRequest'
import ViewActivityLogs from './ViewActivityLogs'

const SuperAdminDashboard = () => {
  const [activePage, setActivePage] = useState('dashboard')

  const renderPage = () => {
    switch(activePage) {
      case 'manage-users':
        return <ManageUsers />
      case 'approve-delete':
        return <ApproveDeleteRequest />
      case 'activity-logs':
        return <ViewActivityLogs />
      default:
        return (
          <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
            <div className='max-w-6xl'>
              <h1 className='text-3xl font-bold text-gray-900 mb-8'>Super Admin Dashboard</h1>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-900'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Total Users</h3>
                  <p className='text-4xl font-bold text-blue-900'>1,234</p>
                </div>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-yellow-500'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Pending Requests</h3>
                  <p className='text-4xl font-bold text-yellow-500'>8</p>
                </div>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-green-500'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Recent Activities</h3>
                  <p className='text-4xl font-bold text-green-500'>56</p>
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className='flex'>
      <div onClick={(e) => {
        const href = e.target.getAttribute('href')
        if (href && href.startsWith('#')) {
          e.preventDefault()
          const menuId = href.slice(1)
          setActivePage(menuId)
        }
      }}>
        <SuperAdminSidebar />
      </div>
      {renderPage()}
    </div>
  )
}

export default SuperAdminDashboard
