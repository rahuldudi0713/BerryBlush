import CategoryCard from "./CategoryCard";
import categories from "../../../data/categories";

const CategorySection = () => {
  return (
    <div className="w-full py-10">
      <div className="flex overflow-x-auto  px-20 scrollbar-hide gap-20">

        {categories.map((item) => (
          <CategoryCard
            key={item.id}
            image={item.image}
            hoverImage={item.hoverImage}
            name={item.name}
            path={item.path}
          />
        ))}

      </div>
    </div>
  );
};

export default CategorySection;