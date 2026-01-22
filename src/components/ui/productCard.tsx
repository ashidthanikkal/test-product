import { Product } from "@/utils/types/product.type";
import Image from "next/image";
import StarIcon from '@mui/icons-material/Star';

export default function ProductCard({ product }: { product: Product }) {
  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="rounded-xl  bg-white shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col cursor-pointer">
      {/* Image */}
      <div className="relative w-full h-52 bg-gray-100">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-contain p-4"
          priority   
        />

        {/* Discount badge */}
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          {product.discountPercentage}% OFF
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Brand + Category */}
        <p className="text-xs text-gray-500 uppercase">
          {product.brand} • {product.category}
        </p>

        {/* Title */}
        <h3 className="font-semibold text-sm line-clamp-1 mt-1 ">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-300"><StarIcon fontSize="small"/></span>
          <span className="text-sm font-medium">{product.rating}</span>
        </div>

        {/* Price */}
        <div className="mt-1">
          <span className="text-lg font-bold">₹{discountedPrice}</span>
          <span className="text-sm line-through text-gray-400 ml-2">
            ₹{product.price}
          </span>
        </div>

        {/* Stock */}
        <p
          className={`text-xs mt-1 ${
            product.stock < 10 ? "text-red-500" : "text-green-500"
          }`}
        >
          {product.stock < 10 ? `Only ${product.stock} left!` : `In stock`}
        </p>
      </div>
    </div>
  );
}
