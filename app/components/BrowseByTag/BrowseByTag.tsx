import React from "react";

const tags: string[] = [
  "2018 League",
  "Balinese Culture",
  "Bali United",
  "Budget Travel",
  "Chopper Bike",
  "Istana Negara",
  "Market Stories",
  "National Exam",
  "Visit Bali",
];

const BrowseByTag: React.FC = () => {
  return (
    <div className="w-full max-w-md bg-white border border-gray-200 p-6">
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-900 mb-2">
        Browse by Tag
      </h2>

      {/* Underline */}
      <div className="w-10 h-[2px] bg-black mb-4" />

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            className="px-3 py-1 text-sm text-gray-600 bg-gray-100 
                       hover:bg-gray-200 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BrowseByTag;
