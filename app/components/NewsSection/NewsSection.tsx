/* eslint-disable react/no-unescaped-entities */
 


import Image from "next/image";
import Link from "next/link";
import sidle1 from "../../asstes/side/side1.jpg"
import middile from "../../asstes/middle/middile1.jpg";
import right1 from "../../asstes/right/right1.jpg"

import Categories from "../Categories/Categories";
import BrowseByTag from "../BrowseByTag/BrowseByTag";
import PopularNews from "../PopularNews/PopularNews";
import Recommended from "../Recommended/Recommended";

export default function TravelCategoryPage() {
  
  

  return (
   <div className="bg-gray-100">
     <main className=" mx-auto px-4 py-10">
      <div className="grid grid-cols-12 gap-8">

        {/* ================= LEFT SIDEBAR ================= */}
        <aside className="col-span-12 lg:col-span-3 space-y-6   ">
          <div className="shadow-2xl p-3">
            <h3 className="font-bold border-b pb-2">Don't Miss It</h3>

          {[1, 2,3].map((item) => (
            <div key={item}>
              <div className="relative w-full h-40 mb-2">
                <Image
                  src={sidle1}
                  alt="Post"
                  fill
                  className="object-cover"
                />
              </div>

              <span className="inline-block bg-red-600 text-white text-xs px-2 py-1 mb-2">
                POLITICS
              </span>

              <h4 className="font-semibold leading-snug">
                Jokowi, Prabowo could buy more time in VP selection
              </h4>

              <p className="text-xs text-gray-500 mt-1">
                August 10, 2018
              </p>
            </div>
          ))}
          </div>

          <Categories/>

          <BrowseByTag/>
        </aside>

        {/* ================= MAIN CONTENT ================= */}
        <section className="col-span-12 lg:col-span-6 shadow-2xl p-3">

          {/* Breadcrumb */}
          <p className="text-sm text-gray-500 mb-2">
            <Link href="/" className="hover:underline">Home</Link> ›
            <span className="mx-1">Category</span> ›
            <span className="text-black">Travel</span>
          </p>

          {/* Title */}
          <h1 className="text-4xl font-bold mb-2">Travel</h1>
          <p className="text-gray-500 mb-8">
            You can add some category description here.
          </p>

          {/* Post Item */}
          {[1, 2,3,4,5,6,7,8].map((item) => (
            <div key={item} className="flex gap-4 mb-8">
              <div className="relative w-56 h-36 flex-shrink-0">
                <Image
                  src={middile}
                  alt="Post"
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h2 className="text-xl font-bold leading-snug hover:underline cursor-pointer">
                  Indonesia’s Largest Fleet Of Taxis Teams Up To Beat Ride-hailing Apps
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  by <span className="font-medium">JOHN DOE</span> • August 8, 2018 • 0
                </p>

                <p className="text-gray-600 mt-2 text-sm line-clamp-2">
                  When we get out of the glass bottle of our ego and when we escape
                  like the squirrels in the...
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* ================= RIGHT SIDEBAR ================= */}
        <aside className="col-span-12 lg:col-span-3 space-y-6">
          <div className="border p-6">
            <h3 className="font-bold mb-2">
              Sign Up For Our Newsletter
            </h3>

            <p className="text-sm text-gray-500 mb-4">
              Subscribe to our mailing list to receive daily updates directly
              into your inbox!
            </p>

            <input
              type="email"
              placeholder="Your email address"
              className="w-full border px-3 py-2 mb-3 text-sm"
            />

            <button className="w-full bg-black text-white py-2 text-sm font-semibold">
              SIGN UP
            </button>
          </div>

          <div className="relative w-full max-w-md   rounded-md">
          {/* Background Image */}
            <Image
              src={right1}
              alt="Banner Ad"
               
              className="object-cover"
               
            />

            
            

             
          </div>


          <PopularNews/>
          <Recommended/>
        </aside>

      </div>
    </main>
   </div>
  );
}
