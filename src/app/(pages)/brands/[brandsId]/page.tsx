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


export default async function brandDatails({ params }: { params: Params }) {
  let { brandsId } = await params;
  const resbons = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?brand=${brandsId}` 
  );
  const { data:brands}: { data: ProductI[] } = await resbons.json();
  console.log(brands);
if (!brands||brands.length===0) {

 return(
    <div className="flex items-center justify-center h-screen">
  <h1 className=" text-3xl font-semibold">No products......</h1>

 </div>
 )
}else{
  
  return (
     <>
      <div className=" gap-3 py-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
        {brands.map((brand) => (
          <div key={brand.id}>
            <Card className="">

              <Link href={"/products/" + brand._id}>
                <CardHeader>
                  <Image
                    className=" w-full"
                    src={brand.imageCover}
                    alt=""
                    height={300}
                    width={300}
                  />
                  <CardDescription>{brand.brand.name}</CardDescription>
                  <CardTitle>{brand.title.split(" ", 2).join(" ")}</CardTitle>
                  <CardDescription>{brand.category.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex ">
                    <MyStareIcon />
                    <MyStareIcon />
                    <MyStareIcon />
                    <MyStareIcon />
                    <p>{brand.ratingsAverage}</p>
                  </div>
                  <p className="font-bold pt-1">EGP : {brand.price}</p>
                </CardContent>
               </Link>
              
             <AddToCart productId={brand._id}/>

            </Card>
          </div>
        ))}
      </div>
    </>
  );
}

}
