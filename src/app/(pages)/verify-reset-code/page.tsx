"use client"
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, ArrowLeft, Loader } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function VerifyResetCode() {
  const [resetCode, setResetCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!resetCode) {
      toast.error('Please enter the reset code')
      return
    }

    setIsLoading(true)
    
    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ resetCode })
      })

      const data = await response.json()
      
      if (data.status === 'success') {
        toast.success('Code verified successfully!')
        // Redirect to reset password page
        window.location.href = '/reset-password'
      } else {
        toast.error(data.message || 'Invalid reset code')
      }
    } catch (error) {
      toast.error('Failed to verify code')
      console.error('Verify code error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-white flex items-center justify-center py-8'>
      <Card className='w-full max-w-md mx-auto'>
        <CardHeader className='text-center'>
          <div className='mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4'>
            <Shield className='w-6 h-6 text-gray-600' />
          </div>
          <CardTitle className='text-2xl font-bold text-gray-900'>Verify Reset Code</CardTitle>
          <p className='text-gray-600 text-sm'>
            Enter the 6-digit code we sent to your email address.
          </p>
        </CardHeader>
        
        <CardContent className='space-y-4'>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='resetCode'>Reset Code</Label>
              <Input
                id='resetCode'
                type='text'
                placeholder='Enter 6-digit code'
                value={resetCode}
                onChange={(e) => setResetCode(e.target.value)}
                className='w-full text-center text-lg tracking-wider'
                maxLength={6}
                required
              />
            </div>
            
            <Button
              type='submit'
              className='w-full bg-gray-800 text-white hover:bg-gray-900'
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader className='w-4 h-4 mr-2 animate-spin' />
                  Verifying...
                </>
              ) : (
                'Verify Code'
              )}
            </Button>
          </form>
          
          <div className='text-center space-y-2 pt-4 border-t'>
            <Link
              href='/forgot-password'
              className='inline-flex items-center text-sm text-gray-600 hover:text-gray-900'
            >
              <ArrowLeft className='w-4 h-4 mr-2' />
              Back to Forgot Password
            </Link>
            <div className='text-sm text-gray-500'>
              Didn't receive the code?{' '}
              <button
                onClick={() => window.location.href = '/forgot-password'}
                className='text-gray-900 hover:underline'
              >
                Resend
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
