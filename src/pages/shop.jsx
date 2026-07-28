import "./../styles/shop.css";

export default function Shop() {
  return (
    <section className="shop">

      <h2>Shop</h2>

      <div className="shop-container">

        <div className="product-card">
          <img src="/icon/logo.png" alt="Filter Tech Trading" />
          <h3>Yellow Housing</h3>
        </div>

        <div className="product-card">
          <img src="/icon/logo.png" alt="Filter Tech Trading" />
          <h3>Slim 5 Gallon</h3>
        </div>

        <div className="product-card">
          <img src="/icon/logo.png" alt="Filter Tech Trading" />
          <h3>Rapid Filter</h3>
        </div>

      </div>

      <button className="shop-btn">
        View More
      </button>

    </section>
  );
}