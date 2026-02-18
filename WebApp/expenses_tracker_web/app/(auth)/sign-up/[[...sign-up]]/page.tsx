"use client";

import Image from "next/image";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex h-screen w-full">

      {/* LEFT SIDE — SIGN UP FORM */}
      <div className="flex w-full md:w-1/2 h-full items-center justify-center bg-gray-100 px-8">
        <SignUp
          appearance={{
            elements: {
              rootBox: "w-full flex justify-center",
              card: "w-full max-w-2xl shadow-none rounded-2xl p-10",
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

      {/* RIGHT SIDE — IMAGE */}
      <div className="relative hidden md:flex w-1/2 h-full">
        <Image
          src="/signup-image.jpg"   // put image in public folder
          alt="Signup Background"
          fill
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-10 text-white">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Join Squid 🦑
            </h1>
            <p className="text-sm opacity-80 max-w-md">
              Create your account and start managing your expenses smarter.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
