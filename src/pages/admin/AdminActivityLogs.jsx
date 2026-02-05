import React from 'react'

const AdminActivityLogs = () => {
  const [logs] = React.useState([
    { id: 1, action: 'Uploaded PDF', details: 'Advanced JavaScript by Kyle Simpson', timestamp: '2026-02-05 14:30:00' },
    { id: 2, action: 'Approved Access', details: 'Student STU001 approved for React Patterns', timestamp: '2026-02-05 13:45:00' },
    { id: 3, action: 'Published PDF', details: 'CSS Mastery made public', timestamp: '2026-02-05 12:00:00' },
    { id: 4, action: 'Rejected Request', details: 'Access request from STU002 rejected', timestamp: '2026-02-04 16:20:00' },
    { id: 5, action: 'PDF Edited', details: 'Updated metadata for Web Development Guide', timestamp: '2026-02-04 11:30:00' },
  ])

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Activity Logs</h1>
        
        <div className='bg-white rounded-lg shadow-md overflow-hidden'>
          <table className='w-full'>
            <thead className='bg-indigo-900 text-white'>
              <tr>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Action</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Details</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id} className='border-b hover:bg-gray-50 transition'>
                  <td className='px-6 py-4 font-semibold text-gray-900'>{log.action}</td>
                  <td className='px-6 py-4 text-gray-700'>{log.details}</td>
                  <td className='px-6 py-4 text-gray-600 text-sm'>{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminActivityLogs
