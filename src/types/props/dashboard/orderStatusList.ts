import type { AddressType } from "@/types/address";

/** Components/Dashboard/OrderStatusList (one page per order status). */
export type OrderStatusListProps = {
  statusCode: number;
  title: string;
};

/** AddAddressPopup form state (edit mode loads API values as given). */
export type AddressForm = {
  district_id: unknown;
  district_name: unknown;
  area_id: unknown;
  area_name: unknown;
  thana: unknown;
  postcode: unknown;
  street: unknown;
  /** Slot: home / office (one each) or other (unlimited). */
  type: AddressType;
  /** Custom "Address Name" for an `other` address (max 50 chars). */
  label: string;
  /** UPD-005: "This order is for someone else" toggle. */
  forSomeoneElse: boolean;
  recipient_name: unknown;
  recipient_phone: unknown;
};

/** Body AddAddressPopup hands to onSave (POST / PUT /customer/addresses). */
export type AddressSavePayload = {
  new_district_id: unknown;
  area_id: unknown;
  thana: unknown;
  postcode: unknown;
  street: unknown;
  type: AddressType;
  /** "Home" / "Office", or the custom name of an `other` address. */
  label: string;
  /** UPD-005: null when the order is for the account holder (clears it on edit). */
  recipient_name: string | null;
  recipient_phone: string | null;
};

export type AddAddressPopupProps = {
  onClose: () => void;
  onSave: (payload: AddressSavePayload) => Promise<void>;
  initialData?: unknown;
  /** Slot types the customer already has (Home / Office can't be added twice). */
  takenTypes?: AddressType[];
  /** Type to preselect for a new address (e.g. from an empty Home slot). */
  defaultType?: AddressType;
};

/** all-orders Pay Now modal / rows (order from /customer/orders). */
export type PayNowModalProps = {
  order: unknown;
  onClose: () => void;
};

export type OrderHistoryRowProps = {
  order: unknown;
  onPayNow: (order: unknown) => void;
};

/** all-orders pager (last_page / total from the API, passed through). */
export type OrderPaginationProps = {
  page: number;
  lastPage: unknown;
  total: unknown;
  onPageChange: (page: number) => void;
};

/** A /customer/wishlists entry as mapWishlistItem() flattens it (API values passed through). */
export type WishlistItem = {
  id: unknown;
  name: unknown;
  category: unknown;
  brand: unknown;
  image: unknown;
  price: unknown;
  discountedPrice: unknown;
  flatDiscount: number;
  quantity: unknown;
  discountType: unknown;
  discountAmount: unknown;
  variants: unknown;
  variantId: unknown;
};
