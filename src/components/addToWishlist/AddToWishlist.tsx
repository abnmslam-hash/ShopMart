'use client'
import { HeartIcon, Loader } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { Button } from '../ui/button'
import toast from 'react-hot-toast';
import { WishlistContext } from '../cartContext/WishlistContext';
import { useAuth } from '@/hooks/useAuth';

export default function AddToWishlist({productId}:{productId:string}) {
    const [isLodaing, setIsLodaing] = useState(false);
    const { token } = useAuth();

  let {getWishlist}=  useContext(WishlistContext)

  async  function  addProdductToWishlist() {
    if (!token) {
        toast.error("Please login first");
        return;
    }
    
    setIsLodaing(true)
         const respons = await fetch(`http://localhost:3000/api/proxy?endpoint=wishlist`, {
              method: "POST",
              body: JSON.stringify({ productId }),
              headers: {
                "Authorization": `Bearer ${token}`,
                "content-type": "application/json",
              },
            });
            const data = await respons.json();
                data.status == "success" && toast.success("product added successfully")
await getWishlist()
            console.log(data);
            setIsLodaing(false)
        
    }
  return (
    <div>
      <Button onClick={addProdductToWishlist}> {isLodaing?<Loader className=' animate-spin'/> : <HeartIcon />} </Button>      

    </div>
  )
}
