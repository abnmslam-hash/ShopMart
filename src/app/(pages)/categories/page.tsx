import React from 'react'
import {BrandI, CategoryI, } from "@/interFaces";

import {
  Card,
  CardDescription,
  CardHeader,
} from "@/components/ui/card"
import Image from 'next/image';
import Link from 'next/link';





export default async function Category() {
 const respons= await fetch("https://ecommerce.routemisr.com/api/v1/categories")
 const {data:Categorys}:{data:CategoryI[]} = await respons.json()
 console.log(Categorys);
 
  return (
    <>
    <h1 className='text-center py-5 font-bold '>Category</h1>
      <div className=' gap-3 py-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 '>
        
         {Categorys.map((Categorys)=> <div key={Categorys._id}>
       <Link href={"/categories/" + Categorys._id}>
          
        <Card >
  <CardHeader>
    <Image className=' w-full' src={Categorys.image} alt='' height={300} width={300}/>
    <CardDescription className='text-center bg-black py-2 text-white font-bold rounded-2xl'>{Categorys.name}</CardDescription>
  </CardHeader>
</Card>
       </Link>
      </div>
)}
      </div>
    </>
  )
}
