/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import right2 from "../../asstes/right/right2.jpg"
type NewsItem = {
  id: number;
  title: string;
  shares: string;
  image?: any;
};

const news: NewsItem[] = [
  {
    id: 1,
    title: "Election was rigged says opposition, police confirm three dead",
    shares: "1,563 SHARES",
    image: right2,
  },
  {
    id: 2,
    title:
      "The Sacred Balinese 'Fire Horse' Dance: Shanghy Jaran Dance",
    shares: "1,100 SHARES",
  },
  {
    id: 3,
    title:
      "Grab tackles Jakarta’s odd-even license plate policy with special algorithm",
    shares: "954 SHARES",
  },
  {
    id: 4,
    title:
      "A Digital Media Startup Growing Up With Millennial Women",
    shares: "911 SHARES",
  },
  {
    id: 5,
    title:
      "Presidential Train Now Available For Jakartans Traveling To Bandung",
    shares: "877 SHARES",
  },
];

export default function PopularNews() {
  return (
    <div className="w-full max-w-sm bg-white  p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-sm font-bold uppercase">Popular News</h2>
        <div className="mt-1 h-[2px] w-8 bg-black" />
      </div>

      {/* Featured */}
      <div className="mb-4">
        <div className="relative h-48 w-full">
          <Image
            src={news[0].image!}
            alt={news[0].title}
            fill
            className="object-cover"
          />
        </div>

        <h3 className="mt-3 text-sm font-bold leading-snug">
          {news[0].title}
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          {news[0].shares}
        </p>
      </div>

      <hr className="my-4" />

      {/* List */}
      <ul className="space-y-4">
        {news.slice(1).map((item) => (
          <li key={item.id} className="flex gap-3">
            {/* Number */}
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-500">
              {item.id < 10 ? `0${item.id}` : item.id}
            </span>

            {/* Content */}
            <div>
              <p className="text-sm leading-snug font-medium">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {item.shares}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
