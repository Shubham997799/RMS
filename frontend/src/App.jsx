import { useState, useEffect } from 'react'
import { testAPI } from './services/api'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...')
  const [error, setError] = useState(null)

  useEffect(() => {
    // Test API connection
    testAPI.getHello()
      .then(response => {
        setMessage(response.data)
        setError(null)
      })
      .catch(err => {
        setError('Failed to connect to backend: ' + err.message)
        setMessage('')
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          🍽️ Tate's Family Kitchen
        </h1>
        <h2 className="text-xl font-semibold text-center mb-4">
          Restaurant Management System
        </h2>
        
        <div className="border-2 border-gray-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">Backend Status:</h3>
          {error ? (
            <p className="text-red-600">{error}</p>
          ) : (
            <p className="text-green-600">{message}</p>
          )}
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Frontend: ✅ Running on Vite + React<br />
            Backend: {error ? '❌' : '✅'} Spring Boot + Java 21
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
