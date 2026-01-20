import Image from "next/image";
 


export default function NewsSection() {
  return (
    <section className="max-w-[1240px] mx-auto bg-white border border-gray-200">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4">

        {/* LEFT COLUMN */}
        <aside className="lg:col-span-3 space-y-6">

          {/* THE LATEST */}
          <div>
            <h3 className="text-sm font-bold uppercase border-b pb-2 mb-4">
              The Latest
            </h3>

            <ul className="space-y-4">
              {[
                "Unconventional Workouts That Torch Fat And Sculpt Muscle",
                "Millions of Indigenous People May Lose Voting Rights: Alaskan",
                "Criminal Duo Putri, It's Track Cycling Athlete for Asian Games",
                "President Jokowi 'Asked' Modi Refuses to Sign MOU Law",
                "Garuda operator targets plans for Jakarta–Palembang route",
              ].map((title, i) => (
                <li key={i} className="flex gap-3 text-sm leading-snug">
                  <div className="relative w-16 h-14 shrink-0">
                    <Image src="/thumb.jpg" alt="" fill className="object-cover" />
                  </div>
                  <p className="hover:text-red-600 cursor-pointer">
                    {title}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* OPINION */}
          <div>
            <h3 className="text-sm font-bold uppercase border-b pb-2 mb-4">
              Opinion
            </h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li>Tour showcases shared history of Indonesia and Singapore</li>
              <li>Finland Has an Education System The Other Country Should Learn</li>
              <li>Women in Politics: Equality System for Future in Regional Elections</li>
              <li>China’s Fengpeng and Road for Vietnam Development</li>
            </ul>
          </div>

        </aside>

        {/* CENTER COLUMN */}
        <main className="lg:col-span-6 space-y-6">

          {/* TOP MINI POSTS */}
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border p-2">
                <div className="relative h-16 w-full">
                  <Image src="/mini.jpg" alt="" fill className="object-cover" />
                </div>
                <p className="text-xs mt-2 font-medium leading-snug">
                  The Office Immigration Minister says visa issue is being sorted
                </p>
              </div>
            ))}
          </div>

          {/* FEATURED POST */}
          <article className="border p-3">
            <div className="relative h-[300px] md:h-[380px]">
              <Image src="/featured.jpg" alt="" fill className="object-cover" />
            </div>

            <div className="mt-4">
              <span className="text-xs uppercase text-gray-500">
                Politics
              </span>

              <h2 className="text-xl md:text-2xl font-bold mt-2 leading-tight">
                ‘Election was rigged’ says opposition, police confirm three dead
              </h2>

              <p className="text-sm text-gray-600 mt-3">
                When we get off the plane the clench is going on and when we escape
                like the squirrels.
              </p>

              <button className="mt-4 border px-4 py-2 text-xs uppercase hover:bg-black hover:text-white transition">
                Read More
              </button>
            </div>
          </article>

          {/* BOTTOM GRID */}
          <div className="grid grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div key={i}>
                <div className="relative h-36">
                  <Image src="/bottom.jpg" alt="" fill className="object-cover" />
                </div>
                <p className="text-sm font-medium mt-2">
                  International community urges calm amid rising tensions
                </p>
              </div>
            ))}
          </div>

        </main>

        {/* RIGHT COLUMN */}
        <aside className="lg:col-span-3 space-y-6">

          <div className="border p-2">
            <div className="relative h-44">
              <Image src="/side1.jpg" alt="" fill className="object-cover" />
            </div>
            <h4 className="text-sm font-bold mt-3">
              Democratic Party politician calls Prabowo ‘cardboard general’
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              Even the well-informed Pentagon has no control about the blind text.
            </p>
          </div>

          <div className="border p-2">
            <div className="relative h-44">
              <Image src="/side2.jpg" alt="" fill className="object-cover" />
            </div>
            <h4 className="text-sm font-bold mt-3">
              Google tracks location data even when users turn service off
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              Even the well-informed Pentagon has no control about the blind text.
            </p>
          </div>

        </aside>

      </div>
    </section>
  );
}
