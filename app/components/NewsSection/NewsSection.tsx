/* eslint-disable react/no-unescaped-entities */
 


import Image from "next/image";
import Link from "next/link";
import sidle1 from "../../asstes/side/side1.jpg"
import middile from "../../asstes/middle/middile1.jpg";
import right1 from "../../asstes/right/right1.jpg"
import right2 from "../../asstes/right/right2.jpg"

export default function TravelCategoryPage() {
  
  const newsItems = [
    {
      number: '02',
      title: 'The Sacred Balinese "Fire Horse" Dance: Sanghyang Jaran Dance',
      shares: '1100 SHARES',
    },
    {
      number: '03',
      title: 'Grab tackles Jakarta\'s odd-even license plate policy with special license plate algorithm',
      shares: '954 SHARES',
    },
    {
      number: '04',
      title: 'A Digital Media Startup Growing Up With Millennial Women',
      shares: '911 SHARES',
    },
    {
      number: '05',
      title: 'Presidential Train Now Available For Jakartans Traveling To Bandung',
      shares: '877 SHARES',
    },
  ];

  return (
   <div className="bg-gray-100">
     <main className=" mx-auto px-4 py-10">
      <div className="grid grid-cols-12 gap-8">

        {/* ================= LEFT SIDEBAR ================= */}
        <aside className="col-span-12 lg:col-span-3 space-y-6 shadow-2xl p-3  ">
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
          {[1, 2,3,4,5,6,7].map((item) => (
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

          <div className="relative w-full max-w-md h-[420px]  rounded-md">
          {/* Background Image */}
            <Image
              src={right1}
              alt="Banner Ad"
               
              className="object-cover"
               
            />

            
            

             
          </div>


          <div className="min-h-screen bg-gray-100 p-2 shadow-2xl">
 
            <div className="mb-6 border-b">
              <h1 className="text-2xl font-bold text-gray-800 mb-1">Popular News</h1>
            
            </div>

     
            <div className="space-y-4 max-w-md mx-auto">  

              {/* First News Card */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden ">
                {/* Image Section */}
                <div className="relative w-full h-32 flex-shrink-0">
                  <Image
                    src={right2} // Replace with actual image URL
                    alt="Election protest"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text Section */}
                <div className=" ">
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900 leading-tight">
                      ‘Election was rigged’ says opposition, police confirm
                    </h2>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded">01</span>
                    <div className="flex items-center text-xs text-gray-500">
                      <span>1563 shares</span>
                      <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M7 8a4 4 0 110-8 4 4 0 010 8zM14 8a4 4 0 110-8 4 4 0 010 8zM7 12a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
             
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Trending Stories</h1>
          <div className="space-y-4">
            {newsItems.map((item, index) => (
              <div
                key={index}
                className=" rounded-lg   p-3  "
              >
                <div className="flex items-start space-x-2">
                  <div className="flex-shrink-0">
                    <span className="inline-block w-8 h-8 bg-gray-500 text-white text-sm font-bold rounded-full flex items-center justify-center">
                      {item.number}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">
                      {item.shares}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
                

              
          </div>
        </aside>

      </div>
    </main>
   </div>
  );
}
