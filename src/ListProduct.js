import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";
import "./assets/css/ListProduct.css";

const ListProduct = () => {
  const [listproduct, setListProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from("product1")
          .select("id, title, price, image");

        if (error) throw error;
        setListProduct(data);
      } catch (err) {
        setError("Không thể tải sản phẩm");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ✅ THÊM VÀO GIỎ
  const addToCart = (product, e, go = false) => {
    e.stopPropagation();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const found = cart.find((item) => item.id === product.id);

    if (found) {
      found.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.title,
        price: Number(product.price),
        image: product.image,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    if (go) {
      navigate("/giohang");
    } else {
      alert("✅ Đã thêm vào giỏ hàng!");
    }
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="list-container">
      <h2>Danh sách sản phẩm</h2>

      <div className="product-grid">
        {listproduct.map((p) => (
          <div
            key={p.id}
            className="product-card"
            onClick={() => navigate(`/ProductDetail/${p.id}`)}
          >
            <img src={p.image} alt={p.title} className="product-img" />

            <h4 className="product-title">{p.title}</h4>
            <p className="product-price">
              {Number(p.price).toLocaleString("vi-VN")}đ
            </p>

            <div className="btn-group">
              <button
                className="btn-buy"
                onClick={(e) => addToCart(p, e, true)}
              >
                Mua ngay
              </button>

              <button className="btn-cart" onClick={(e) => addToCart(p, e)}>
                Thêm giỏ hàng
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListProduct;
