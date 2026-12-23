interface MobileCartActionsProps {
  handleBuyNow: () => Promise<void>;
  isOutOfStock: boolean;
  handleAddToCart: () => Promise<void>;
  addingToCart: boolean;
  isAdded: boolean;
}

export default function MobileCartActions({
  handleBuyNow,
  isOutOfStock,
  handleAddToCart,
  addingToCart,
  isAdded,
}: MobileCartActionsProps) {
  return (
    <div className="lg:hidden sticky -bottom-4 sm:-bottom-6 z-10 -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 px-4 sm:px-6 pt-3 pb-4 sm:pb-5 bg-[#f0f1f5]/95 backdrop-blur-sm border-t border-gray-200 shadow-[0_-8px_20px_rgba(15,23,42,0.06)]">
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={handleBuyNow}
          disabled={isOutOfStock}
          className={`block w-full text-center py-3 text-sm sm:text-base font-bold rounded-xl ${isOutOfStock ? "bg-gray-400 text-gray-600 cursor-not-allowed" : "bg-secondary text-white cursor-pointer"}`}
        >
          {isOutOfStock ? "Out of Stock" : "Buy Now"}
        </button>
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock || addingToCart || isAdded}
          className={`block w-full text-center py-3 text-sm sm:text-base font-bold rounded-xl transition-all ${isOutOfStock ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "bg-primary text-white cursor-pointer"}`}
        >
          {addingToCart
            ? "Adding..."
            : isAdded
              ? "Added Successfully!"
              : "Add To Cart"}
        </button>
      </div>
    </div>
  );
}
