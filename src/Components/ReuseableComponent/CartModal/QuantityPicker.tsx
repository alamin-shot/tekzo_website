interface QuantityPickerProps {
  handleQuantity: (direction: "down" | "up") => void;
  isOutOfStock: boolean;
  quantity: number;
}

export default function QuantityPicker({ handleQuantity, isOutOfStock, quantity }: QuantityPickerProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-gray-700 ">
        Quantity
      </label>
      <div className="flex items-center gap-1 ">
        <div className="flex items-center border border-gray-200 rounded-lg bg-white">
          <button
            onClick={() => handleQuantity("down")}
            disabled={isOutOfStock || quantity <= 1}
            className="w-10 h-10 flex items-center justify-center disabled:text-gray-300"
          >
            −
          </button>
          <div className="w-12 h-10 flex items-center justify-center font-medium">
            {quantity}
          </div>
          <button
            onClick={() => handleQuantity("up")}
            disabled={isOutOfStock}
            className="w-10 h-10 flex items-center justify-center disabled:text-gray-300"
          >
            +
          </button>
        </div>
        {isOutOfStock && (
          <span className="ml-2 text-xs font-medium text-red-500 uppercase">
            Out of Stock
          </span>
        )}
      </div>
    </div>
  );
}
