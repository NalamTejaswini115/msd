import React, { useState } from "react";
import "./Menu.css";
import { useNavigate } from "react-router-dom";

const Menu = () => {
  const navigate = useNavigate();

  // ✅ Retrieve login state
  const [isLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");

  // ✅ Load cart
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ State for active category
  const [activeCategory, setActiveCategory] = useState("all");

  // ✅ Add to cart
  const addToCart = (item, price, img) => {
    if (!isLoggedIn) {
      alert("⚠️ Please log in to add items to the cart.");
      navigate("/login");
      return;
    }
    const updatedCart = [...cart, { name: item, price, image: img }];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`🍴 ${item} added to cart!`);
  };

  return (
    <div className="menu-page">
      <div className="container">
        <h2 className="section-title">FOOD ITEMS</h2>

        {/* ===== Navigation ===== */}
        <nav className="menu-navigation">
          <button onClick={() => setActiveCategory("biryanis")} className="nav-button">🍛 Biryanis</button>
          <button onClick={() => setActiveCategory("mandis")} className="nav-button">🍗 Mandis</button>
          <button onClick={() => setActiveCategory("cool-drinks")} className="nav-button">🥤 Cool Drinks</button>
          <button onClick={() => setActiveCategory("fast-foods")} className="nav-button">🍔 Fast Foods</button>
          <button onClick={() => setActiveCategory("cakes")} className="nav-button">🍰 Cakes</button>
          <button onClick={() => setActiveCategory("chocolates")} className="nav-button">🍫 Chocolates</button>
        </nav>

        {/* 🍛 Biryanis */}
        {(activeCategory === "all" || activeCategory === "biryanis") && (
          <>
            <h3 id="biryanis" className="category-label">🍛 Biryanis</h3>
            <div className="biryani-grid">
              {/* ✅ First Row */}
              <div className="biryani-row">
                <MenuItem
                  name="Prawns Biriyani"
                  price={419}
                  desc="Fragrant rice dish with succulent prawns."
                  img="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80"
                  addToCart={addToCart}
                />
                <MenuItem
                  name="Dum Biryani"
                  price={150}
                  desc="Aromatic slow-cooked biryani with saffron."
                  img="https://suhana.com/cdn/shop/articles/500-x-380-Biryani.png?v=1709544702"
                  addToCart={addToCart}
                />
                <MenuItem
                  name="Fry Piece"
                  price={200}
                  desc="Crispy fried chicken or meat dish."
                  img="https://i.ytimg.com/vi/iNwTdd2uk9s/maxresdefault.jpg"
                  addToCart={addToCart}
                />
              </div>

              {/* ✅ Second Row */}
              <div className="biryani-row">
                <MenuItem
                  name="Wings Biriyani"
                  price={230}
                  desc="Marinated chicken wings with rice."
                  img="https://us2guntur.com/images//10067img/ChikWingsBiryani_B_281020.jpg"
                  addToCart={addToCart}
                />
                <MenuItem
                  name="Mutton Biryani"
                  price={530}
                  desc="Tender mutton biryani with rich flavors."
                  img="https://delishglobe.com/wp-content/uploads/2024/10/Mutton-Biryani-735x538.png"
                  addToCart={addToCart}
                />
                <MenuItem
                  name="Hyderabadi Biryani"
                  price={280}
                  desc="Authentic Hyderabadi layered biryani."
                  img="https://www.licious.in/blog/wp-content/uploads/2020/12/Hyderabadi-chicken-Biryani.jpg"
                  addToCart={addToCart}
                />
              </div>
            </div>
          </>
        )}

        {/* 🍗 Mandis */}
        {(activeCategory === "all" || activeCategory === "mandis") && (
          <>
            <h3 id="mandis" className="category-label">🍗 Mandis</h3>
            <div className="menu-grid">
              <MenuItem
                name="Chicken Mandi"
                price={750}
                desc="Yemeni-style rice with grilled chicken."
                img="https://images.slurrp.com/prod/recipe_images/transcribe/dinner/Chicken-Mandi.webp"
                addToCart={addToCart}
              />
              <MenuItem
                name="Mutton Mandi"
                price={999}
                desc="Tender mutton with Arabic spices."
                img="https://img.freepik.com/free-psd/delicious-lamb-shank-rice-dish-savory-stew-aromatic-spices_84443-42616.jpg"
                addToCart={addToCart}
              />
            </div>
          </>
        )}

        {/* 🥤 Cool Drinks */}
        {(activeCategory === "all" || activeCategory === "cool-drinks") && (
          <>
            <h3 id="cool-drinks" className="category-label">🥤 Cool Drinks</h3>
            <div className="menu-grid">
              <MenuItem
                name="Coca Cola"
                price={40}
                desc="Classic carbonated cola beverage."
                img="https://citma.shorthandstories.com/6e7d13ef-02b7-42af-9d16-cce70df03f84/assets/G3zfKMJ2tq/shorthand-images5-2560x1440.jpg"
                addToCart={addToCart}
              />
              <MenuItem
                name="Thums Up"
                price={40}
                desc="Bold, fizzy cola with strong carbonation."
                img="https://images.cnbctv18.com/wp-content/uploads/2022/02/thums-up-1-1019x573.png"
                addToCart={addToCart}
              />
            </div>
          </>
        )}

        {/* 🍔 Fast Foods */}
        {(activeCategory === "all" || activeCategory === "fast-foods") && (
          <>
            <h3 id="fast-foods" className="category-label">🍔 Fast Foods</h3>
            <div className="menu-grid">
              <MenuItem
                name="Fried Rice"
                price={120}
                desc="Stir-fried rice with vegetables and egg."
                img="https://thechutneylife.com/wp-content/uploads/2021/03/Thaibasilfriedrice-reshoot-3-scaled.jpg"
                addToCart={addToCart}
              />
              <MenuItem
                name="Chicken Manchurian"
                price={240}
                desc="Crispy chicken in tangy sauce."
                img="https://orders.popskitchen.in/storage/2024/09/image-148.png"
                addToCart={addToCart}
              />
            </div>
          </>
        )}

        {/* 🍰 Cakes */}
        {(activeCategory === "all" || activeCategory === "cakes") && (
          <>
            <h3 id="cakes" className="category-label">🍰 Cakes</h3>
            <div className="menu-grid">
              <MenuItem
                name="Chocolate Truffle Cake"
                price={550}
                desc="Rich, moist chocolate cake layered with ganache."
                img="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80"
                addToCart={addToCart}
              />
              <MenuItem
                name="Red Velvet Cake"
                price={480}
                desc="Velvety red cake with cream cheese frosting."
                img="https://www.fnp.com/images/pr/x/v20210702175010/red-velvet-fresh-cream-cake-1kg_1.jpg"
                addToCart={addToCart}
              />
            </div>
          </>
        )}

        {/* 🍫 Chocolates */}
        {(activeCategory === "all" || activeCategory === "chocolates") && (
          <>
            <h3 id="chocolates" className="category-label">🍫 Chocolates</h3>
            <div className="menu-grid">
              <MenuItem
                name="Dairy Milk Silk"
                price={120}
                desc="Smooth and creamy milk chocolate delight."
                img="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                addToCart={addToCart}
              />
              <MenuItem
                name="Ferrero Rocher"
                price={350}
                desc="Crispy wafer filled with hazelnut and chocolate."
                img="https://images.unsplash.com/photo-1549007994-cb92caebd54b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                addToCart={addToCart}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ✅ Reusable Menu Item Component
const MenuItem = ({ name, price, desc, img, addToCart }) => (
  <div className="menu-item">
    <img src={img} alt={name} />
    <h4>{name}</h4>
    <p>{desc}</p>
    <div className="price">₹{price}</div>
    <button className="add-to-cart" onClick={() => addToCart(name, price, img)}>
      Add to Cart
    </button>
  </div>
);

export default Menu;