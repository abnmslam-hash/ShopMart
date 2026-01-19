'use client'
import Loading from '@/components/ui/loading'
import { WishlistContext } from '@/components/cartContext/WishlistContext'
import { Button } from '@/components/ui/button'
import { WishlistRespones } from '@/interFaces'
import { HeartCrackIcon, HeartIcon, HeartOffIcon, HeartPlusIcon, Loader } from 'lucide-react'
import Link from 'next/link'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '@/hooks/useAuth'

export default function wishlist() {
    const [removingId, setRemovingId] = useState<null | string>(null);
    const { token } = useAuth();
  
  const {WishlistData,isLoading,setWishlistData,getWishlist} = useContext(WishlistContext)
  
  if (!WishlistData || isLoading) {
    return <Loading size="large" text="Loading wishlist..." fullScreen />
  }
  
  async function removCartItem(productId: string) {
        if (!token) {
            toast.error("Please login first");
            return;
        }
        
        setRemovingId(productId);

    const respoense = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
        method: "DELETE",
        headers: {
          "token": token,
        },
      });
        const data: WishlistRespones= await respoense.json();
        console.log(data);
        if (data.status==='success') {

          toast.success("product deleted successfully");
          await getWishlist();
        }
       
    
    setRemovingId(null);

  }
  
  return (
    <>
      {WishlistData?.count!>0 ?
        <div>
          <h1 className="text-3xl py-4 font-bold text-center">Wishlist</h1>
          <p className="text-gray-500 font-bold text-center">
            {WishlistData?.count} items in your wishlist
          </p>
          <div className="grid w-2/3 gap-6 mx-auto my-2">

            <div className="lg:col-span-2 space-y-4">

              {WishlistData?.data.map((item) => <div key={item._id}
                  className="relative flex p-5 rounded-2xl border items-center"
                >
               <HeartIcon className='h-4  font-bold absolute top-2 right-3 rounded-full px-1 font-mono tabular-nums' />

                  <img
                    className="p-1 w-24 h-24 md:w-28  md:h-28 rounded-lg m-1"
                    src={item.imageCover}
                    alt={item.title}
                  />

                  <div className="flex-1">

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <h3 className="font-bold">{item.title}</h3>
                        <p className="text-sm text-gray-700">{item.description}</p>
                       
                      </div>

                     
                     <div>
                       <div className="font-semibold">EGP {item.price}.00</div>

                    <div className=" flex justify-between pt-3">
                      
                      <div>

                        <button
                          onClick={() => removCartItem(item._id)}
                          aria-label="remove"
                          className="text-sm cursor-pointer flex text-destructive hover:underline  items-center"
                        >
                          {removingId == item._id&& (
                            <Loader className="animate-spin" />
                           )} 
                          Remove
                        </button>
                      </div>
                    </div>
                     </div>
                    </div>
                   

                  </div>
                </div>
              )}
            </div>

          
          </div>
        </div>:<div className="flex min-h-[75vh] items-center justify-center flex-col">
          <h2 className="text-2xl my-4">Your Wishlist Is Empty..</h2>
          <Link href={"/products"}><Button>Add products to wishlist</Button></Link>
        </div>
      }
    </>
  )
}
