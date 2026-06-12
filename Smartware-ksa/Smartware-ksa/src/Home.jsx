import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import LatestWork from "./Components/LatestWork/LatestWork";
import Mockups from "./Components/Mockups/Mockups";
import Products from "./Components/Products/Products";
import ShowCase from "./Components/ShowCase/ShowCase";
import Footer from "./Components/Footer/Footer";
const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <LatestWork />
      <Mockups />
      <Products />
      <ShowCase />
      <Footer />
    </>
  );
};

export default Home;