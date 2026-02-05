import React, { useState } from 'react'

const ApproveAccessRequests = () => {
  const [accessRequests, setAccessRequests] = useState([
    { id: 1, userId: 'STU001', userName: 'Alice Johnson', pdfTitle: 'Advanced JavaScript', requestDate: '2026-02-04', status: 'Pending' },
    { id: 2, userId: 'STU002', userName: 'Bob Smith', pdfTitle: 'React Patterns', requestDate: '2026-02-03', status: 'Pending' },
    { id: 3, userId: 'STU003', userName: 'Charlie Brown', pdfTitle: 'CSS Mastery', requestDate: '2026-02-02', status: 'Approved' },
  ])

  const handleApprove = (id) => {
    setAccessRequests(accessRequests.map(req => 
      req.id === id ? { ...req, status: 'Approved' } : req
    ))
  }

  const handleReject = (id) => {
    setAccessRequests(accessRequests.map(req => 
      req.id === id ? { ...req, status: 'Rejected' } : req
    ))
  }

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-5xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Approve Access Requests</h1>
        
        <div className='space-y-4'>
          {accessRequests.map(request => (
            <div key={request.id} className='bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-900'>
              <div className='grid grid-cols-2 gap-4 mb-4'>
                <div>
                  <p className='text-sm text-gray-600'>Student Name</p>
                  <p className='font-semibold text-gray-900'>{request.userName}</p>
                </div>
                <div>
                  <p className='text-sm text-gray-600'>Student ID</p>
                  <p className='font-semibold text-gray-900'>{request.userId}</p>
                </div>
                <div>
                  <p className='text-sm text-gray-600'>PDF Title Requested</p>
                  <p className='font-semibold text-gray-900'>{request.pdfTitle}</p>
                </div>
                <div>
                  <p className='text-sm text-gray-600'>Request Date</p>
                  <p className='font-semibold text-gray-900'>{request.requestDate}</p>
                </div>
              </div>

              <div className='flex items-center justify-between'>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  request.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                  request.status === 'Approved' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {request.status}
                </span>
                
                {request.status === 'Pending' && (
                  <div className='flex gap-2'>
                    <button 
                      onClick={() => handleApprove(request.id)}
                      className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition'
                    >
                      Approve
                    </button>
                    <button 
                      onClick={() => handleReject(request.id)}
                      className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition'
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ApproveAccessRequests
