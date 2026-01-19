"use client"
import React, { useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { signIn } from "next-auth/react"
import { useSearchParams } from 'next/navigation'
import { Loader } from 'lucide-react'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

const formSchema = z.object({
  email: z.string().email("invalid email").nonempty("email is required"),
  password: z.string().nonempty("password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/)
})

type FormFields = z.infer<typeof formSchema>

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  let searchParams = useSearchParams()
  console.log(searchParams.get("error"))

  // 1. Define your form.
  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: ""
    },
  })

  // 2. Define a submit handler.
  async function onSubmit(values: FormFields) {
    setIsLoading(true)
    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      callbackUrl: "/",
      redirect: true
    })

    console.log(values)
    setIsLoading(false)
  }

  return (
    <>
      <div className='flex flex-col justify-center items-center min-h-[75vh]'>
        <h1 className='text-2xl my-3 font-medium'>Login Now </h1>
        <Card className='p-5 w-sm'>
          <Form {...form}>
            {searchParams.get("error") && <h3 className='text-sm p-0 text-red-500'>{searchParams.get("error")}</h3>}

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>email</FormLabel>
                    <FormControl>
                      <Input placeholder="ali@exmample.com" {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>password</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button className='w-full' type="submit">
                Submit
                {isLoading && <Loader className=' animate-spin' />}
              </Button>
            </form>

            <div className='text-center pt-2 space-y-2'>
              <Link
                href='/forgot-password'
                className='text-sm text-gray-600 hover:text-gray-900 underline'
              >
                Forgot Password?
              </Link>
              <div>
                <span className='text-sm text-gray-600'>Don't have an account? </span>
                <Link
                  href='/register'
                  className='text-sm text-blue-600 hover:text-blue-800 underline font-medium'
                >
                  Register
                </Link>
              </div>
            </div>
          </Form>
        </Card>
      </div>
    </>
  )
}
