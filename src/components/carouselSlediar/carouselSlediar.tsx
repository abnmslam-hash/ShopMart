"use client"
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
}from "@/components/ui/card";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import Image from 'next/image';




export default function CarouselSlediar({images , altContent}:{images:string[] , altContent:string}) {
  return<>
    <Carousel
          opts={{
    loop: true,
  }}
   plugins={[
        Autoplay({
          delay: 1500,
        }),
      ]}
          >
  <CarouselContent>
   {images.map((img)=> <CarouselItem>
      <Image
            className="w-3/5"
            src={img}
            alt={altContent}
            width={300}
            height={200}
          />
          </CarouselItem>)}
   
  </CarouselContent>
  
</Carousel>
  </>
}
