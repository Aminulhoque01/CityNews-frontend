import React from "react";

const recommendedItems = [
  "Grab tackles Jakarta's odd-even license plate policy with special algorithm",
  "Jokowi supporters try to prevent anti-Jokowi activist from entering Batam",
  "China To Build Indonesia's Longest Bridge In North Kalimantan",
  "Indonesia Among Top 10 Destinations For Chinese Tourists In 2017",
  "Indonesia To Offer Infrastructure Projects At IMF-World Bank Meeting",
];

const Recommended: React.FC = () => {
  return (
    <div className="w-full max-w-sm border border-gray-200 bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-2">
        <h2 className="text-sm font-semibold text-gray-800">
          Recommended
        </h2>
      </div>

      {/* List */}
      <ul className="divide-y divide-gray-200">
        {recommendedItems.map((item, index) => (
          <li
            key={index}
            className="px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer flex gap-2"
          >
            <span className="text-gray-500 select-none">›</span>
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Recommended;
