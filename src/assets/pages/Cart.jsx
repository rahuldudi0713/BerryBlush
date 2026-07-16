import React from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart } = useCart();

  if (cart.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background px-4">
      <ShoppingBag size={80} className="text-gray-200" />
      <h2 className="text-3xl font-bold text-gray-700">Your cart is empty</h2>
      <p className="text-gray-500 text-center">Looks like you haven't added anything yet. Let's fix that!</p>
      <Link to="/shop">
        <button className="bg-primary-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-colors shadow-lg flex items-center gap-2">
          Start Shopping <ArrowRight size={18} />
        </button>
      </Link>
    </div>
  );

  const shipping = cartTotal >= 299 ? 0 : 50;
  const total = cartTotal + shipping;

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-fancy text-primary-dark">Shopping Cart</h1>
          <button onClick={clearCart} className="text-sm text-gray-500 hover:text-red-500 transition-colors">Clear All</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center">
                <Link to={`/product/${item.id}`} className="shrink-0">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.id}`}>
                    <p className="font-semibold text-gray-800 truncate hover:text-primary-dark">{item.name}</p>
                  </Link>
                  <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                  <p className="font-bold text-gray-900 mt-1">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                    <Minus size={13} />
                  </button>
                  <span className="w-8 text-center font-semibold">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                    <Plus size={13} />
                  </button>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-gray-900">₹{item.price * item.qty}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 mt-1 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit sticky top-24">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.length} items)</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-600 font-semibold" : ""}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">Add ₹{299 - cartTotal} more for free shipping</p>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
            <Link to="/checkout">
              <button className="mt-6 w-full bg-primary-dark text-white py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-purple-800 transition-colors shadow-md">
                Proceed to Checkout <ArrowRight size={18} />
              </button>
            </Link>
            <Link to="/shop">
              <button className="mt-3 w-full text-gray-500 text-sm hover:text-primary-dark transition-colors py-2">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
