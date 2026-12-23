interface CartModalActionsProps {
  handleBuyNow: () => Promise<void>;
  isOutOfStock: boolean;
  handleAddToCart: () => Promise<void>;
  addingToCart: boolean;
  isAdded: boolean;
  handleViewProduct: () => void;
}

export default function CartModalActions({
  handleBuyNow,
  isOutOfStock,
  handleAddToCart,
  addingToCart,
  isAdded,
  handleViewProduct,
}: CartModalActionsProps) {
  return (
    <div className="w-full space-y-3 hidden lg:block">
      <button
        onClick={handleBuyNow}
        disabled={isOutOfStock}
        className={`block w-full text-center py-3 font-bold rounded-xl ${isOutOfStock ? "bg-gray-400 text-gray-600 cursor-not-allowed" : "bg-secondary text-white cursor-pointer"}`}
      >
        {isOutOfStock ? "Out of Stock" : "Buy Now"}
      </button>
      <button
        onClick={handleAddToCart}
        disabled={isOutOfStock || addingToCart || isAdded}
        className={`block w-full text-center py-3 font-bold rounded-xl transition-all ${isOutOfStock ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "bg-primary text-white cursor-pointer"}`}
      >
        {addingToCart
          ? "Adding..."
          : isAdded
            ? "Added Successfully!"
            : "Add To Cart"}
      </button>
      <button
        onClick={handleViewProduct}
        className="block w-full text-center py-3 bg-white rounded-xl cursor-pointer"
      >
        View Product
      </button>
    </div>
  );
}
