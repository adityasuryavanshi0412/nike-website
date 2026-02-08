import React from "react";
import { shoesProducts } from "../assets/images";
import { shoesProducts2 } from "../assets/images";
import { otherImg } from "../assets/images";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Mousewheel } from "swiper/modules";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
      <div className="md:text-xl pt-5 space-y-5">
        <h1 className="text-3xl md:text-5xl font-bold text-center">Products</h1>

        <div>
          <Swiper
            slidesPerView={"auto"}
            spaceBetween={50}
            loop={true}
            speed={5000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            modules={[Autoplay]}
          >
            {shoesProducts.map((e, i) => {
              return (
                <SwiperSlide
                  key={i}
                  className="!w-[200px] text-center m-4 rounded-md shadow-black shadow-lg pb-2 overflow-hidden bg-gray-300 space-y-2 flex flex-col items-center"
                >
                  <img
                    className="h-[150px] w-full object-cover"
                    src={e.image}
                    alt="product"
                  />
                  <p className="font-medium">{e.title}</p>
                  <button className="bg-black px-4 py-1 text-white rounded-sm hover:scale-105 active:scale-100 transition-all cursor-pointer">
                    {e.shopNow}
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <Swiper
            slidesPerView={"auto"}
            spaceBetween={50}
            loop={true}
            speed={5000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
          >
            {shoesProducts2.map((e, i) => {
              return (
                <SwiperSlide
                  key={i}
                  className="!w-[200px] text-center m-4 rounded-md shadow-black shadow-lg pb-2 overflow-hidden bg-gray-300 space-y-2 flex flex-col items-center"
                >
                  <img
                    className="h-[150px] w-full object-cover"
                    src={e.image}
                    alt="product"
                  />
                  <p className="font-medium">{e.title}</p>
                  <button className="bg-black cursor-pointer px-4 py-1 text-white rounded-sm hover:scale-105 active:scale-100 transition-all">
                    {e.shopNow}
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        <div className="md:flex gap-2 justify-around">
          <div className="md:w-1/2 p-3 space-y-5">
            <h1 className="text-3xl md:text-4xl font-bold text-center">
              YOUR FEET DESERVE THE BEST
            </h1>
            <p>
              Your feet desere more than just shoes. they deserv comfort
              performance and style nike shoes are designed with advanced
              cushioning breathable materials and innovative technology to
              support you in every step whether you're running thraning ou
              styleng your everyday look nike delivers unmatched quality that
              keeps you maoving forward with confidence.
            </p>
            <div>
              <button className="bg-red-600 rounded-sm px-4 py-2 text-white border-2 border-gray-500 hover:scale-110 active:scale-105 transition-all">
                Shop Now
              </button>
              <button className="bg-gray-300 rounded-sm px-4 py-2 border-2 border-gray-500 hover:scale-110 active:scale-105 transition-all ml-10">
                Category
              </button>
            </div>

            <p>Also Available on</p>
            <div className="flex gap-5">
              <img
                className="h-12 w-12 hover:scale-110 active:scale-105 transition-all"
                src={otherImg.amazonLogo}
                alt="amazon logo"
              />
              <img
                className="h-12 w-12 hover:scale-110 active:scale-105 transition-all"
                src={otherImg.flipcartLogo}
                alt="flipcart logo"
              />
            </div>
          </div>
          <div className="p-3 md:w-1/2 xl:w-1/3">
            <img
              className="shadow-lg shadow-black rounded-sm"
              src={otherImg.shoes}
              alt="shoes images"
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
