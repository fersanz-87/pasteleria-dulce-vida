import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Gallery from "@/components/Gallery";
import OrderProcess from "@/components/OrderProcess";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Gallery />
        <OrderProcess />
        <FAQ />
        <Testimonials />
        <Location />
        <OrderForm />
      </main>
      <Footer />
    </>
  );
}
