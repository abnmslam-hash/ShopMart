'use client'
import { HeartIcon, Loader } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { Button } from '../ui/button'
import toast from 'react-hot-toast';
import { WishlistContext } from '../cartContext/WishlistContext';
import { useAuth } from '@/hooks/useAuth';

export default function AddToWishlist({productId}:{productId:string}) {
    const [isLoading, setIsLoading] = useState(false);
    const { token } = useAuth();

  let {getWishlist, setWishlistData}=  useContext(WishlistContext)

  async  function  addProductToWishlist() {
    if (!token) {
        toast.error("Please login first");
        return;
    }
    
    setIsLoading(true)
         const respons = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
              method: "POST",
              body: JSON.stringify({ productId }),
              headers: {
                token: token,
                "content-type": "application/json",
              },
            });
            const data = await respons.json();
                data.status == "success" && toast.success("product added to wishlist")
await getWishlist()
            console.log(data);
            setIsLoading(false)
        
    }
  return (
    <div>
      <Button onClick={addProductToWishlist}> {isLoading?<Loader className=' animate-spin'/> : <HeartIcon />} </Button>      

    </div>
  )
}
