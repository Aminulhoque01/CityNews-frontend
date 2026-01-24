import Image from "next/image";


type NewsCardProps = {
  image: string;
  category: string;
  title: string;
  date?: string;
};

export default function NewsCard({
  image,
  category,
  title,
  date,
}: NewsCardProps) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-lg group">
      {/* Image */}
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-4 left-4 right-4 text-white">
        <span className="inline-block mb-2 rounded bg-purple-600 px-3 py-1 text-xs font-semibold uppercase">
          {category}
        </span>

        <h3 className="text-lg font-bold leading-snug">{title}</h3>

        {date && (
          <p className="mt-2 text-xs text-gray-300">{date}</p>
        )}
      </div>
    </div>
  );
}
