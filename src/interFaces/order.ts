import { ProductI } from "./product"

export interface OrderResponse {
  status?: string
  results?: number
  data?: Order[]
  message?: string
}

export interface Order {
  _id: string
  user: string
  cartItems: OrderItem[]
  totalOrderPrice: number
  shippingAddress: ShippingAddress
  paymentMethodType: string
  isPaid: boolean
  paidAt?: string
  isDelivered: boolean
  deliveredAt?: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface OrderItem {
  count: number
  _id: string
  product: ProductI
  price: number
}

export interface ShippingAddress {
  details: string
  phone: string
  city: string
}
