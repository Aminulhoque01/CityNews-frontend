type Category = {
  name: string;
};

const categories: Category[] = [
  { name: "Business" },
  { name: "Culture" },
  { name: "Lifestyle" },
  { name: "National" },
  { name: "News" },
  { name: "Opinion" },
  { name: "Politics" },
  { name: "Sports" },
  { name: "Travel" },
  { name: "World" },
];

const Categories = () => {
  return (
    <aside className="w-full max-w-sm bg-white border border-gray-200 rounded-md">
      <h2 className="px-5 py-4 text-lg font-semibold text-gray-900 border-b">
        Categories
      </h2>

      <ul className="divide-y">
        {categories.map((category) => (
          <li
            key={category.name}
            className="px-5 py-3 text-sm font-medium uppercase text-gray-800 hover:text-red-600 cursor-pointer transition"
          >
            {category.name}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Categories;
