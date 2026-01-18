// export interface WishlistRespones {
//   sold: number
//     message?:string
//   images: string[]
//   ratingsQuantity: number
//   _id: string
//   title: string
//   slug: string
//   description: string
//   quantity: number
//   price: number
//   imageCover: string
//   ratingsAverage: number
//   createdAt: string
//   updatedAt: string
//   __v: number
//   id: string
// // }

// export interface WishlistRespones {
//   _id: string
//   title: string
//   slug: string
//   description: string
//   price: number
//   imageCover: string
//   images: string[]
//   ratingsAverage: number
//   ratingsQuantity: number
//   createdAt: string
//   updatedAt: string
//   __v: number
//   id: string
// }

export interface WishlistRespones {
  status: string
  count: number
  data: Daum[]
}

export interface Daum {
  sold: number
  images: string[]
  subcategory: Subcategory[]
  ratingsQuantity: number
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  imageCover: string
  category: Category
  brand: BrandIN
  ratingsAverage: number
  createdAt: string
  updatedAt: string
  __v: number
  id: string
}

export interface Subcategory {
  _id: string
  name: string
  slug: string
  category: string
}

export interface Category {
  _id: string
  name: string
  slug: string
  image: string
}

export interface BrandIN {
  _id: string
  name: string
  slug: string
  image: string
}
