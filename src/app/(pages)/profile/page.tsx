"use client"
import React, { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader, User, MapPin, Edit2, Save, Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

interface Address {
  _id?: string
  name: string
  details: string
  city: string
  phone: string
}

export default function Profile() {
  const { user, token } = useAuth()
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [address, setAddress] = useState<Address>({
    name: '',
    details: '',
    city: '',
    phone: ''
  })

  useEffect(() => {
    if (user) {
      const load = async () => {
        await fetchAddresses()
        setIsLoading(false)
      }
      load()
    }
  }, [user, token])

  const fetchAddresses = async () => {
    if (!token) return
    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/addresses', {
        headers: { 'token': token }
      })
      const data = await response.json()
      if (data.status === 'success' && data.data) {
        setAddresses(data.data)
        if (data.data.length > 0) setAddress(data.data[0])
      }
    } catch (error) {
      console.error('Error fetching addresses:', error)
    }
  }

  const handleSaveAddress = async () => {
    if (!token) {
      toast.error('Please login first')
      return
    }

    try {
      const url = address._id 
        ? `https://ecommerce.routemisr.com/api/v1/addresses/${address._id}`
        : 'https://ecommerce.routemisr.com/api/v1/addresses'
      
      const method = address._id ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'token': token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: address.name || user?.name || '',
          details: address.details,
          phone: address.phone,
          city: address.city
        })
      })

      const data = await response.json()
      if (data.status === 'success') {
        toast.success(address._id ? 'Address updated successfully!' : 'Address added successfully!')
        setIsEditing(false)
        fetchAddresses()
      } else {
        toast.error(data.message || 'Failed to save address')
      }
    } catch (error) {
      toast.error('Failed to save address')
      console.error('Address save error:', error)
    }
  }

  const handleDeleteAddress = async (addressId?: string) => {
    if (!token || !addressId) return
    if (!confirm('Are you sure you want to delete this address?')) return

    try {
      const response = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${addressId}`, {
        method: 'DELETE',
        headers: { 'token': token }
      })
      const data = await response.json()
      if (data.status === 'success') {
        toast.success('Address deleted successfully!')
        fetchAddresses()
      } else {
        toast.error(data.message || 'Failed to delete address')
      }
    } catch (error) {
      toast.error('Failed to delete address')
      console.error('Address delete error:', error)
    }
  }

  if (isLoading) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='text-center'>
          <Loader className='animate-spin mx-auto mb-4' size={48} />
          <p className='text-gray-600 text-lg'>Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <Card className='w-full max-w-md mx-auto text-center p-8'>
          <CardContent className='space-y-6'>
            <User className='w-16 h-16 mx-auto text-gray-400 mb-4' />
            <h1 className='text-2xl font-bold text-gray-900 mb-2'>Please Login</h1>
            <p className='text-gray-600 mb-6'>You need to be logged in to view your profile.</p>
            <Button asChild className='w-full'>
              <a href="/login">Go to Login</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-white py-8'>
      <div className='container mx-auto px-4 max-w-4xl'>
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>My Profile</h1>
          <p className='text-gray-600'>Manage your personal information and address</p>
        </div>

        <div className='grid md:grid-cols-1 lg:grid-cols-2 gap-8'>
          {/* Personal Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <User className='w-5 h-5' />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-4 p-6'>
              <div className='space-y-4'>
                <div>
                  <Label className='text-sm font-medium text-gray-700'>Name</Label>
                  <div className='p-3 bg-gray-50 rounded border border-gray-200'>
                    <span className='text-gray-900'>{user.name}</span>
                  </div>
                </div>
                <div>
                  <Label className='text-sm font-medium text-gray-700'>Email</Label>
                  <div className='p-3 bg-gray-50 rounded border border-gray-200'>
                    <span className='text-gray-900'>{user.email}</span>
                  </div>
                </div>
                <div>
                  <Label className='text-sm font-medium text-gray-700'>Phone</Label>
                  <div className='p-3 bg-gray-50 rounded border border-gray-200'>
                    <span className='text-gray-900'>{user.phone || 'Not provided'}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Management Card */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <MapPin className='w-5 h-5' />
                  Address Management
                </div>
                <Button
                  onClick={() => {
                    setAddress({ name: user?.name || '', details: '', city: '', phone: '' })
                    setIsEditing(true)
                  }}
                  variant="secondary"
                  size="sm"
                >
                  <Plus className='w-4 h-4' />
                  Add New
                </Button>
              </CardTitle>
            </CardHeader>

            <CardContent className='space-y-4 p-6'>
              {isEditing ? (
                // Form to edit/add address
                <div className='space-y-4'>
                  <Label htmlFor='details'>Street Address</Label>
                  <Textarea
                    id='details'
                    placeholder='Enter your street address'
                    value={address.details}
                    onChange={(e) => setAddress({ ...address, details: e.target.value })}
                    className=' resize-none border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  />
                  <Label htmlFor='city'>City</Label>
                  <Input
                    id='city'
                    placeholder='Enter your city'
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className='border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  />
                  <Label htmlFor='phone'>Phone Number</Label>
                  <Input
                    id='phone'
                    placeholder='Enter your phone number'
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className='border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  />

                  <div className='flex gap-3 pt-4'>
                    <Button
                      onClick={handleSaveAddress}
                      className='flex-1 bg-blue-600 text-white hover:bg-blue-700'
                      disabled={!address.details || !address.city || !address.phone}
                    >
                      <Save className='w-4 h-4 mr-2' />
                      {address._id ? 'Update Address' : 'Save Address'}
                    </Button>
                    <Button
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                      className='px-6'
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : addresses.length > 0 ? (
                // Saved addresses list
                <div className='space-y-3 max-h-96 overflow-y-auto pr-2'>
                  {addresses.map((addr) => (
                    <div key={addr._id} className='border border-gray-200 rounded p-4'>
                      <div className='flex justify-between items-start'>
                        <div className='flex-1 pr-4'>
                          <h4 className='font-semibold text-gray-900 mb-2'>{addr.name}</h4>
                          <div className='text-sm text-gray-600 space-y-1'>
                            <p>{addr.details}</p>
                            <p>{addr.city}</p>
                            <p>{addr.phone}</p>
                          </div>
                        </div>
                        <div className='flex gap-2'>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setAddress(addr)
                              setIsEditing(true)
                            }}
                          >
                            <Edit2 className='w-3 h-3' />
                          </Button>
                          {addr._id && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeleteAddress(addr._id)}
                            >
                              <Trash2 className='w-3 h-3' />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // No addresses
                <div className='text-center py-12'>
                  <MapPin className='w-12 h-12 text-gray-400 mx-auto mb-4' />
                  <h3 className='text-lg font-medium text-gray-600 mb-4'>No saved addresses</h3>
                  <p className='text-gray-500 mb-6'>You haven't saved any addresses yet. Add your first address to get started!</p>
                  <Button
                    onClick={() => setIsEditing(true)}
                    className='bg-blue-600 text-white hover:bg-blue-700'
                  >
                    <Plus className='w-4 h-4 mr-2' />
                    Add Your First Address
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
