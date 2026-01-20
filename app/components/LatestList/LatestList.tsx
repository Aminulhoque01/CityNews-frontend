import Image from "next/image";

const latestNews = [
  "Unconventional Workouts That Torch Fat",
  "Millions of Indigenous People May Lose Voting Rights",
  "Criminal Duo Putri, It's Back Again",
  "President Jokowi 'Asked' Modi Refuses to Sign",
  "Garuda operator targets plans for Jakarta"
];

export default function LatestList() {
  return (
    <aside>
      <h3 className="text-sm font-bold uppercase border-b pb-2 mb-4">
        The Latest
      </h3>

      <ul className="space-y-4">
        {latestNews.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm">
            <div className="relative w-16 h-14 shrink-0">
              <Image
                src="/thumb.jpg"
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <p className="hover:text-red-600 cursor-pointer">
              {item}
            </p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
