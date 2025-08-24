'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function DebugResend() {
  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState<any>(null)

  const testResend = async () => {
    setTesting(true)
    setResult(null)
    
    try {
      console.log('🧪 Testing Resend API...')
      
      const response = await fetch('/api/resend-test', {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      })
      
      console.log('Response status:', response.status)
      
      const data = await response.json()
      console.log('Response data:', data)
      
      setResult({
        status: response.status,
        ok: response.ok,
        data: data
      })
      
    } catch (error) {
      console.error('Test failed:', error)
      setResult({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setTesting(false)
    }
  }

  const testFormSubmission = async () => {
    setTesting(true)
    setResult(null)
    
    try {
      console.log('🧪 Testing form submission...')
      
      const testData = {
        name: 'Test User',
        phone: '9876543210',
        serviceType: 'BOOK_SERVICE',
        message: 'This is a test submission',
        source: 'debug_component'
      }
      
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(testData)
      })
      
      console.log('Response status:', response.status)
      
      const data = await response.json()
      console.log('Response data:', data)
      
      setResult({
        status: response.status,
        ok: response.ok,
        data: data,
        sentData: testData
      })
      
    } catch (error) {
      console.error('Form test failed:', error)
      setResult({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setTesting(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 border rounded-lg shadow-lg max-w-md z-50">
      {/* <h3 className="font-bold mb-3">🔧 Resend Debug Panel</h3> */}
      
      {/* <div className="space-y-2 mb-4">
        <Button 
          onClick={testResend}
          disabled={testing}
          variant="outline"
          size="sm"
          className="w-full"
        >
          {testing ? 'Testing...' : '📧 Test Resend API'}
        </Button>
        
        <Button 
          onClick={testFormSubmission}
          disabled={testing}
          variant="outline"
          size="sm"
          className="w-full"
        >
          {testing ? 'Testing...' : '📝 Test Form Submission'}
        </Button>
      </div> */}
      
      {result && (
        <div className="border-t pt-3">
          <div className="text-xs">
            <div className={`font-mono p-2 rounded text-xs ${
              result.status === 'error' || !result.ok 
                ? 'bg-red-50 text-red-800' 
                : 'bg-green-50 text-green-800'
            }`}>
              <div><strong>Status:</strong> {result.status}</div>
              <div><strong>Success:</strong> {String(result.ok)}</div>
              <div className="mt-2 max-h-32 overflow-y-auto">
                <pre>{JSON.stringify(result.data || result.error, null, 2)}</pre>
              </div>
              {result.sentData && (
                <div className="mt-2 pt-2 border-t">
                  <div><strong>Sent:</strong></div>
                  <pre>{JSON.stringify(result.sentData, null, 2)}</pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}