"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link";
import "swiper/css";
import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";

export default function HomePage() {
  return (
    <>
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        pagination={{ clickable: true }}
        loop={true}
      >
        <SwiperSlide>
          <div className="flex w-full items-center justify-between px-32 py-10 bg-[#f7f9fb]">
            <div className="flex flex-col gap-4 max-w-lg">
              <h1 className="text-5xl font-bold leading-tight text-gray-800">
                Lessons and insights <br />
                <span className="text-green-600">from 8 years</span>
              </h1>

              <p className="text-gray-500">
                Where to grow your business as a photographer: site or social
                media?
              </p>

              <Link
                href="/register"
                className="bg-green-600 text-white max-w-24 py-2 rounded-md text-center hover:bg-green-700"
              >
                Register
              </Link>
            </div>

            <div>
              <img
                src="logo-register.png"
                alt="illustration"
                className="w-[380px] h-auto"
              />
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-red-500 w-full h-full text-white flex items-center justify-center text-3xl">
            Slide 2
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-green-500 w-full h-full text-white flex items-center justify-center text-3xl">
            Slide 3
          </div>
        </SwiperSlide>
      </Swiper>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: #d1d5db;
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background: #16a34a !important;
        }
      `}</style>

      <section className="w-full py-16 bg-white text-center">
        <h2 className="text-3xl font-semibold text-gray-800">Our Clients</h2>
        <p className="text-gray-500 mt-2">
          We have been working with some Fortune 500+ clients
        </p>

        <div className="flex items-center justify-around px-2 gap-12 mt-10  flex-wrap">
          <img src="/logo1.png" className="w-14 opacity-80" alt="client" />
          <img src="/logo2.png" className="w-14 opacity-80" alt="client" />
          <img src="/logo3.png" className="w-14 opacity-80" alt="client" />
          <img src="/logo1.png" className="w-14 opacity-80" alt="client" />
          <img src="/logo2.png" className="w-14 opacity-80" alt="client" />
          <img src="/logo3.png" className="w-14 opacity-80" alt="client" />
          <img src="/logo1.png" className="w-14 opacity-80" alt="client" />
        </div>
      </section>

      <section className="w-full py-20 bg-white text-center">
        <h2 className="text-4xl font-semibold text-gray-800 leading-tight">
          Manage your entire community <br /> in a single system
        </h2>

        <p className="text-gray-500 mt-3">Who is Nextcent suitable for?</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 px-10 md:px-32">
          <div className="shadow-md p-10 rounded-xl bg-white text-center">
            <div className="w-16 h-16  rounded-lg mx-auto flex items-center justify-center">
              <img src="/icon-membership.png" alt="icon" className="w-10" />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mt-6">
              Membership Organisations
            </h3>
            <p className="text-gray-500 mt-3">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>

          <div className="shadow-md p-10 rounded-xl bg-white text-center">
            <div className="w-16 h-16  rounded-lg mx-auto flex items-center justify-center">
              <img src="/icon-building.png" alt="icon" className="w-10" />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mt-6">
              National Associations
            </h3>
            <p className="text-gray-500 mt-3">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>

          <div className="shadow-md p-10 rounded-xl bg-white text-center">
            <div className="w-16 h-16  rounded-lg mx-auto flex items-center justify-center">
              <img src="/icon-club.png" alt="icon" className="w-10" />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mt-6">
              Clubs And Groups
            </h3>
            <p className="text-gray-500 mt-3">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-white px-10 md:px-32">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <img
              src="/pixelgrade-illustration.png"
              alt="illustration"
              className="w-[380px] h-auto"
            />
          </div>

          <div className="max-w-xl">
            <h2 className="text-4xl font-bold text-gray-800 leading-tight">
              The unseen of spending three <br /> years at Pixelgrade
            </h2>

            <p className="text-gray-500 mt-5 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
              amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
              Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
              tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
              Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
              elementum pulvinar odio.
            </p>

            <button className="bg-green-600 text-white px-6 py-2 rounded-md mt-6 hover:bg-green-700">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-[#f7f9fb] px-10 md:px-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-semibold text-gray-800 leading-snug">
              Helping a local <br />
              <span className="text-green-600">business reinvent itself</span>
            </h2>
            <p className="text-gray-500 mt-5">
              We reached here with our hard work and dedication
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div className="flex items-center gap-4">
              <img src="/icon-members.png" className="w-10" alt="" />
              <div>
                <h3 className="text-2xl font-bold text-gray-800">2,245,341</h3>
                <p className="text-gray-500 text-sm">Members</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <img src="/icon-club2.png" className="w-10" alt="" />
              <div>
                <h3 className="text-2xl font-bold text-gray-800">46,328</h3>
                <p className="text-gray-500 text-sm">Clubs</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <img src="/icon-booking.png" className="w-10" alt="" />
              <div>
                <h3 className="text-2xl font-bold text-gray-800">828,867</h3>
                <p className="text-gray-500 text-sm">Event Bookings</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <img src="/icon-payment.png" className="w-10" alt="" />
              <div>
                <h3 className="text-2xl font-bold text-gray-800">1,926,436</h3>
                <p className="text-gray-500 text-sm">Payments</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
