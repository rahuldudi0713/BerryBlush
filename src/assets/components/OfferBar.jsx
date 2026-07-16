const OfferBar = () => {
  return (
    <div className="bg-black text-white overflow-hidden whitespace-nowrap">

      <div className="flex animate-marquee gap-30 py-2 px-5 font-semibold text-sm w-max">

        {/* First Set */}
        <span>🔥 Flat 20% OFF on all accessories</span>
        <span>🎁 Buy 2 Get 1 Free on Earings</span>
        <span>🚚 Free Shipping on Orders Above ₹299</span>
        <span>💎 New Trendy Collection Just Launched</span>
        <span>🛍 Extra 10% OFF for First Order</span>

        {/* Duplicate Set */}
        <span>🔥 Flat 20% OFF on all accessories</span>
        <span>🎁 Buy 2 Get 1 Free on Earings</span>
        <span>🚚 Free Shipping on Orders Above ₹299</span>
        <span>💎 New Trendy Collection Just Launched</span>
        <span>🛍 Extra 10% OFF for First Order</span>

      </div>

    </div>
  );
};

export default OfferBar;