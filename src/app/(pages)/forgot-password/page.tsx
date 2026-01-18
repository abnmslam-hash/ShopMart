"use client"
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, ArrowLeft, Loader } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      toast.error('Please enter your email address')
      return
    }

    setIsLoading(true)
    
    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      })

      const data = await response.json()
      
      if (data.status === 'success') {
        toast.success('Reset code sent to your email!')
        // Redirect to verify code page
        window.location.href = '/verify-reset-code'
      } else {
        toast.error(data.message || 'Failed to send reset code')
      }
    } catch (error) {
      toast.error('Failed to send reset code')
      console.error('Forgot password error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-white flex items-center justify-center py-8'>
      <Card className='w-full max-w-md mx-auto'>
        <CardHeader className='text-center'>
          <div className='mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4'>
            <Mail className='w-6 h-6 text-gray-600' />
          </div>
          <CardTitle className='text-2xl font-bold text-gray-900'>Forgot Password?</CardTitle>
          <p className='text-gray-600 text-sm'>
            Enter your email address and we'll send you a code to reset your password.
          </p>
        </CardHeader>
        
        <CardContent className='space-y-4'>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='email'>Email Address</Label>
              <Input
                id='email'
                type='email'
                placeholder='Enter your email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='w-full'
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
                  Sending Code...
                </>
              ) : (
                'Send Reset Code'
              )}
            </Button>
          </form>
          
          <div className='text-center pt-4 border-t'>
            <Link
              href='/login'
              className='inline-flex items-center text-sm text-gray-600 hover:text-gray-900'
            >
              <ArrowLeft className='w-4 h-4 mr-2' />
              Back to Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
