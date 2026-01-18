import { ProductI } from "@/interFaces";
import { Params } from "next/dist/server/request/params";
import React from "react";
import AddToCart from "@/components/addToCart/addToCart";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
}from "@/components/ui/card";



import Image from "next/image";
import MyStareIcon from "@/components/myStareIcon/myStareIcon";
import { Button } from "@/components/ui/button";
import { HeartIcon } from "lucide-react";
import CarouselSlediar from "@/components/carouselSlediar/carouselSlediar";



export default async function prodductDatails({ params }: { params: Params }) {
  let { productId } = await params;
  const resbons = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products/" + productId
  );
  const { data: product }: { data: ProductI } = await resbons.json();
  console.log(product);

  return (
    <>
      <Card className="grid grid-cols-2 md:grid-cols-2 items-center w-3/4 my-7 mx-auto p-4 ">
        <div>

        <CarouselSlediar images={product.images} altContent={product.title}/>


        </div>
        <div>
          <CardHeader>
            <div className=" mb-7">
              <CardDescription>{product.brand.name}</CardDescription>
              <CardTitle className="font-bold">{product.title}</CardTitle>
            </div>
            <CardTitle className="font-normal mb-7">
              {product.description}
            </CardTitle>
            <CardDescription>{product.category.name}</CardDescription>
          </CardHeader>

          <CardContent className="mb-5">
            <div className="flex gap-2">
              <p className="flex">
                <MyStareIcon />
                <MyStareIcon />
                <MyStareIcon />
                <MyStareIcon />
                <MyStareIcon />
              </p>
              <CardDescription>({product.ratingsQuantity})</CardDescription>
            </div>
           <div className="flex justify-between me-7">
             <p className="font-bold">EGP {product.price}.00</p>
             <p className="font-bold">Quantity - {product.quantity}</p>

           </div>
          </CardContent>
         <AddToCart productId={product._id}/>
        </div>
      </Card>
    </>
  );
}
