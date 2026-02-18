"use client";

import Image from "next/image";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex h-screen w-full">
      
      {/* LEFT SIDE */}
      <div className="relative hidden md:flex w-1/2 h-full">
        <Image
          src="/login-image.jpg" // put your image in public folder
          alt="Login Background"
          fill
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-10 text-white">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Welcome to Squid 🦑
            </h1>
            <p className="text-sm opacity-80 max-w-md">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Eligendi nam dolorum aliquam, quibusdam aperiam voluptatum.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
    <div className="flex w-full md:w-1/2 h-full items-center justify-center bg-gray-100">
        <SignIn
            appearance={{
            elements: {
                rootBox: "w-full flex justify-center",
                card: "w-full max-w-2xl shadow-none rounded-2xl p-10",
                main: "w-full",
                footer: "w-full",
                headerTitle: "text-2xl font-semibold",
                socialButtonsBlockButton:
                "border rounded-lg py-3",
                formFieldInput:
                "py-3 rounded-lg",
                formButtonPrimary:
                "bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg",
            },
            }}
        />
</div>


</div>
  );
}
