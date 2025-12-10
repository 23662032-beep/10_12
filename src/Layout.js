import "./assets/css/layout.css";
import logo from "./assets/images/logo2.png";
import { Outlet, Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Layout = () => {
  const [cartCount, setCartCount] = useState(0);

  // ✅ HÀM CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(total);
  };

  // ✅ LẤY SỐ LƯỢNG KHI LOAD WEB
  useEffect(() => {
    updateCartCount();

    // ✅ LẮNG NGHE KHI LOCALSTORAGE THAY ĐỔI
    const handleStorageChange = () => updateCartCount();
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // ✅ CẬP NHẬT MỖI 500ms (ĐẢM BẢO UPDATE NGAY SAU KHI THÊM)
  useEffect(() => {
    const interval = setInterval(updateCartCount, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <header>
        <div id="header" className="header">
          <div id="banner" className="banner">
            {/* LOGO */}
            <div id="logo-container">
              <img src={logo} alt="Logo" className="logo" />
            </div>

            {/* MENU */}

            <nav id="menutrai">
              <ul className="menutrai">
                <li>
                  <Link to="/" className="menutrai">
                    TRANG CHỦ
                  </Link>
                </li>
                <li>
                  <Link to="/trang2" className="menutrai">
                    SINH VIÊN
                  </Link>
                </li>
                <li>
                  <Link to="/ListProduct" className="menutrai">
                    SẢN PHẨM
                  </Link>
                </li>
                <li>
                  <Link to="/LoginPage" className="menutrai">
                    ĐĂNG NHẬP
                  </Link>
                </li>
                <li>
                  <Link to="/ListProducts_SP_Admin" className="menutrai">
                    QUẢN TRỊ
                  </Link>
                </li>
                <li>
                  <Link to="/chat" className="menutrai">
                    CHAT AI
                  </Link>
                </li>
              </ul>
            </nav>

            {/* SEARCH + CART */}
            <div id="search-cart">
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="search-input"
              />
              <button className="search-btn">Tìm</button>

              {/* ✅ GIỎ HÀNG */}
              <Link to="/giohang" className="cart-container">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  className="cart-icon"
                  viewBox="0 0 16 16"
                >
                  <path d="M0 1a1 1 0 0 1 1-1h1.5a.5.5 0 0 1 .485.379L3.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L1.01 1.607 0 1zM5 12a1 1 0 1 0 0 2zm7 0a1 1 0 1 0 0 2z" />
                </svg>

                {cartCount > 0 && (
                  <span className="cart-count">{cartCount}</span>
                )}
              </Link>
            </div>
          </div>
          <div id="menubar" className="menubar"></div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer></footer>
    </div>
  );
};

export default Layout;
