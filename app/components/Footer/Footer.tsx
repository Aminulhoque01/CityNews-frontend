import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">

      {/* TOP FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-10">

          {/* ABOUT */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-lg font-bold uppercase tracking-wide">
              The Downtown
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We bring you the best Premium WordPress Themes that perfect for
              news, magazine, personal blog. Visit our landing page to see all
              features & demos.
            </p>
            <Link
              href="#"
              className="inline-block text-sm font-semibold uppercase text-black hover:underline"
            >
              Learn More →
            </Link>
          </div>

          {/* RECENT NEWS */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wide">
              Recent News
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <p className="font-medium leading-snug hover:text-red-600 cursor-pointer">
                  Grab tackles Jakarta’s odd-even license plate policy
                </p>
                <span className="text-xs text-gray-500">July 6, 2018</span>
              </li>

              <li>
                <p className="font-medium leading-snug hover:text-red-600 cursor-pointer">
                  Jokowi supporters try to prevent anti-Jokowi activist
                </p>
                <span className="text-xs text-gray-500">July 5, 2018</span>
              </li>

              <li>
                <p className="font-medium leading-snug hover:text-red-600 cursor-pointer">
                  China To Build Indonesia’s Longest Bridge
                </p>
                <span className="text-xs text-gray-500">July 4, 2018</span>
              </li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wide">
              Categories
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {["Business", "Culture", "Lifestyle", "National", "News"].map(
                (item) => (
                  <li key={item} className="hover:text-red-600 cursor-pointer">
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* MORE CATEGORIES */}
          <div className="lg:col-span-1 space-y-10 pt-7">
            <ul className="space-y-2 text-sm text-gray-700">
              {["Opinion", "Politics", "Sports", "Travel", "World"].map(
                (item) => (
                  <li key={item} className="hover:text-red-600 cursor-pointer">
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wide">
              Sign Up For Our Newsletter
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Subscribe to our mailing list to receive daily updates directly
              to your inbox!
            </p>

            <input
              type="email"
              placeholder="Your email address"
              className="w-full border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-black"
            />

            <button className="w-full bg-black text-white py-2 text-sm font-semibold uppercase hover:bg-gray-800 transition">
              Sign Up
            </button>
          </div>

        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-gray-600 leading-relaxed text-center md:text-left">
            © 2018 JNews - City News Magazine WordPress theme. All rights belong to
            their respective owners.
            <br />
            JNews is a top selling WordPress News, Blog & Magazine Theme.
          </p>

          <div className="flex gap-4 text-sm font-semibold">
            {["Facebook", "X", "YouTube", "RSS"].map((item) => (
              <span
                key={item}
                className="cursor-pointer hover:text-red-600"
              >
                {item}
              </span>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}
