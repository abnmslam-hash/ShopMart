"use client"
import React, { useContext } from 'react'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from 'next/link'
import { HeartIcon, Loader, ShoppingCartIcon, UserIcon } from 'lucide-react'
import { CartContext } from '../cartContext/cartContext'
import { signOut, useSession } from 'next-auth/react'
import { Session } from 'inspector/promises'
import wishlist from '@/app/(pages)/wishlist/page'
import { WishlistContext } from '../cartContext/WishlistContext'

export default function Navbar() {
    const session =  useSession()
 const {cartData,isLoadingNav}= useContext(CartContext)

const {WishlistData,isLoading} = useContext(WishlistContext)
        console.log(WishlistData);

  return (
    <>
    <nav className='bg-accent  '>
      <div className='container mx-auto  text-2xl font-semibold py-3'>
        <div className='flex items-center justify-between'>
 <h1 className='font-bold text-xl'><Link href={"/"}>
 
 <span className="px-3 mx-2 py-0.5 rounded-lg text-white bg-black">S</span>
 ShopMart</Link></h1>
  <NavigationMenu>
  <NavigationMenuList>

    
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/products">products</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>


    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/brands">brands</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/categories">categories</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>


  </NavigationMenuList>
</NavigationMenu>

<div className='flex gap-2'>
  { session.status=='authenticated' && <h2>HI {session.data.user?.name}</h2>}

  <DropdownMenu>
  <DropdownMenuTrigger><UserIcon/></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    { session.status=="authenticated"?
    <>
  <Link href={"/profile"}>  <DropdownMenuItem>Profile</DropdownMenuItem></Link>
    <DropdownMenuItem onClick={()=>signOut({callbackUrl:"/"})}>Logout</DropdownMenuItem>
    </>:
<>
  <Link href={"/login"}>  <DropdownMenuItem>Login</DropdownMenuItem></Link>
  <Link href={"/register"}>  <DropdownMenuItem>Register</DropdownMenuItem></Link>
</>
    }
  </DropdownMenuContent>
</DropdownMenu>


  {
  session.status=='authenticated' &&
  <div className='mx-2 relative '><Link href={"/wishlist"}>

<HeartIcon />
 <Badge className="h-4 min-w-3 absolute -top-2 -right-3 rounded-full px-1 font-mono tabular-nums">
        {isLoading?<Loader className=' animate-spin'/>:WishlistData?.count }

        
        </Badge>
</Link>

</div>
}

{
  session.status=='authenticated' &&
  <div className=' relative'>
 < Link href={"/cart"}>
  <ShoppingCartIcon/>
 <Badge className="h-4 min-w-3 absolute -top-2 -right-3 rounded-full px-1 font-mono tabular-nums">
        {isLoadingNav?<Loader className=' animate-spin'/>: cartData?.numOfCartItems}
        </Badge></Link>
</div>
}


</div>

        </div>

      </div>
    </nav>
    </>
  )
}
