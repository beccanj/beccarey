import { useCart } from "../context/CartContext";
import { useState } from "react";
import LoginPopup from "../components/LoginPopup";
import { initiatePayment } from "../services/paymentService";
import AuthPopup from "../components/AuthPopup";

const Checkout = () => {
  const { cart } = useCart();
  const [showLogin, setShowLogin] = useState(false);
  const token = localStorage.getItem("token");

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    if (!token) {
      setShowLogin(true);
      return;
    }

    await initiatePayment(total);
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      {cart.map((item, index) => (
        <div key={index} className="flex justify-between">
          <p>{item.name}</p>
          <p>KES {item.price}</p>
        </div>
      ))}

      <hr className="my-4" />
      <p className="font-bold">Total: KES {total}</p>

      <button
        onClick={handleCheckout}
        className="mt-4 bg-green-600 px-4 py-2 text-white rounded"
      >
        Pay with Mpesa
      </button>

      {showLogin && <AuthPopup onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default Checkout;
