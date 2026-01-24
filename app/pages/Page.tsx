import NewsCard from "../components/NewsCard/NewsCard";
 
import image1 from "../asstes/image1.jpg";
import image2 from "../asstes/image2.jpg";
import image3 from "../asstes/image3.jpg";
import image4 from "../asstes/image4.jpg"
 

 



import Image from "next/image";
import Link from "next/link";

export default function NewsCardPage() {
  const cards = [
    {
      image: image1,
      category: "Business",
      title: "China To Build Indonesia’s Longest Bridge In North Kalimantan",
    },
    {
      image: image2,
      category: "Travel",
      title: "Indonesia Among Top 10 Destinations For Chinese Tourists In 2017",
    },
    {
      image: image3,
      category: "Travel",
      title:
        "Presidential Train Now Available For Jakartans Traveling To Bandung",
    },
    {
      image: image4,
      category: "Travel",
      title:
        "Tourists from Singapore are frequent users of Airbnb in South Korea",
      date: "August 8, 2018",
    },
  ];

  return (
   <div className="bg-gray-200">
     <main className="mx-auto max-w-7xl px-4 py-8">
      {/* Cards */}
      <Link href="/">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative h-[420px] w-full overflow-hidden rounded-lg group"
          >
            {/* Image */}
            <Image
              src={card.image}
              alt={card.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="mb-2 inline-block rounded bg-purple-600 px-3 py-1 text-xs font-semibold uppercase">
                {card.category}
              </span>

              <h3 className="mt-1 text-lg font-bold leading-snug">
                {card.title}
              </h3>

              {card.date && (
                <p className="mt-2 text-xs text-gray-300">{card.date}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      </Link>

       
    </main>
   </div>
  );
}
