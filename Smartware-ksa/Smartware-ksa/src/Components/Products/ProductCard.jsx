import "./Products.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="card-left">
        <div className="badge">
          PROJECT {product.id}
        </div>

        <h2>{product.title}</h2>

        <h3>
          Industry: {product.industry}
        </h3>

        <p>{product.description}</p>

        <button>
          Explore {product.title}
        </button>
      </div>

      <div className="card-right">
        <img
          src={product.image}
          alt={product.title}
        />
      </div>
      
    </div>
  );
};

export default ProductCard;