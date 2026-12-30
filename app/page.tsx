import { Categories } from "./components/Categories";
import { Deals } from "./components/Deals";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Promos } from "./components/Promos";
import { Testimonials } from "./components/Testimonials";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <Categories />
        <Deals />
        <Promos />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
