// Reusable ProductCard component using props destructuring

function ProductCard({ name, price, category, image }) {
  return (
    <div className="product-card">

      <img src={image} alt={name} className="product-image" />

      <div className="product-details">

        <span className="product-category">
          {category}
        </span>

        <h3>{name}</h3>

        <p className="product-price">${price}</p>

        <button onClick={() => alert(`${name} added to cart!`)}>
          Add to Cart
        </button>

      </div>

    </div>
  );
}

// Parent component
function ProductTask() {
  return (
    <div className="products-container">

      <h3>Our Products</h3>
      <p>One ProductCard component, four different products passed through props.</p>

      <div className="card-container">

        <ProductCard
          name="MacBook Air"
          price={1299}
          category="Electronics"
          image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"
        />

        <ProductCard
          name="Wireless Headphones"
          price={179}
          category="Electronics"
          image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
        />

        <ProductCard
          name="Smart Watch"
          price={299}
          category="Wearables"
          image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        />

        <ProductCard
          name="Coffee Mug Set"
          price={89}
          category="Home"
          image="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
        />

      </div>

    </div>
  );
}

export default ProductTask;