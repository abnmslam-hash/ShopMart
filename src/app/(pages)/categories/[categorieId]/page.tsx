import { BrandI, ProductI,  } from "@/interFaces";
import { Params } from "next/dist/server/request/params";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import MyStareIcon from "@/components/myStareIcon/myStareIcon";
import Link from "next/link";
import AddToCart from "@/components/addToCart/addToCart";


export default async function categoryDetails({ params }: { params: Params }) {
  let {categorieId}= await params;
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category=${categorieId}` 
  );
  const { data:products}: { data: ProductI[] } = await response.json();
  console.log(products.length);
if (products.length===0) {

 return(
    <div className="flex items-center justify-center h-screen">
  <h1 className=" text-3xl font-semibold">No products......</h1>

 </div>
 )
}else{
  
  return (
     <>
      <div className=" gap-3 py-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
        {products.map((product) => (
          <div key={product.id}>
            <Card className="">

              <Link href={"/products/" + product._id }>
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

}
