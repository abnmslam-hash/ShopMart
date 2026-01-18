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
           const respoense = await fetch("http://localhost:3000/api/proxy?endpoint=cart", {
             headers: {
               "Authorization": `Bearer ${token}`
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
