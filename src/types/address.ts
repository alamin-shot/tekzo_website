/** Saved-address slot (tekzo-api `type`). Home and Office are one each; `other` is unlimited. */
export type AddressType = "home" | "office" | "other";

/** Who receives an order: the address's / order's recipient, or the customer themselves. */
export type DeliveryRecipient = {
  name: string;
  phone: string;
};

/** Result of checking a Bangladeshi mobile number. */
export type BdPhoneCheck = { ok: true; normalized: string } | { ok: false; error: string };

/** "Deliver to" row on the order result page and order details. */
export type DeliverToProps = {
  recipient: DeliveryRecipient | null;
  /** "line" = inline sentence (order result); "row" = labelled detail row (order details). */
  variant?: "line" | "row";
  className?: string;
};

/** Address book: Home / Office slot card (saved address, or the empty "Add … address" card). */
export type AddressSlotCardProps = {
  type: "home" | "office";
  address: unknown;
  onAdd: (type: AddressType) => void;
  onEdit: (address: unknown) => void;
};

/** Address book: one saved address card (edit action). */
export type AddressCardProps = {
  address: unknown;
  onEdit: (address: unknown) => void;
};

/** Checkout: per-order "Send this order to someone else" state. */
export type CheckoutRecipientState = {
  enabled: boolean;
  name: string;
  phone: string;
};

/** Checkout: the per-order recipient panel under the chosen address. */
export type CheckoutRecipientProps = {
  /** Signed-in: the chosen saved address (its recipient / contact is the default receiver). */
  address?: unknown;
  /** Guest: who receives the order when the toggle is off (the buyer's name and phone). */
  self?: DeliveryRecipient | null;
  /** Guest: render inside the DELIVERY card instead of as its own card. */
  embedded?: boolean;
  value: CheckoutRecipientState;
  onChange: (next: CheckoutRecipientState) => void;
  errors: Partial<Record<"recipient_name" | "recipient_phone", string>>;
};
