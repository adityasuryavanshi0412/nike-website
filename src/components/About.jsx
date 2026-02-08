import React from "react";
import { otherImg } from "../assets/images";
import Footer from "./Footer";

const About = () => {
  return (
    <>
      <div className="md:flex gap-5">
        <div className="space-y-5 px-3 py-5 md:w-2/3">
          <h1 className="text-3xl md:text-5xl font-bold text-center">
            ABOUT NIKE <span className="text-red-600">JUST DO IT.</span>
          </h1>
          <p>
            Nike, Inc. is one of the world's leading sportswear and athletic
            footwear brands. the company's mission is to bring inspiration and
            innovation to every athlete in the world
          </p>
          <br />
          <p>
            (if you have a body, you are an athlete.) Nike combines performance,
            style, and innovation to create products that suppor athletees and
            everyday individuals a like.
          </p> <br />
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            OUR PRODUCTS
          </h1>
          <p>
            Nike offers a wide range of premium quality products, including:
          </p>
          <ul className="list-disc pl-5">
            <li>Athletic and casual footwear</li>
            <li>Sporswear and performance apparel</li>
            <li>Training, running, and lifestyle gear</li>
            <li>Accessories designed for comfort and durability</li>
          </ul>
          <button className=" bg-black px-4 py-1 text-white rounded-sm hover:scale-105 active:scale-100 transition-all">
            Shop Now
          </button>
          <p className="mt-5">
            Every product is crafted to deliver superior comfort,
            performance,and modern design.
          </p>
        </div>
        <div className="md:w-1/3 p-10">
          <img
            className="w-full object-contain shadow-2xl shadow-black"
            src={otherImg.shoesAdd}
            alt="advertising image"
          />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
