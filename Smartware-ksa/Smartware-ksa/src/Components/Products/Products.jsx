import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "./ProductCard";
import "./Products.css";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "01",
    title: "Diyafa",
    industry: "Hospitality & Technology",
    description:
      "A hospitality management platform designed to simplify operations and elevate guest experiences.",
    image: "/products/1.png",
  },
  {
    id: "02",
    title: "Foodsie",
    industry: "Food & Lifestyle",
    description:
      "A smart food discovery platform that brings recipes, meal planning and nutrition together.",
    image: "/products/2.png",
  },
  {
    id: "03",
    title: "Erabooking",
    industry: "Hospitality & Hotel Management",
    description:
      "A centralized booking and property management platform.",
    image: "/products/3.png",
  },
];

const Products = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;

    cards.forEach((card, index) => {
      if (index === 0) return;

      gsap.fromTo(
        card,
        {
          y: 250,
          scale: 1,
        },
        {
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "top center",
            scrub: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section className="products">
      <div className="products-heading">
        <span>PRODUCTS</span>
        <h2>Our Products</h2>
      </div>

      

      <div className="cards-wrapper">
        {products.map((product, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="card-container"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;