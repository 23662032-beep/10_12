import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data, error } = await supabase
          .from("product1")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setProduct(data);
      } catch (err) {
        console.error("Lỗi khi lấy dữ liệu sản phẩm:", err.message);
      }
    };

    fetchProduct();
  }, [id]);

  // ✅ HÀM THÊM GIỎ HÀNG
  const addToCart = () => {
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

    alert("✅ Đã thêm sản phẩm vào giỏ hàng!");
  };

  if (!product) {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <p>Đang tải thông tin sản phẩm...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          padding: "8px 14px",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Quay lại danh sách
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "30px" }}>
        {/* Hình */}
        <div
          style={{
            flex: "1 1 300px",
            maxWidth: "400px",
            backgroundColor: "#f9f9f9",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ width: "100%", objectFit: "contain" }}
          />
        </div>

        {/* Nội dung */}
        <div style={{ flex: "1 1 300px" }}>
          <h2>{product.title}</h2>
          <p
            style={{ fontSize: "1.4rem", color: "#e63946", fontWeight: "bold" }}
          >
            {Number(product.price).toLocaleString("vi-VN")} đ
          </p>

          <p style={{ marginTop: "10px", color: "#777" }}>
            ⭐ {product.rating_rate} ({product.rating_count} đánh giá)
          </p>

          <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
            {product.description || "Chưa có mô tả sản phẩm"}
          </p>

          {/* ✅ NÚT THÊM GIỎ */}
          <button
            onClick={addToCart}
            style={{
              marginTop: "20px",
              background: "linear-gradient(135deg, #ff9800, #ff5722)",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            🛒 Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
