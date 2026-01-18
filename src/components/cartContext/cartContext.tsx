"use client"
import { CartResponse } from '@/interFaces'
import { createContext, ReactNode, useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'

export const CartContext =  createContext<{
   cartData: CartResponse|null,
   setCartData :(value:CartResponse|null)=>void,
   isLoadingNav:boolean,
   setIsLoadingNav: (value:boolean)=>void
   getCart: ()=>void


}>({
       cartData:null,
       setCartData :()=>{},
       isLoadingNav:false,
       setIsLoadingNav:()=>{},
          getCart: ()=>{}


})
export default function CartContextProvider({children}:{children:ReactNode}) {

    const [cartData, setCartData] = useState<CartResponse|null>(null);
    const [isLoadingNav, setIsLoadingNav] = useState(false);
    const { token } = useAuth();

   async function getCart() {
    if (!token) return;
    
    setIsLoadingNav(true)
           const respoense = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
             headers: {
               "token": token
             }
           });
             const data:CartResponse =await respoense.json()
            setCartData(data)
            console.log(data);
            setIsLoadingNav(false)
        
    }
    useEffect(()=>{
        if (token) {
            getCart()
        }
    },[token])
  return<CartContext.Provider value={{cartData,setCartData,isLoadingNav, setIsLoadingNav ,getCart }}>
    {children}
  </CartContext.Provider>
}
