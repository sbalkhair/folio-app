import Blogs from "@/components/blogs";
import Hero from "@/components/hero";
import NewsLetter from "@/components/newsLetters";
import Projects from "@/components/projects";
export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Blogs />
      <NewsLetter />
    </>
  );
}
