import FeaturedPost from "../FeaturedPost/FeaturedPost";
import LatestList from "../LatestList/LatestList";
import SidePosts from "../SidePosts/SidePosts";


export default function NewsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT */}
        <div className="lg:col-span-3">
          <LatestList />
        </div>

        {/* CENTER */}
        <div className="lg:col-span-6">
          <FeaturedPost />
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-3">
          <SidePosts />
        </div>

      </div>
    </section>
  );
}
