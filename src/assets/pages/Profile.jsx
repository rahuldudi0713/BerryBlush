import React, { useState } from "react";
import { User, Package, Heart, Settings, LogOut, ChevronRight, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

const Profile = () => {
  const { cart, wishlist, cartTotal } = useCart();
  const [activeTab, setActiveTab] = useState("overview");

  const mockOrders = [
    { id: "BB2026001", date: "Jun 01, 2026", status: "Delivered", amount: 499, items: ["Glass Bangles Set", "Scrunchie Set"] },
    { id: "BB2026002", date: "May 28, 2026", status: "Shipped", amount: 799, items: ["Mini Sling Bag"] },
    { id: "BB2026003", date: "May 20, 2026", status: "Processing", amount: 249, items: ["Pearl Drop Earrings", "Floral Hair Band"] },
  ];

  const statusColor = (s) => s === "Delivered" ? "bg-green-100 text-green-700" : s === "Shipped" ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700";

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-primary-dark to-purple-600 rounded-3xl p-8 mb-8 text-white flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl">👩</div>
          <div>
            <h1 className="text-2xl font-bold">Hello, Priya! 👋</h1>
            <p className="text-beige/80 text-sm">priya@example.com</p>
          </div>
          <div className="ml-auto flex gap-6 text-center">
            <div>
              <p className="text-2xl font-bold">{mockOrders.length}</p>
              <p className="text-beige/70 text-xs">Orders</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{wishlist.length}</p>
              <p className="text-beige/70 text-xs">Wishlist</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{cart.length}</p>
              <p className="text-beige/70 text-xs">In Cart</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 h-fit">
            {[
              { id: "overview", icon: User, label: "Overview" },
              { id: "orders", icon: Package, label: "My Orders" },
              { id: "wishlist", icon: Heart, label: "Wishlist" },
              { id: "settings", icon: Settings, label: "Settings" },
            ].map(({ id, icon: Icon, label }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors mb-1 ${activeTab === id ? "bg-primary-light text-primary-dark" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <Icon size={18} /> {label} <ChevronRight size={14} className="ml-auto opacity-50" />
              </button>
            ))}
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors mt-2">
              <LogOut size={18} /> Sign Out
            </button>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === "overview" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/cart" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
                    <ShoppingBag size={28} className="text-primary-dark mb-2" />
                    <p className="font-bold text-gray-900 text-lg">{cart.length} Items</p>
                    <p className="text-gray-500 text-sm">In your cart · ₹{cartTotal}</p>
                  </Link>
                  <Link to="/wishlist" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
                    <Heart size={28} className="text-red-400 mb-2" />
                    <p className="font-bold text-gray-900 text-lg">{wishlist.length} Items</p>
                    <p className="text-gray-500 text-sm">Saved to wishlist</p>
                  </Link>
                </div>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <h3 className="font-bold text-gray-900 mb-3">Recent Orders</h3>
                  {mockOrders.slice(0, 2).map(order => (
                    <div key={order.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                      <div>
                        <p className="font-semibold text-sm text-gray-800">{order.id}</p>
                        <p className="text-xs text-gray-500">{order.date}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColor(order.status)}`}>{order.status}</span>
                      <p className="font-bold text-gray-900">₹{order.amount}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">My Orders</h3>
                <div className="space-y-4">
                  {mockOrders.map(order => (
                    <div key={order.id} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-gray-900">Order #{order.id}</p>
                          <p className="text-xs text-gray-500">{order.date}</p>
                        </div>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor(order.status)}`}>{order.status}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{order.items.join(", ")}</p>
                      <div className="flex justify-between items-center">
                        <p className="font-bold text-gray-900">₹{order.amount}</p>
                        <button className="text-xs text-primary-dark font-semibold hover:underline">Track Order</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "wishlist" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-4">My Wishlist</h3>
                {wishlist.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <Heart size={48} className="mx-auto mb-3 opacity-30" />
                    <p>Nothing saved yet</p>
                    <Link to="/shop"><button className="mt-4 bg-primary-dark text-white px-6 py-2 rounded-full text-sm font-semibold">Browse Shop</button></Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {wishlist.map(item => (
                      <Link key={item.id} to={`/product/${item.id}`} className="rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
                        <img src={item.image} alt={item.name} className="w-full aspect-square object-cover" />
                        <div className="p-2">
                          <p className="text-xs font-semibold text-gray-800 truncate">{item.name}</p>
                          <p className="text-xs text-primary-dark font-bold">₹{item.price}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "settings" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-6">Account Settings</h3>
                <div className="space-y-4">
                  {["Full Name", "Email", "Phone", "Address"].map(field => (
                    <div key={field}>
                      <label className="text-sm font-semibold text-gray-600 block mb-1">{field}</label>
                      <input className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary-dark text-sm" placeholder={`Enter ${field.toLowerCase()}`} />
                    </div>
                  ))}
                  <button className="bg-primary-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-colors mt-2">
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
