"use client";
import React, { useContext, useState } from "react";
import { CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { HeartIcon, Loader, ShoppingCart } from "lucide-react";
import { json } from "stream/consumers";
import toast from "react-hot-toast";
import { CartContext } from "../cartContext/cartContext";
import AddToWishlist from "../addToWishlist/AddToWishlist";
import { useAuth } from "@/hooks/useAuth";

export default function AddToCart({ productId }: { productId: string }) {
 const {getCart , setCartData}= useContext(CartContext)
 const { token } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
  async function addProductTocart() {
    if (!token) {
        toast.error("Please login first");
        return;
    }
    
setIsLoading(true)
    const respons = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: {
        token: token,
        "content-type": "application/json",
      },
    });
    const data = await respons.json();
    if (data.status == "success") {
        toast.success("product added successfully")
        setCartData(data.data)
        await getCart()
    } else {
        toast.error(data.message || "Failed to add product")
    }
    setIsLoading(false)
  }
  return (
    <>
      <CardFooter className="gap-3">
        <Button onClick={addProductTocart} className="text-sm grow">{isLoading?<Loader className=" animate-spin"/>:<ShoppingCart/>}
          Add To Cart
        </Button>
        <AddToWishlist productId={productId} />
      </CardFooter>
    </>
  );
}
