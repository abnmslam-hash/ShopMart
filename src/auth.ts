import { FailedLoginResponse, SuccessLoginResponse } from '@/interFaces/login';
import { AuthOptions } from 'next-auth';
import CredentialsProvider from "next-auth/providers/credentials"


export const  authOptions: AuthOptions ={
  providers:[
    CredentialsProvider({
        name:"ali",
        credentials:{
            email:{},
            password:{}
        },
        authorize:async(credentials)=>{
        const respoense = await  fetch("https://ecommerce.routemisr.com/api/v1/auth/signin",{
            method:"post",
            body:JSON.stringify({
                email:credentials?.email,
                password:credentials?.password
            }),
            headers:{ "content-type": "application/json"}
        })
        const payload:SuccessLoginResponse|FailedLoginResponse = await respoense.json()
        console.log(payload);
        
      if ("token" in payload) {
        return{
            id:payload.user.email ,
            user:payload.user, 
            token :payload.token,

        }}else{
            throw new Error(payload.message)
        }
        }
    })
  ],
  callbacks:{
    jwt:({token,user})=>{
      if (user) {
          token.user=user.user
        token.token=user.token
      }
        return token
        
    },
    session:({session,token})=>{
        session.user=token.user
        session.token=token.token
        return session

    }
  },
  pages:{
    signIn:"/login",
    error:"/login"

  }
}