import React, { useContext } from "react";
import removeicon from "../assets/cart_cross_icon.png";
import "./CardItems.css";
import { ShopContext } from "../../Context/ShopContext";

const CardItems = () => {
  let { cartItems, removeCart, all_product , getTotalAmount} = useContext(ShopContext);
  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Prices</p>
        <p>Qty</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div>
              <div className="cartitems-format">
                <img src={e.image} className="carticon-product-icon" />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className="cartitems-quntity">{cartItems[e.id]}</button>
                <p>$ {e.new_price * cartItems[e.id]}</p>
                <img
                  src={removeicon}
                  onClick={() => removeCart(e.id)}
                  className=""
                />
              </div>
            </div>
          );
        }
        return null;
      })}
      <div className="cartitems-dowm">
        <div className="cartitems-total">
          <h1>cart totals</h1>
          <div>
            <div className="cartitems-total-items">
              <p>subtotal</p>
              <p>${getTotalAmount()}</p>
            </div>
            <hr />
            <div className="cartitems-total-items">
              <p>Shipping fee</p>
              <p>free</p>
            </div>
            <hr />
            <div className="cartitems-total-items">
              <h3>Total</h3>
              <p>${getTotalAmount()}</p>
            </div>
          </div>
          <button>Proceed To Checkout</button>
        </div>
        <div className="cartitems-promocode">
          <p>If you have a promo code, Enter it here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder="Promo code" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardItems;
