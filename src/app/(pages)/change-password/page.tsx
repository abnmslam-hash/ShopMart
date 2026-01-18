"use client"
import React, { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, Loader, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ChangePassword() {
  const { token } = useAuth()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      toast.error('Please fill in all fields')
      return
    }

    if (newPassword !== confirmNewPassword) {
      toast.error('New passwords do not match')
      return
    }

    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long')
      return
    }

    setIsLoading(true)
    
    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/changeMyPassword', {
        method: 'PUT',
        headers: {
          'token': token || '',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          currentPassword,
          newPassword
        })
      })

      const data = await response.json()
      
      if (data.status === 'success') {
        toast.success('Password changed successfully!')
        // Clear form
        setCurrentPassword('')
        setNewPassword('')
        setConfirmNewPassword('')
      } else {
        toast.error(data.message || 'Failed to change password')
      }
    } catch (error) {
      toast.error('Failed to change password')
      console.error('Change password error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!token) {
    return (
      <div className='min-h-screen bg-white flex items-center justify-center py-8'>
        <Card className='w-full max-w-md mx-auto text-center'>
          <CardContent className='space-y-6 p-8'>
            <Lock className='w-16 h-16 mx-auto text-gray-400' />
            <h1 className='text-2xl font-bold text-gray-900'>Please Login</h1>
            <p className='text-gray-600'>You need to be logged in to change your password.</p>
            <Button asChild className='w-full bg-gray-800 text-white hover:bg-gray-900'>
              <a href="/login">Go to Login</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-white py-8'>
      <div className='container mx-auto px-4 max-w-md'>
        <Card>
          <CardHeader className='text-center'>
            <div className='mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4'>
              <Lock className='w-6 h-6 text-gray-600' />
            </div>
            <CardTitle className='text-2xl font-bold text-gray-900'>Change Password</CardTitle>
            <p className='text-gray-600 text-sm'>
              Enter your current password and choose a new one.
            </p>
          </CardHeader>
          
          <CardContent className='space-y-4'>
            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='currentPassword'>Current Password</Label>
                <div className='relative'>
                  <Input
                    id='currentPassword'
                    type={showCurrentPassword ? 'text' : 'password'}
                    placeholder='Enter current password'
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className='w-full pr-10'
                    required
                  />
                  <button
                    type='button'
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700'
                  >
                    {showCurrentPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                  </button>
                </div>
              </div>
              
              <div className='space-y-2'>
                <Label htmlFor='newPassword'>New Password</Label>
                <div className='relative'>
                  <Input
                    id='newPassword'
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder='Enter new password'
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className='w-full pr-10'
                    required
                  />
                  <button
                    type='button'
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700'
                  >
                    {showNewPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                  </button>
                </div>
              </div>
              
              <div className='space-y-2'>
                <Label htmlFor='confirmNewPassword'>Confirm New Password</Label>
                <div className='relative'>
                  <Input
                    id='confirmNewPassword'
                    type={showConfirmNewPassword ? 'text' : 'password'}
                    placeholder='Confirm new password'
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className='w-full pr-10'
                    required
                  />
                  <button
                    type='button'
                    onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                    className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700'
                  >
                    {showConfirmNewPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                  </button>
                </div>
              </div>
              
              <Button
                type='submit'
                className='w-full bg-gray-800 text-white hover:bg-gray-900'
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader className='w-4 h-4 mr-2 animate-spin' />
                    Changing Password...
                  </>
                ) : (
                  'Change Password'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
