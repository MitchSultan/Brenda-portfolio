import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Work from "../components/sections/Work";
import Blog from "../components/sections/Blog";
import Subscribe from "../components/sections/Subscribe";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 md:gap-32">
       <Hero />
       <About />
       <Work />
       <Blog />
       <Subscribe />
    </div>
  );
}
