
import React from 'react';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
      navigate('/order');
    }
  };

  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f0eee4] mb-4 rounded-sm">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-white text-[#1a2214] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold shadow-sm">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-[#1a2214] text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold shadow-sm">
              Bestseller
            </span>
          )}
        </div>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
           <button 
             onClick={handleQuickAdd}
             className="bg-white text-olive px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-olive hover:text-white"
           >
             Quick Add
           </button>
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-serif font-bold text-olive group-hover:italic transition-all">{product.name}</h3>
          <p className="text-sm font-bold text-olive whitespace-nowrap">${product.price.toFixed(2)}</p>
        </div>
        <div className="flex items-center gap-2">
           <p className="text-[10px] text-olive/60 uppercase tracking-widest font-bold">{product.category}</p>
           <span className="w-1 h-1 bg-olive/20 rounded-full"></span>
           <p className="text-[11px] text-olive/50 line-clamp-1 italic">
            {product.ingredients.slice(0, 3).join(' • ')}...
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
