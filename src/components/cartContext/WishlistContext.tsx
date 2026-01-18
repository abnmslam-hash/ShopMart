"use client"
import wishlist from "@/app/(pages)/wishlist/page";
import { WishlistRespones } from "@/interFaces";
import { createContext, ReactNode, useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export const WishlistContext = createContext<{

  WishlistData: WishlistRespones | null,

  setWishlistData: (value: WishlistRespones | null) => void,

  isLoading: boolean,

  setIsLoading: (value: boolean) => void
  getWishlist: () => void

}>
  ({
    WishlistData: null,
    setWishlistData: () => { },
    isLoading: false,
    setIsLoading: () => { },
    getWishlist: () => { },
  })
export default function WishlistContextProvider({ children }: { children: ReactNode }) {

  const [isLoading, setIsLoading] = useState(false);

  const [WishlistData, setWishlistData] = useState<WishlistRespones | null>(null);
  const { token } = useAuth();

  async function getWishlist() {
    if (!token) return;

    setIsLoading(true)
    try {
      const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
        headers: {
          "token": token,
        }
      })

      const data: WishlistRespones = await response.json()
      setWishlistData(data)
      console.log(data);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      getWishlist()
    }
  }, [token])

  return <WishlistContext.Provider value={{ WishlistData, setWishlistData, isLoading, setIsLoading, getWishlist }}>
    {children}
  </WishlistContext.Provider>

}