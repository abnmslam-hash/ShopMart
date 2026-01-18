import { Loader, Loader2, Loader2Icon } from "lucide-react";
import React from "react";

export default function Loading() {
  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-lg px-10 py-8 flex flex-col items-center gap-5">
        
        {/* Spinner */}
          <Loader className="relative w-14 h-14 animate-spin" />

        {/* Text */}
        <div className="text-center ">
         
           <h2 className="font-bold mt-3 text-xl">
            <a href="/">
              <span className="px-3 mx-2 py-0.5 rounded-lg text-white bg-black">
                S
              </span>
              ShopMart
            </a>
          </h2>
        </div>

      </div>
    </div>
  );
}
