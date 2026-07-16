import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Lock, CheckCircle } from "lucide-react";
import { useCart } from "../../context/CartContext";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "", state: "", payMethod: "cod" });
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const shipping = cartTotal >= 299 ? 0 : 50;
  const total = cartTotal + shipping;

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: cart, total }),
      });
    } catch (e) { /* backend optional */ }
    setTimeout(() => {
      clearCart();
      setPlaced(true);
      setPlacing(false);
    }, 1500);
  };

  if (placed) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background px-4">
      <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
        <CheckCircle size={52} className="text-green-500" />
      </div>
      <h2 className="text-3xl font-bold text-gray-800">Order Placed! 🎉</h2>
      <p className="text-gray-500 text-center max-w-sm">Thank you for shopping with Berry Blush! Your order is confirmed and will be delivered soon.</p>
      <div className="flex gap-4">
        <Link to="/"><button className="bg-primary-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-colors">Back to Home</button></Link>
        <Link to="/profile"><button className="border border-primary-dark text-primary-dark px-8 py-3 rounded-full font-semibold hover:bg-primary-light transition-colors">View Orders</button></Link>
      </div>
    </div>
  );

  if (cart.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <p className="text-2xl font-bold text-gray-700">Your cart is empty</p>
      <Link to="/shop"><button className="bg-primary-dark text-white px-8 py-3 rounded-full font-semibold">Shop Now</button></Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-fancy text-primary-dark mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-8 text-sm font-semibold">
          {["Shipping", "Payment", "Review"].map((s, i) => (
            <React.Fragment key={s}>
              <button onClick={() => i + 1 < step && setStep(i + 1)}
                className={`flex items-center gap-2 ${step === i + 1 ? "text-primary-dark" : step > i + 1 ? "text-green-500" : "text-gray-400"}`}
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === i + 1 ? "bg-primary-dark text-white" : step > i + 1 ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"}`}>{i + 1}</span>
                {s}
              </button>
              {i < 2 && <ChevronRight size={14} className="text-gray-300" />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-5">Shipping Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[["name","Full Name","Priya Sharma"],["email","Email","priya@example.com"],["phone","Phone","+91 9876543210"],["address","Address","B-204, Lotus Apartments"],["city","City","Noida"],["pincode","Pincode","201301"],["state","State","Uttar Pradesh"]].map(([name, label, ph]) => (
                    <div key={name} className={name === "address" ? "sm:col-span-2" : ""}>
                      <label className="text-sm font-semibold text-gray-600 block mb-1">{label}</label>
                      <input name={name} value={form[name]} onChange={handleChange} placeholder={ph}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary-dark text-sm" />
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep(2)} className="mt-6 bg-primary-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-colors">
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-5">Payment Method</h3>
                <div className="space-y-3">
                  {[["cod","💵 Cash on Delivery"],["upi","📱 UPI / QR Code"],["card","💳 Credit / Debit Card"]].map(([val, label]) => (
                    <label key={val} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${form.payMethod === val ? "border-primary-dark bg-primary-light" : "border-gray-200 hover:border-gray-300"}`}>
                      <input type="radio" name="payMethod" value={val} checked={form.payMethod === val} onChange={handleChange} className="accent-purple-600" />
                      <span className="font-semibold text-gray-700">{label}</span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="px-6 py-3 rounded-full border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50">Back</button>
                  <button onClick={() => setStep(3)} className="bg-primary-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-colors">Review Order</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">Review & Confirm</h3>
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <p className="font-semibold text-gray-700 text-sm mb-1">Delivering to:</p>
                  <p className="text-gray-800">{form.name} · {form.phone}</p>
                  <p className="text-gray-600 text-sm">{form.address}, {form.city} – {form.pincode}, {form.state}</p>
                </div>
                <div className="space-y-3 mb-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-gray-800">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                      </div>
                      <p className="font-bold text-gray-900">₹{item.price * item.qty}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(2)} className="px-6 py-3 rounded-full border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50">Back</button>
                  <button onClick={handlePlaceOrder} disabled={placing}
                    className="flex-1 bg-primary-dark text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-purple-800 transition-colors disabled:opacity-70"
                  >
                    <Lock size={16} /> {placing ? "Placing Order..." : `Place Order · ₹${total}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 h-fit sticky top-24">
            <h3 className="font-bold text-gray-900 mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              {cart.map(i => (
                <div key={i.id} className="flex justify-between text-gray-600">
                  <span className="truncate mr-2">{i.name} ×{i.qty}</span>
                  <span className="shrink-0">₹{i.price * i.qty}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span className={shipping === 0 ? "text-green-600" : ""}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span></div>
              <div className="flex justify-between font-bold text-gray-900 text-base"><span>Total</span><span>₹{total}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
