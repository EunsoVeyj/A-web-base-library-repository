import React, { useState } from 'react'

const ViewActivityLogs = () => {
  const [logs] = useState([
    { id: 1, userId: 'USER123', userName: 'John Doe', action: 'Login', timestamp: '2026-02-05 10:30:00', details: 'Login successful from IP 192.168.1.1' },
    { id: 2, userId: 'USER456', userName: 'Jane Smith', action: 'File Upload', timestamp: '2026-02-05 10:15:00', details: 'Uploaded document_2026.pdf (2.5 MB)' },
    { id: 3, userId: 'USER789', userName: 'Bob Johnson', action: 'Logout', timestamp: '2026-02-05 09:45:00', details: 'Logout successful' },
    { id: 4, userId: 'USER123', userName: 'John Doe', action: 'File Download', timestamp: '2026-02-05 09:30:00', details: 'Downloaded report_2026.xlsx' },
    { id: 5, userId: 'ADMIN01', userName: 'Admin User', action: 'User Deleted', timestamp: '2026-02-05 09:00:00', details: 'Deleted user account USER111' },
  ])

  const getActionColor = (action) => {
    switch(action) {
      case 'Login':
        return 'bg-green-100 text-green-800'
      case 'Logout':
        return 'bg-yellow-100 text-yellow-800'
      case 'File Upload':
      case 'File Download':
        return 'bg-blue-100 text-blue-800'
      case 'User Deleted':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Activity Logs</h1>
        
        <div className='bg-white rounded-lg shadow-md overflow-hidden'>
          <table className='w-full'>
            <thead className='bg-blue-900 text-white'>
              <tr>
                <th className='px-6 py-4 text-left text-sm font-semibold'>User Name</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Action</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Timestamp</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Details</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id} className='border-b hover:bg-gray-100 transition'>
                  <td className='px-6 py-4 text-gray-900 font-medium'>{log.userName}</td>
                  <td className='px-6 py-4'>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getActionColor(log.action)}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className='px-6 py-4 text-gray-700 text-sm'>{log.timestamp}</td>
                  <td className='px-6 py-4 text-gray-600 text-sm'>{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='mt-6 flex justify-between items-center'>
          <p className='text-gray-600'>Total logs: {logs.length}</p>
          <button className='bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded transition'>
            Export Logs
          </button>
        </div>
      </div>
    </div>
  )
}

export default ViewActivityLogs
