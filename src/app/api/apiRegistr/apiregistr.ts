import { registerSchemValidation } from '@/scheme/register.scheme';
import { Data } from '../../../interFaces/cart';

export default async function signUp({data}:{data:registerSchemValidation}) {

      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const datab = await res.json();
      console.log(datab);

      if (datab.message === "success") {
        return { success: true, data: datab };
        
      } else {
        // Handle existing account error
        if (datab.message?.includes("already exists") || datab.message?.includes("email")) {
          throw new Error("This email is already registered. Please login instead.");
        }
        throw new Error(datab.message || "Registration failed");
      }
}