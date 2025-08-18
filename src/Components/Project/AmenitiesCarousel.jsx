import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Controller } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import house1 from "../../assets/house1.jpg";
import house2 from "../../assets/house2.jpg";
import house3 from "../../assets/Image1.jpg";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const amenities = [
  {
    title: "Swimming Pool",
    description:
      "Unwind and refresh in our crystal-clear swimming pool, perfect for both relaxation and recreation.",
    image: house1,
  },
  {
    title: "Gym",
    description:
      "Stay fit and energized with our fully equipped modern gym for all your workout needs.",
    image: house2,
  },
  {
    title: "Park",
    description:
      "Enjoy peaceful walks and fresh air in our beautifully landscaped green parks.",
    image: house3,
  },
];

export default function AmenitiesCarousel() {
  // store swiper instances
  const [textSwiper, setTextSwiper] = useState(null);
  const [imageSwiper, setImageSwiper] = useState(null);

  return (
    <div className="bg-blue-50 py-12 font-family">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold">
          Amenities That Elevate Everyday Living
        </h2>
        <p className="text-gray-600 mt-2 max-w-3xl mx-auto leading-loose">
          Our projects are designed to offer more than just a home—they offer a
          lifestyle. From lush green parks to fully equipped gyms, discover
          amenities that make everyday living more enjoyable.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-6">
        {/* LEFT SIDE (Text + controls) */}
        <div>
          <div className="mt-6">
            <Swiper
              modules={[Navigation, Pagination, Controller]}
              onSwiper={setTextSwiper}
              controller={{ control: imageSwiper }}
              pagination={{
                clickable: true,
                el: ".custom-pagination",
              }}
              navigation={{
                prevEl: ".custom-prev",
                nextEl: ".custom-next",
              }}
              className="max-w-md"
            >
              {amenities.map((item, index) => (
                <SwiperSlide key={index}>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-gray-600 leading-loose">{item.description}</p>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Controls */}
            <div className="flex items-center gap-6 mt-4">
              {/* Arrows */}
              <div className="flex gap-3">
                <button className="custom-prev bg-gray-200 p-2 rounded-full hover:bg-blue-600 hover:text-white transition">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="custom-next bg-gray-200 p-2 rounded-full hover:bg-blue-600 hover:text-white transition">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              {/* Dots */}
              <div className="custom-pagination flex gap-2 [&>*]:w-3 [&>*]:h-3 [&>*]:bg-gray-400 [&>*]:rounded-full [&>.swiper-pagination-bullet-active]:bg-blue-600"></div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (Images) */}
        <div>
          <Swiper
            modules={[Controller]}
            onSwiper={setImageSwiper}
            controller={{ control: textSwiper }}
          >
            {amenities.map((item, index) => (
              <SwiperSlide key={index}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="rounded-xl shadow-md"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
