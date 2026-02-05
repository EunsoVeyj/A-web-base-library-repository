import React, { useState } from 'react'

const RequestAccessPermissions = () => {
  const [selectedBook, setSelectedBook] = useState(null)
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')
  const [accessRequests, setAccessRequests] = useState([])

  const privatePdfs = [
    { id: 1, title: 'React Patterns', author: 'Michael Jackson' },
    { id: 2, title: 'Python for Data Science', author: 'Jake VanderPlas' },
    { id: 3, title: 'Advanced TypeScript', author: 'Boris Cherny' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedBook || !reason) {
      setMessage('Please select a book and provide a reason')
      return
    }

    const newRequest = {
      id: accessRequests.length + 1,
      bookId: selectedBook,
      bookTitle: privatePdfs.find(b => b.id === selectedBook).title,
      reason,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'Pending'
    }

    setAccessRequests([...accessRequests, newRequest])
    setMessage('Access request submitted successfully!')
    setSelectedBook(null)
    setReason('')
  }

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-5xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Request Access to Private PDFs</h1>
        
        <div className='grid grid-cols-2 gap-8'>
          {/* Request Form */}
          <div className='bg-white rounded-lg shadow-md p-6'>
            <h2 className='text-xl font-semibold text-gray-900 mb-6'>Submit Access Request</h2>
            <form onSubmit={handleSubmit}>
              <div className='mb-4'>
                <label className='block text-gray-700 font-semibold mb-2'>Select PDF</label>
                <select
                  value={selectedBook || ''}
                  onChange={(e) => setSelectedBook(parseInt(e.target.value))}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-900'
                >
                  <option value=''>Choose a PDF</option>
                  {privatePdfs.map(pdf => (
                    <option key={pdf.id} value={pdf.id}>
                      {pdf.title} - {pdf.author}
                    </option>
                  ))}
                </select>
              </div>

              <div className='mb-4'>
                <label className='block text-gray-700 font-semibold mb-2'>Reason for Access</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-900'
                  placeholder='Explain why you need access to this PDF'
                  rows='4'
                ></textarea>
              </div>

              {message && (
                <div className='mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded'>
                  {message}
                </div>
              )}

              <button
                type='submit'
                className='w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition'
              >
                Submit Request
              </button>
            </form>
          </div>

          {/* My Requests */}
          <div className='bg-white rounded-lg shadow-md p-6'>
            <h2 className='text-xl font-semibold text-gray-900 mb-6'>Your Requests</h2>
            {accessRequests.length > 0 ? (
              <div className='space-y-3'>
                {accessRequests.map(req => (
                  <div key={req.id} className='p-3 bg-gray-50 rounded-lg border border-gray-200'>
                    <p className='font-semibold text-gray-900'>{req.bookTitle}</p>
                    <p className='text-sm text-gray-600 mt-1'>{req.reason}</p>
                    <div className='flex items-center justify-between mt-3'>
                      <span className='text-xs text-gray-500'>{req.requestDate}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        req.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        req.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className='text-gray-600'>No access requests yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RequestAccessPermissions
