
import { useState } from "react";
import { ShoppingCart, Search, X, Plus, Minus, Trash2, Store } from "lucide-react";
import "./App.css";

const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 1499, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 2299, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 3, name: "Running Shoes", category: "Fashion", price: 1899, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 4, name: "Classic Backpack", category: "Fashion", price: 999, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { id: 5, name: "Coffee Maker", category: "Home", price: 2499, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500" },
  { id: 6, name: "Modern Lamp", category: "Home", price: 799, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
  { id: 7, name: "Sunglasses", category: "Fashion", price: 699, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
  { id: 8, name: "Digital Camera", category: "Electronics", price: 4999, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find((item) => item.id === product.id);

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const checkout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Thank you for shopping with ShopEase!");
    setCart([]);
    setShowCart(false);
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <Store size={28} />
          <span>ShopEase</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>

        <button className="cart-button" onClick={() => setShowCart(true)}>
          <ShoppingCart size={21} />
          Cart ({cartCount})
        </button>
      </header>

      <section className="hero" id="home">
        <div>
          <p className="tagline">WELCOME TO SHOPEASE</p>
          <h1>Find Your Perfect Products</h1>
          <p>
            Discover amazing products at affordable prices.
            Shop your favourites today!
          </p>
          <a href="#products" className="shop-button">Shop Now</a>
        </div>
      </section>

      <main className="container" id="products">
        <h2>Our Products</h2>
        <p className="subtitle">Explore our latest collection</p>

        <div className="filters">
          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home</option>
          </select>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="product-info">
                <span className="category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="price">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <button
                  className="add-button"
                  onClick={() => addToCart(product)}
                >
                  <Plus size={17} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">No products found.</p>
        )}
      </main>

      <section className="about" id="about">
        <h2>About ShopEase</h2>
        <p>
          ShopEase is your online shopping destination.
          We bring quality products and a simple shopping experience.
        </p>
      </section>

      <footer>
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Shopping Cart</h2>
              <button className="close-button" onClick={() => setShowCart(false)}>
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">Your cart is empty!</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-details">
                      <h4>{item.name}</h4>
                      <p>₹{item.price.toLocaleString("en-IN")}</p>

                      <div className="quantity">
                        <button onClick={() => updateQuantity(item.id, -1)}>
                          <Minus size={15} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>
                          <Plus size={15} />
                        </button>
                        <button
                          className="delete-button"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
                  <button className="checkout-button" onClick={checkout}>
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
