"use client";
import Louding from "@/app/loading";
import CartContextProvider, {
  CartContext,
} from "@/components/cartContext/cartContext";
import CheckOut from "@/components/checkOut/CheckOut";
import { Button } from "@/components/ui/button";
import { CartResponse } from "@/interFaces";
import { Item } from "@radix-ui/react-navigation-menu";
import { Loader, Trash2 } from "lucide-react";
import Link from "next/link";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { json } from "stream/consumers";
import { useAuth } from "@/hooks/useAuth";

export default function Cart() {
  let { cartData, setCartData, isLoadingNav, getCart } = useContext(CartContext);
  const { token } = useAuth();
  const [removingId, setRemovingId] = useState<null | string>(null);
  const [ubdatengId, setUbdatengId] = useState<null | string>(null);
  const [isClearing, setIsClearing] = useState<boolean>(false);
  if (
    typeof cartData?.data.products[0]?.product == "string" ||
    cartData == null
  ) {
    getCart();
  }

  async function removCartItem(productId: string) {
    if (!token) {
      toast.error("Please login first");
      return;
    }

    setRemovingId(productId);
    const respoense = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      {
        method: "DELETE",
        headers: {
          token: token,
        },
      },
    );
    const data: CartResponse = await respoense.json();
    if (data.status == "success") {
      setCartData(data);
      toast.success("product deleted successfully");
      // Refresh cart to get updated data
      await getCart();
    } else {
      toast.error(data.message || "Failed to delete product");
    }
    console.log(data);

    setRemovingId(null);
  }
  ///////////////////////////////////////////////////////////////////////////////////////////////////////

  async function ubdateCartItem(productId: string, count: number) {
    if (!token) {
      toast.error("Please login first");
      return;
    }

    setUbdatengId(productId);
    const respoense = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      {
        method: "PUT",
        body: JSON.stringify({ count }),
        headers: {
          token: token,
          "content-type": "application/json",
        },
      },
    );

    const data: CartResponse = await respoense.json();
    console.log(data);

    if (data.status == "success") {
      toast.success("product quantity updated successfully");
      setCartData(data);
      // Refresh cart to get updated data
      await getCart();
    } else {
      toast.error(data.message || "Failed to update product");
    }

    setUbdatengId(null);
  }

  /////////////////////////////////////////////////////////////////////////////////////////////////////////
  async function clearCart() {
    if (!token) {
      toast.error("Please login first");
      return;
    }

    setIsClearing(true);
    const respoense = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart`,
      {
        method: "DELETE",
        headers: {
          token: token,
        },
      },
    );

    const data: CartResponse = await respoense.json();
    console.log(data);

    if (data.status == "success" || data.message == "success") {
      toast.success("Cart cleared successfully");
      setCartData(null);
      // Refresh cart to confirm it's cleared
      await getCart();
    } else {
      toast.error(data.message || "Failed to clear cart");
    }

    setIsClearing(false);
  }

  /////////////////////////////////////////////////////////////////////////////////////////////////////////

  return (
    <>
      {isLoadingNav || typeof cartData?.data.products[0]?.product == "string" ? (
        <Louding />
      ) : cartData?.numOfCartItems! > 0 ? (
        <div>
          <h1 className="text-3xl py-4 font-bold">Shopping Cart</h1>
          <p className="text-gray-500">
            {cartData?.numOfCartItems} items in your cart
          </p>
          <div className="grid grid-cols-3 lg:grid-cols-3 gap-6 m-2">
            <div className="lg:col-span-2 space-y-4">
              {cartData?.data.products.map((item) => (
                <div
                  key={item._id}
                  className=" flex p-5 rounded-2xl border items-center"
                >
                  <img
                    className="p-1 w-24 h-24 md:w-28  md:h-28 rounded-lg m-1"
                    src={item.product.imageCover}
                    alt={item.product.title}
                  />

                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <h3 className="font-bold">{item.product.title}</h3>
                        <p className="text-gray-500">
                          {item.product.brand.name} .{" "}
                          {item.product.category.name}
                        </p>
                      </div>

                      <div className="font-semibold">EGP {item.price}.00</div>
                    </div>

                    <div className=" flex justify-between pt-3">
                      <div className="flex">
                        <button
                          disabled={item.count == 1}
                          aria-label="decrease"
                          onClick={() =>
                            ubdateCartItem(item.product.id, item.count - 1)
                          }
                          className=" border w-fit px-3 rounded-md  hover:bg-accent"
                        >
                          -
                        </button>
                        <p className="px-4">
                          {ubdatengId == item.product.id ? (
                            <Loader className="animate-spin" />
                          ) : (
                            item.count
                          )}
                        </p>
                        <button
                          aria-label="increase"
                          onClick={() =>
                            ubdateCartItem(item.product.id, item.count + 1)
                          }
                          className=" border w-fit px-3 rounded-md hover:bg-accent"
                        >
                          +
                        </button>
                      </div>
                      <div>
                        <button
                          onClick={() => removCartItem(item.product._id)}
                          aria-label="remove"
                          className="text-sm cursor-pointer flex text-destructive hover:underline items-center"
                        >
                          {removingId == item.product._id && (
                            <Loader className="animate-spin" />
                          )}
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1  sticky top-18">
              <div className=" rounded-md shadow p-5 border ">
                <h2>Order Summary</h2>
                <div className="flex justify-between py-3">
                  <span className="text-gray-500">
                    Subtotal {cartData?.numOfCartItems} items
                  </span>
                  <span>{cartData?.data.totalCartPrice} EGP</span>
                </div>
                <div className="flex justify-between py-2">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold">Free</span>
                </div>
                <div className="font-medium py-2 border-t">
                  <div className="pt-2 flex justify-between">
                    <span>Total</span>
                    <span>{cartData?.data.totalCartPrice} EGP</span>
                  </div>
                </div>

                <CheckOut cartId={cartData?.cartId!} />
                <Button className="w-full m-2  p-5 border">
                  Continue Shopping
                </Button>
              </div>
              <Button
                onClick={clearCart}
                variant={"outline"}
                className=" mt-2 ms-auto text-destructive flex hover:text-destructive p-5"
              >
                {isClearing ? <Loader className="animate-spin" /> : <Trash2 />}
                Clear Cart
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[75] items-center justify-center flex-col">
          <h2 className="text-2xl my-4">your Cart Is Empty..</h2>
          <Link href={"/products"}>
            <Button>Add products to cart</Button>
          </Link>
        </div>
      )}
    </>
  );
}
