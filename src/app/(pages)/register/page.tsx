'use client'
import signUp from '@/app/api/apiRegistr/apiregistr'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import Loading from '@/components/ui/loading'
import { registerSchema, registerSchemValidation } from '@/scheme/register.scheme'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function Register() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  
  const form = useForm<registerSchemValidation>(
    {
      resolver:zodResolver(registerSchema),
      defaultValues:{
        name:"",
        email:"",
        password:"",
        rePassword:"",
        phone:"",
        
      }
    }
  )
  
  // handle onSubmit
  async function onSubmit(data:registerSchemValidation) {
    setIsLoading(true)
    try {
      const result = await signUp({data});
      if (result.success) {
        toast.success("Registration successful! Redirecting to login...");
        // Show loading for 2 seconds then redirect
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error instanceof Error ? error.message : "Registration failed");
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return <Loading size="large" text="Creating your account..." fullScreen />
  }
  
  return (
    <>
     <Form {...form}>
      <form className='w-1/3 mx-auto my-10  p-3 rounded-2xl shadow ' onSubmit={form.handleSubmit(onSubmit)}>

<FormField    
  control={form.control}
  name="name"
  render={({ field }) => (
    <FormItem  className='my-5'>
      <FormLabel>name:</FormLabel>
      <FormControl>
        <Input placeholder="name" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

<FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem  className='my-5'>
      <FormLabel>email:</FormLabel>
      <FormControl>
        <Input placeholder="email" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
<FormField
  control={form.control}
  name="password"
  render={({ field }) => (
    <FormItem  className='my-5'>
      <FormLabel>password:</FormLabel>
      <FormControl>
        <Input placeholder="password" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
<FormField
  control={form.control}
  name="rePassword"
  render={({ field }) => (
    <FormItem  className='my-5'>
      <FormLabel>rePassword:</FormLabel>
      <FormControl>
        <Input placeholder="rePassword" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
<FormField
  control={form.control}
  name="phone"
  render={({ field }) => (
    <FormItem  className='my-5'>
      <FormLabel>phone:</FormLabel>
      <FormControl>
        <Input placeholder="phone" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
<Button variant={'default'} className='w-full' type="submit" disabled={isLoading}>
  {isLoading ? "Creating Account..." : "Register"}
</Button>
      </form>
     </Form>
    </>
  )
}
