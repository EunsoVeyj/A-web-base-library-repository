import React from 'react'

const UserActivityLogs = () => {
  const [logs] = React.useState([
    { id: 1, action: 'Downloaded PDF', details: 'Advanced JavaScript', timestamp: '2026-02-05 14:30:00' },
    { id: 2, action: 'Requested Access', details: 'Request sent for React Patterns', timestamp: '2026-02-05 12:15:00' },
    { id: 3, action: 'Viewed PDF', details: 'Viewed CSS Mastery', timestamp: '2026-02-04 16:45:00' },
    { id: 4, action: 'Access Approved', details: 'Admin approved access to Advanced TypeScript', timestamp: '2026-02-03 11:20:00' },
    { id: 5, action: 'Downloaded PDF', details: 'Web Development Handbook', timestamp: '2026-02-01 15:30:00' },
  ])

  const getActionIcon = (action) => {
    switch(action) {
      case 'Downloaded PDF':
        return '📥'
      case 'Requested Access':
        return '🔓'
      case 'Viewed PDF':
        return '👁️'
      case 'Access Approved':
        return '✅'
      default:
        return '📝'
    }
  }

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Activity Logs</h1>
        
        <div className='bg-white rounded-lg shadow-md overflow-hidden'>
          <table className='w-full'>
            <thead className='bg-green-900 text-white'>
              <tr>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Action</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Details</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log.id} className='border-b hover:bg-gray-50 transition'>
                  <td className='px-6 py-4 text-gray-900 font-semibold'>{getActionIcon(log.action)} {log.action}</td>
                  <td className='px-6 py-4 text-gray-700'>{log.details}</td>
                  <td className='px-6 py-4 text-gray-600 text-sm'>{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='mt-6 p-4 bg-white rounded-lg shadow-md'>
          <p className='text-gray-700'><span className='font-semibold'>Total Activities:</span> {logs.length}</p>
        </div>
      </div>
    </div>
  )
}

export default UserActivityLogs
