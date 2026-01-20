import Image from "next/image";

export default function FeaturedPost() {
  return (
    <article>
      <div className="relative w-full h-[280px] md:h-[380px]">
        <Image
          src="/featured.jpg"
          alt="Featured"
          fill
          className="object-cover"
        />
      </div>

      <div className="mt-4">
        <span className="text-xs font-semibold uppercase text-gray-500">
          Politics
        </span>

        <h2 className="text-xl md:text-2xl font-bold leading-snug mt-2">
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
  );
}
