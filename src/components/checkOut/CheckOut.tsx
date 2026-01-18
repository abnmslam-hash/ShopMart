"use client"
import React, { useRef } from 'react'
import { Button } from '../ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from '@radix-ui/react-dropdown-menu'
import { DialogClose } from '@radix-ui/react-dialog'
import { Input } from '../ui/input'
export default function CheckOut({cartId}:{cartId:string}) {

  let detailsInput =  useRef<HTMLInputElement | null>(null)
  let phoneInput =  useRef<HTMLInputElement | null>(null)
  let cityInput =  useRef<HTMLInputElement | null>(null)

    async function checkOutSession() {
     const shippingAddress={
      details:detailsInput.current?.value,
      phone:phoneInput.current?.value,
      city:cityInput.current?.value
     }
      const response= await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,{
        method:"POST",
        body:JSON.stringify({shippingAddress}),
       headers: {
          token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDgyYzBkNjU4ZjE3ODFjNzVhMDhkOSIsIm5hbWUiOiJBbGkgTXNsYW0iLCJyb2xlIjoidXNlciIsImlhdCI6MTc2NjM0NDc5NywiZXhwIjoxNzc0MTIwNzk3fQ.HANAkmoH20_wL0RmVcYMcsCkDdkgsvUnEuvsrc-pJNU`,
         "content-type": "application/json",
        },
      })
    const data = await response.json()
    console.log(data);
    if (data.status=="success") {
        window.location.href=data.session.url
        
    }
    
    }



  return (
    <>
<Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline"  className="w-full m-2  p-5">Proceed to Checkout</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Address</DialogTitle>
            <DialogDescription>
             Add a shipping address for your deliveries.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">

            <div className="grid gap-3">
              <Label >City:</Label>
              <Input ref={cityInput} id="City" />
            </div>

           <div className="grid gap-3">
              <Label >details:</Label>
              <Input ref={detailsInput} id="details" />
            </div>

           <div className="grid gap-3">
              <Label >phone:</Label>
              <Input ref={phoneInput} id="phone" />
            </div>

          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={()=>checkOutSession()} type="submit">Visa </Button>
            <Button type="submit">cash</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
    </>
  )
}
