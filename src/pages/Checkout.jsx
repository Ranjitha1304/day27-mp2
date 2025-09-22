import { useState } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "../store/cartSlice";

function Checkout() {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();

  const validate = () => {
    let errs = {};
    if (!form.name) errs.name = "Name required";
    if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email required";
    if (!form.address) errs.address = "Address required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Order placed successfully!");
      // Clear the form
      setForm({ name: "", email: "", address: "" });
      setErrors({});
      // Clear the cart
      dispatch(clearCart());
    }
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit} className="checkout-form">
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        {errors.name && <span>{errors.name}</span>}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        {errors.email && <span>{errors.email}</span>}

        <textarea
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        {errors.address && <span>{errors.address}</span>}

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
