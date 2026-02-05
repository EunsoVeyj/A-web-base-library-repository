import React, { useState } from 'react'
import AdminSidebar from './AdminSidebar'
import UploadPDF from './UploadPDF'
import ManagePDFs from './ManagePDFs'
import ApproveAccessRequests from './ApproveAccessRequests'
import AdminActivityLogs from './AdminActivityLogs'

const AdminDashboard = ({ onLogout }) => {
  const [activeMenu, setActiveMenu] = useState('dashboard')

  const handleLogout = () => {
    setActiveMenu('logout')
    onLogout()
  }

  const renderPage = () => {
    switch(activeMenu) {
      case 'upload-pdf':
        return <UploadPDF />
      case 'manage-pdfs':
        return <ManagePDFs />
      case 'approve-access':
        return <ApproveAccessRequests />
      case 'activity-logs':
        return <AdminActivityLogs />
      default:
        return (
          <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
            <div className='max-w-6xl'>
              <h1 className='text-3xl font-bold text-gray-900 mb-8'>Admin Dashboard</h1>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-indigo-900'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Total PDFs</h3>
                  <p className='text-4xl font-bold text-indigo-900'>23</p>
                </div>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-yellow-500'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Pending Requests</h3>
                  <p className='text-4xl font-bold text-yellow-500'>5</p>
                </div>
                <div className='bg-white rounded-lg shadow-md p-6 border-t-4 border-green-500'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Total Downloads</h3>
                  <p className='text-4xl font-bold text-green-500'>1,234</p>
                </div>
              </div>

              <div className='mt-8 bg-white rounded-lg shadow-md p-6'>
                <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Quick Actions</h2>
                <div className='grid grid-cols-2 gap-4'>
                  <button onClick={() => setActiveMenu('upload-pdf')} className='bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 px-6 rounded-lg transition'>
                    📤 Upload New PDF
                  </button>
                  <button onClick={() => setActiveMenu('approve-access')} className='bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 px-6 rounded-lg transition'>
                    ✓ Review Access Requests
                  </button>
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
      <AdminSidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      {renderPage()}
    </div>
  )
}

export default AdminDashboard
