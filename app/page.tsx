import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import DropGallery from "@/components/home/DropGallery";
import Feature3D from "@/components/home/Feature3D";
import Marquee from "@/components/home/Marquee";
import Lookbook from "@/components/home/Lookbook";
import Categories from "@/components/home/Categories";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <DropGallery />
      <Feature3D />
      <Marquee />
      <Lookbook />
      <Categories />
    </>
  );
}
