import React, { useState } from 'react'

const SearchBooks = ({ onRequestAccess }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [books] = useState([
    { id: 1, title: 'Advanced JavaScript', author: 'Kyle Simpson', isPublic: true, category: 'Programming', downloads: 145 },
    { id: 2, title: 'React Patterns', author: 'Michael Jackson', isPublic: false, category: 'Web Development', downloads: 32 },
    { id: 3, title: 'CSS Mastery', author: 'Andy Budd', isPublic: true, category: 'Web Design', downloads: 89 },
    { id: 4, title: 'Python for Data Science', author: 'Jake VanderPlas', isPublic: false, category: 'Data Science', downloads: 156 },
    { id: 5, title: 'Web Development Handbook', author: 'Jon Duckett', isPublic: true, category: 'Web Development', downloads: 204 },
  ])

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className='flex-1 p-8 bg-gray-50 min-h-screen ml-64'>
      <div className='max-w-6xl'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>Search Books & Papers</h1>
        
        <div className='mb-8'>
          <input
            type='text'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder='Search by title or author...'
            className='w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-900'
          />
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {filteredBooks.map(book => (
            <div key={book.id} className='bg-white rounded-lg shadow-md p-6 border-l-4 border-green-900'>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>{book.title}</h3>
              <p className='text-gray-700 mb-2'><span className='font-semibold'>Author:</span> {book.author}</p>
              <p className='text-gray-700 mb-2'><span className='font-semibold'>Category:</span> {book.category}</p>
              <p className='text-sm text-gray-600 mb-4'>👥 {book.downloads} downloads</p>
              
              <div className='flex items-center justify-between'>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  book.isPublic 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {book.isPublic ? 'Public' : 'Private'}
                </span>

                <div className='space-x-2'>
                  {book.isPublic ? (
                    <button className='bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition'>
                      📥 Download
                    </button>
                  ) : (
                    <button 
                      onClick={() => onRequestAccess && onRequestAccess(book)}
                      className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition'
                    >
                      🔓 Request Access
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className='text-center py-12'>
            <p className='text-gray-600 text-lg'>No books found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchBooks
