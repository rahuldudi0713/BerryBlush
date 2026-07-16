// components/CategoryCard.jsx
import { Link } from "react-router-dom";
import { useState } from "react";
const CategoryCard = ({ image, name, hoverImage, path }) => {

    const [imgSrc, setImgSrc] = useState(image);
    return (
        <div
        className="flex flex-col items-center cursor-pointer min-w-37.5"
        onMouseEnter={() => setImgSrc(hoverImage)}
        onMouseLeave={() => setImgSrc(image)}
        >
        <Link to={path}>
        
       {/* Circle Image */}
      <div className="w-40 h-40 rounded-full bg-gray-200 flex items-center border-2 border-primary-dark shadow-black justify-center overflow-hidden shadow-lg hover:shadow-[0_15px_35px_rgba(0,0,0,0.25)] transition duration-300 group-hover:scale-105">

        <img
          src={imgSrc}
          alt={name}
          className="w-full h-full object-cover transition duration-300"
        />

      </div>

      {/* Category Name */}
      <p className="font-fancy text-3xl mt-3 text-text-dark  font-semibold text-center">
        {name}
      </p>
      </Link>

    </div>
    );
};

export default CategoryCard;