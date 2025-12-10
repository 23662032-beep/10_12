import "./assets/css/giohang.css";
import { useEffect, useState } from "react";

const GioHang = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const updateCart = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const tang = (id) => {
    const newCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(newCart);
  };

  const giam = (id) => {
    const newCart = cartItems.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    updateCart(newCart);
  };

  const xoa = (id) => {
    const newCart = cartItems.filter((item) => item.id !== id);
    updateCart(newCart);
  };

  const tongTien = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="giohang-container">
      <h2>🛒 GIỎ HÀNG CỦA BẠN</h2>

      {cartItems.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <>
          <table className="giohang-table">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th>Xóa</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td data-label="Ảnh">
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "contain",
                      }}
                    />
                  </td>

                  <td data-label="Sản phẩm">{item.name}</td>

                  <td data-label="Giá">
                    {item.price.toLocaleString("vi-VN")}đ
                  </td>

                  <td data-label="Số lượng">
                    <button onClick={() => giam(item.id)}>-</button>
                    <span className="sl">{item.quantity}</span>
                    <button onClick={() => tang(item.id)}>+</button>
                  </td>

                  <td data-label="Thành tiền">
                    {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                  </td>

                  <td data-label="Xóa">
                    <button className="xoa" onClick={() => xoa(item.id)}>
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="tongtien">
            TỔNG TIỀN: {tongTien.toLocaleString("vi-VN")}đ
          </h3>
        </>
      )}
    </div>
  );
};

export default GioHang;
