import { refine, z } from "zod"

export const registerSchema = z.object({

name:z.string("invalid name").nonempty("name is required").min(3, 'min 3 chars').max(30 , 'max 30 chars'),
email:z.email("invalid email").nonempty("email is required"),
password:z.string().nonempty("password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/),
rePassword:z.string().nonempty("rePassword is required"),
phone:z.string().nonempty("phone is required").regex(/^(\+2)?(01)[0-25]\d{8}$/),

 
}).refine((data)=>data.password == data.rePassword , {
    message :"Password & rePassword not match",
    path:["rePassword"]
})

export type registerSchemValidation = z.infer<typeof registerSchema>