import React from "react";
import { ProductI } from "@/interFaces";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import MyStareIcon from "@/components/myStareIcon/myStareIcon";
import { Button } from "@/components/ui/button";
import { Heading1Icon, HeartIcon, HeaterIcon } from "lucide-react";
import Link from "next/link";
import AddToCart from "@/components/addToCart/addToCart";

export default async function Products() {
  const respons = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products"
  );
  const { data: product }: { data: ProductI[] } = await respons.json();
  console.log(product);
  let products = product

  return (
    <>
      <div className=" gap-3 py-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
        {product.map((product) => (
          <div key={product.id}>
            <Card className="">
              <Link href={"/products/" + product.id}>
                <CardHeader>
                  <Image
                    className=" w-full"
                    src={product.imageCover}
                    alt=""
                    height={300}
                    width={300}
                  />
                  <CardDescription>{product.brand.name}</CardDescription>
                  <CardTitle>{product.title.split(" ", 2).join(" ")}</CardTitle>
                  <CardDescription>{product.category.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex ">
                    <MyStareIcon />
                    <MyStareIcon />
                    <MyStareIcon />
                    <MyStareIcon />
                    <p>{product.ratingsAverage}</p>
                  </div>
                  <p className="font-bold pt-1">EGP : {product.price}</p>
                </CardContent>
               </Link>
              
             <AddToCart productId={product._id}/>

            </Card>
          </div>
        ))}
      </div>
    </>
  );
}
