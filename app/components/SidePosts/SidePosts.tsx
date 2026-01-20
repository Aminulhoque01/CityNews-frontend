import Image from "next/image";

export default function SidePosts() {
  return (
    <aside className="space-y-6">
      
      <div>
        <div className="relative h-44 w-full">
          <Image
            src="/side1.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <h4 className="text-sm font-bold mt-3">
          Democratic Party politician calls Prabowo ‘cardboard general’
        </h4>
      </div>

      <div>
        <div className="relative h-44 w-full">
          <Image
            src="/side2.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <h4 className="text-sm font-bold mt-3">
          Google tracks location data even when users turn service off
        </h4>
      </div>

    </aside>
  );
}
