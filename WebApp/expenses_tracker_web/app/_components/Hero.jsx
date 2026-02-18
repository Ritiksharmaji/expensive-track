import Image from "next/image";
import React from "react";
import heroImage from "../../public/image.png";

function Hero() {
  return (
  <section className="bg-white">

  {/* Full Screen Text Section */}
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
    
    <div className="max-w-3xl space-y-6">
      <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl leading-tight">
        Understand user flow and
        <strong className="text-indigo-600"> increase </strong>
        conversions
      </h1>

      <p className="text-gray-700 sm:text-lg">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        Natus, provident accusamus impedit minima harum corporis iusto.
      </p>

      <div className="flex gap-4 justify-center pt-4">
        <a
          className="rounded border border-indigo-600 bg-indigo-600 px-6 py-3 font-medium text-white shadow-sm hover:bg-indigo-700"
          href="#"
        >
          Get Started
        </a>

        <a
          className="rounded border border-gray-200 px-6 py-3 font-medium text-gray-700 shadow-sm hover:bg-gray-50 hover:text-gray-900"
          href="#"
        >
          Learn More
        </a>
      </div>
    </div>

  </div>

  {/* Image Section (Normal Height) */}
  <div className="flex justify-center py-16">
    <Image
      src={heroImage}
      alt="hero"
      className="rounded-xl border-2"
    />
  </div>

</section>


  );
}

export default Hero;
