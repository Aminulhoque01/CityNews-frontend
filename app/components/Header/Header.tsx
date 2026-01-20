import Link from "next/link";

const navLinks = [
  "Home",
  "News",
  "Politics",
  "Business",
  "National",
  "Culture",
  "Opinion",
  "Lifestyle",
  "Sports",
];

export default function Header() {
  return (
    <header className="bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
      
      {/* TOP LOGO BAR */}
      <div className="max-w-[1240px] mx-auto px-4 py-4 border-b">
        <h1 className="text-center text-xl font-bold tracking-wide uppercase">
          The Downtown
        </h1>
      </div>

      {/* NAVBAR */}
      <nav className="max-w-[1240px] mx-auto px-4">
        <ul className="flex flex-wrap justify-center gap-6 py-3 text-sm font-medium uppercase">
          {navLinks.map((item) => (
            <li key={item}>
              <Link
                href="#"
                className="text-gray-700 hover:text-red-600 transition"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

    </header>
  );
}
