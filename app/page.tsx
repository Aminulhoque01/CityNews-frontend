import Image from "next/image";
import NewsSection from "./components/NewsSection/NewsSection";
import NewsCardPage from "./pages/Page";

export default function Home() {
  return (
   <div>
      <NewsCardPage/>
      <NewsSection />
   </div>
  );
}
