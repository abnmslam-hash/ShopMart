"use client"
import { CartContext } from '@/components/cartContext/cartContext'
import { Button } from '@/components/ui/button'
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogHeader } from '@/components/ui/dialog'
import Loading from '@/components/ui/loading'
import React, { useContext, useEffect, useState } from 'react'
import { OrderResponse, Order } from '@/interFaces'

export default function Allorders() {
  const { cartData } = useContext(CartContext)
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchOrders() {
      setIsLoading(true)
      try {
        const cartOwner = cartData?.data?.cartOwner || "69482c0d658f1781c75a08d9"
        console.log("Fetching orders for cartOwner:", cartOwner)
        
        const response = await fetch(`/api/proxy?endpoint=orders/user/${cartOwner}`, {
          headers: {
            'token': `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDgyYzBkNjU4ZjE3ODFjNzVhMDhkOSIsIm5hbWUiOiJBbGkgTXNsYW0iLCJyb2xlIjoidXNlciIsImlhdCI6MTc2NjM0NDc5NywiZXhwIjoxNzc0MTIwNzk3fQ.HANAkmoH20_wL0RmVcYMcsCkDdkgsvUnEuvsrc-pJNU`
          }
        })
        console.log("Response status:", response.status)
        
        if (!response.ok) {
          const errorData = await response.json()
          console.error("Error response:", errorData)
          throw new Error(`Failed to fetch orders: ${response.statusText}`)
        }
        
        const data = await response.json()
        console.log("Orders data received:", data)
        
        if (data.status === "success" && data.data) {
          setOrders(Array.isArray(data.data) ? data.data : [])
        } else if (Array.isArray(data.data)) {
          setOrders(data.data)
        } else if (Array.isArray(data)) {
          setOrders(data)
        } else {
          console.warn("Unexpected data structure:", data)
          setOrders([])
        }
      } catch (error) {
        console.error("Error fetching orders:", error)
        setOrders([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchOrders()
  }, [cartData?.data?.cartOwner])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  }

  if (isLoading) {
    return <Loading size="large" text="Loading orders..." fullScreen />
  }

  if (orders.length === 0) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='text-center bg-white rounded-xl shadow-sm border border-gray-200 p-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-4'>All Orders</h1>
          <div className='text-gray-500 text-lg mb-6'>No orders found</div>
          <Button asChild className='bg-gray-800 text-white hover:bg-gray-900'>
            <a href="/products">Start Shopping</a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">All Orders</h1>
          <p className="text-gray-600">You have {orders.length} order{orders.length !== 1 ? 's' : ''}</p>
        </div>
        
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 border border-gray-200 overflow-hidden">
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-6 from-gray-50 to-gray-100 border-b border-gray-200">
                <div className="mb-3 sm:mb-0">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">Order #{order._id.slice(-6).toUpperCase()}</h2>
                  <p className="text-sm text-gray-500">Placed on {formatDate(order.createdAt)}</p>
                </div>
                <div className="flex gap-3">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    order.isPaid 
                      ? 'bg-green-100 text-green-800 border border-green-200' 
                      : 'bg-red-100 text-red-800 border border-red-200'
                  }`}>
                    {order.isPaid ? '✓ Paid' : '○ Pending'}
                  </span>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    order.isDelivered 
                      ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                      : 'bg-gray-100 text-gray-800 border border-gray-200'
                  }`}>
                    {order.isDelivered ? '📦 Delivered' : '⏳ Processing'}
                  </span>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                    <p className="font-semibold text-gray-900 capitalize">{order.paymentMethodType}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                    <p className="font-bold text-lg text-gray-900">{order.totalOrderPrice} EGP</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Items Count</p>
                    <p className="font-semibold text-gray-900">{order.cartItems.length} items</p>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-200">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    📍 Shipping Address
                  </h3>
                  <p className="text-gray-700">
                    <span className="font-medium">{order.shippingAddress.details}</span>, {order.shippingAddress.city}
                    <br />
                    <span className="text-sm">📞 {order.shippingAddress.phone}</span>
                  </p>
                </div>

                {/* Order Items Preview */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
                  <div className="space-y-3">
                    {order.cartItems.slice(0, 2).map((item) => (
                      <div key={item._id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                        <img
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                          src={item.product.imageCover}
                          alt={item.product.title}
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">{item.product.title}</h4>
                          <p className="text-sm text-gray-600">Qty: {item.count} × {item.price} EGP</p>
                        </div>
                        <p className="font-semibold text-gray-900">{item.price * item.count} EGP</p>
                      </div>
                    ))}
                    {order.cartItems.length > 2 && (
                      <p className="text-center text-sm text-gray-500 py-2">
                        +{order.cartItems.length - 2} more items
                      </p>
                    )}
                  </div>
                </div>

                {/* View All Items Button */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full sm:w-auto border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                    >
                      👁️ View All Items ({order.cartItems.length})
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-xl font-bold text-gray-900 border-b pb-4 mb-4">
                        🛒 Order #{order._id.slice(-6).toUpperCase()} - All Items
                      </DialogTitle>
                      <div className="space-y-4">
                        {order.cartItems.map((item) => (
                          <div key={item._id} className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <img
                              className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                              src={item.product.imageCover}
                              alt={item.product.title}
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 mb-2">{item.product.title}</h3>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <p className="text-gray-600">Quantity: <span className="font-medium text-gray-900">{item.count}</span></p>
                                <p className="text-gray-600">Price: <span className="font-medium text-gray-900">{item.price} EGP</span></p>
                              </div>
                              <p className="text-lg font-bold text-gray-900 mt-2">
                                Subtotal: {item.price * item.count} EGP
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Order Summary */}
                      <div className="bg-gray-100 rounded-lg p-4 mt-6">
                        <div className="flex justify-between items-center text-lg">
                          <span className="font-semibold text-gray-900">Total Order Price:</span>
                          <span className="text-2xl font-bold text-gray-900">{order.totalOrderPrice} EGP</span>
                        </div>
                      </div>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
