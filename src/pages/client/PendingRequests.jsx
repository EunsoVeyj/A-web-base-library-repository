import React, { useState } from 'react'

const PendingRequests = () => {
  const [requests] = useState([
    { id: 1, pdfTitle: 'React Patterns', requestDate: '2026-02-04', status: 'Pending', adminNotes: '' },
    { id: 2, pdfTitle: 'Python for Data Science', requestDate: '2026-02-03', status: 'Pending', adminNotes: '' },
    { id: 3, pdfTitle: 'Advanced TypeScript', requestDate: '2026-02-02', status: 'Approved', adminNotes: 'Approved by Admin' },
  ])

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>My Pending Requests</h1>
        
        <div className='space-y-4'>
          {requests.map(request => (
            <div key={request.id} className='bg-white rounded-lg shadow-md p-6 border-l-4 border-green-900'>
              <div className='flex items-center justify-between'>
                <div>
                  <h3 className='text-lg font-semibold text-gray-900'>{request.pdfTitle}</h3>
                  <p className='text-sm text-gray-600 mt-1'>Requested on: {request.requestDate}</p>
                  {request.adminNotes && (
                    <p className='text-sm text-gray-700 mt-2'><span className='font-semibold'>Admin Notes:</span> {request.adminNotes}</p>
                  )}
                </div>

                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  request.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                  request.status === 'Approved' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {request.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {requests.length === 0 && (
          <div className='bg-white rounded-lg shadow-md p-12 text-center'>
            <p className='text-gray-600 text-lg'>No pending requests.</p>
          </div>
        )}

        <div className='mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200'>
          <p className='text-blue-800'>
            <span className='font-semibold'>📝 Note:</span> You can request access to private PDFs from the "Request Access" section. 
            The admin will review and approve or reject your request.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PendingRequests
