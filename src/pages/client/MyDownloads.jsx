import React, { useState } from 'react'

const MyDownloads = () => {
  const [downloads] = useState([
    { id: 1, title: 'Advanced JavaScript', author: 'Kyle Simpson', downloadDate: '2026-02-03', size: '4.2 MB' },
    { id: 2, title: 'Web Development Handbook', author: 'Jon Duckett', downloadDate: '2026-02-01', size: '8.5 MB' },
    { id: 3, title: 'CSS Mastery', author: 'Andy Budd', downloadDate: '2026-01-28', size: '3.1 MB' },
  ])

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>My Downloads</h1>
        
        {downloads.length > 0 ? (
          <div className='bg-white rounded-lg shadow-md overflow-hidden'>
            <table className='w-full'>
              <thead className='bg-green-900 text-white'>
                <tr>
                  <th className='px-6 py-4 text-left text-sm font-semibold'>Title</th>
                  <th className='px-6 py-4 text-left text-sm font-semibold'>Author</th>
                  <th className='px-6 py-4 text-left text-sm font-semibold'>Download Date</th>
                  <th className='px-6 py-4 text-left text-sm font-semibold'>File Size</th>
                  <th className='px-6 py-4 text-center text-sm font-semibold'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {downloads.map(download => (
                  <tr key={download.id} className='border-b hover:bg-gray-50 transition'>
                    <td className='px-6 py-4 text-gray-900 font-medium'>{download.title}</td>
                    <td className='px-6 py-4 text-gray-700'>{download.author}</td>
                    <td className='px-6 py-4 text-gray-700'>{download.downloadDate}</td>
                    <td className='px-6 py-4 text-gray-700'>{download.size}</td>
                    <td className='px-6 py-4 text-center space-x-2'>
                      <button className='bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition'>
                        📖 View
                      </button>
                      <button className='bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition'>
                        📥 Redownload
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className='bg-white rounded-lg shadow-md p-12 text-center'>
            <p className='text-gray-600 text-lg mb-4'>You haven't downloaded any books yet.</p>
            <p className='text-gray-500'>Start by searching and downloading from our library!</p>
          </div>
        )}

        <div className='mt-6 p-4 bg-white rounded-lg shadow-md'>
          <p className='text-gray-700'><span className='font-semibold'>Total Downloads:</span> {downloads.length}</p>
          <p className='text-gray-700'><span className='font-semibold'>Total Storage Used:</span> {downloads.reduce((sum, d) => {
            const size = parseFloat(d.size)
            return sum + size
          }, 0).toFixed(1)} MB</p>
        </div>
      </div>
    </div>
  )
}

export default MyDownloads
