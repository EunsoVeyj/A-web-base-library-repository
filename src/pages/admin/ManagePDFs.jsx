import React, { useState } from 'react'

const ManagePDFs = () => {
  const [pdfs, setPdfs] = useState([
    { id: 1, title: 'Advanced JavaScript', author: 'Kyle Simpson', uploadDate: '2026-02-01', isPublic: true, downloads: 145 },
    { id: 2, title: 'React Patterns', author: 'Michael Jackson', uploadDate: '2026-02-02', isPublic: false, downloads: 32 },
    { id: 3, title: 'CSS Mastery', author: 'Andy Budd', uploadDate: '2026-01-28', isPublic: true, downloads: 89 },
  ])
  const [editingId, setEditingId] = useState(null)

  const handleTogglePublic = (id) => {
    setPdfs(pdfs.map(pdf => 
      pdf.id === id ? { ...pdf, isPublic: !pdf.isPublic } : pdf
    ))
  }

  const handleDelete = (id) => {
    setPdfs(pdfs.filter(pdf => pdf.id !== id))
  }

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Manage PDFs</h1>
        
        <div className='bg-white rounded-lg shadow-md overflow-hidden'>
          <table className='w-full'>
            <thead className='bg-indigo-900 text-white'>
              <tr>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Title</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Author</th>
                <th className='px-6 py-4 text-left text-sm font-semibold'>Upload Date</th>
                <th className='px-6 py-4 text-center text-sm font-semibold'>Status</th>
                <th className='px-6 py-4 text-center text-sm font-semibold'>Downloads</th>
                <th className='px-6 py-4 text-center text-sm font-semibold'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pdfs.map(pdf => (
                <tr key={pdf.id} className='border-b hover:bg-gray-50 transition'>
                  <td className='px-6 py-4 text-gray-900 font-medium'>{pdf.title}</td>
                  <td className='px-6 py-4 text-gray-700'>{pdf.author}</td>
                  <td className='px-6 py-4 text-gray-700'>{pdf.uploadDate}</td>
                  <td className='px-6 py-4 text-center'>
                    <button 
                      onClick={() => handleTogglePublic(pdf.id)}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        pdf.isPublic 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-200 text-gray-800'
                      }`}
                    >
                      {pdf.isPublic ? 'Public' : 'Private'}
                    </button>
                  </td>
                  <td className='px-6 py-4 text-center text-gray-900 font-semibold'>{pdf.downloads}</td>
                  <td className='px-6 py-4 text-center space-x-2'>
                    <button className='bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded text-sm transition'>
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(pdf.id)}
                      className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition'
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='mt-6 p-4 bg-white rounded-lg shadow-md'>
          <p className='text-gray-700'><span className='font-semibold'>Total PDFs:</span> {pdfs.length}</p>
          <p className='text-gray-700'><span className='font-semibold'>Total Downloads:</span> {pdfs.reduce((sum, pdf) => sum + pdf.downloads, 0)}</p>
        </div>
      </div>
    </div>
  )
}

export default ManagePDFs
