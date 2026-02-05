import React, { useState } from 'react'

const UploadPDF = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [description, setDescription] = useState('')
  const [isPublic, setIsPublic] = useState(false)
  const [file, setFile] = useState(null)
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 1, title: 'Advanced JavaScript', author: 'Kyle Simpson', isPublic: true, uploadDate: '2026-02-01' },
    { id: 2, title: 'React Patterns', author: 'Michael Jackson', isPublic: false, uploadDate: '2026-02-02' }
  ])
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!title || !author || !file) {
      setMessage('Please fill in all fields')
      return
    }

    const newFile = {
      id: uploadedFiles.length + 1,
      title,
      author,
      isPublic,
      uploadDate: new Date().toISOString().split('T')[0]
    }

    setUploadedFiles([...uploadedFiles, newFile])
    setMessage('PDF uploaded successfully!')
    setTitle('')
    setAuthor('')
    setDescription('')
    setFile(null)
    setIsPublic(false)
  }

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-4xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Upload PDF</h1>

        <div className='grid grid-cols-2 gap-8'>
          {/* Upload Form */}
          <div className='bg-white rounded-lg shadow-md p-6'>
            <h2 className='text-xl font-semibold text-gray-900 mb-6'>Upload New PDF</h2>
            <form onSubmit={handleSubmit}>
              <div className='mb-4'>
                <label className='block text-gray-700 font-semibold mb-2'>Title</label>
                <input
                  type='text'
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-900'
                  placeholder='Book/Paper Title'
                />
              </div>

              <div className='mb-4'>
                <label className='block text-gray-700 font-semibold mb-2'>Author</label>
                <input
                  type='text'
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-900'
                  placeholder='Author Name'
                />
              </div>

              <div className='mb-4'>
                <label className='block text-gray-700 font-semibold mb-2'>Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-900'
                  placeholder='Enter description'
                  rows='4'
                ></textarea>
              </div>

              <div className='mb-4'>
                <label className='block text-gray-700 font-semibold mb-2'>PDF File</label>
                <input
                  type='file'
                  accept='.pdf'
                  onChange={(e) => setFile(e.target.files[0])}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg'
                />
              </div>

              <div className='mb-6'>
                <label className='flex items-center'>
                  <input
                    type='checkbox'
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    className='w-4 h-4'
                  />
                  <span className='ml-2 text-gray-700'>Make this PDF public</span>
                </label>
              </div>

              {message && (
                <div className='mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded'>
                  {message}
                </div>
              )}

              <button
                type='submit'
                className='w-full bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-2 px-4 rounded-lg transition'
              >
                Upload PDF
              </button>
            </form>
          </div>

          {/* Recent Uploads */}
          <div className='bg-white rounded-lg shadow-md p-6'>
            <h2 className='text-xl font-semibold text-gray-900 mb-6'>Recent Uploads</h2>
            <div className='space-y-3'>
              {uploadedFiles.slice(-5).reverse().map(file => (
                <div key={file.id} className='p-3 bg-gray-50 rounded-lg border border-gray-200'>
                  <p className='font-semibold text-gray-900'>{file.title}</p>
                  <p className='text-sm text-gray-600'>By {file.author}</p>
                  <div className='flex items-center justify-between mt-2'>
                    <span className='text-xs text-gray-500'>{file.uploadDate}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      file.isPublic ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'
                    }`}>
                      {file.isPublic ? 'Public' : 'Private'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadPDF
