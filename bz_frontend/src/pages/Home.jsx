import Hero from "../components/Hero";
import Categories from "../components/Categories";
import NewArrivals from "../components/NewArrivals";
import TopSelling from "../components/TopSelling";
import TopBrands from "../components/TopBrands";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";


function Home(){
  return(
    <>
      <Hero />
      <Categories />
      <NewArrivals />
      <TopSelling />
      <TopBrands />
      <Testimonials />
      <Footer />
     

    </>
  )
}

export default Home;