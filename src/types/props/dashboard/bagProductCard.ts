import type { ReactNode } from "react";
import type { BagItem } from "@/types/props/dashboard";

export type BagProductCardProps = {
  product: BagItem;
  onRemove: (id: unknown) => void;
  onQuantityChange: (id: unknown, delta: number) => void;
  onSelect: (id: unknown) => void;
};

export type BagOrderSummaryProps = {
  products: BagItem[];
};

/** my-bag debounce timers, keyed by cart item id. */
export type QtyTimers = Record<string, ReturnType<typeof setTimeout>>;

/** profile/ProfileView */
export type ProfileViewProps = {
  user?: unknown;
};

export type AvatarDisplayProps = {
  sizeClass: string;
  iconSize: number;
  profilePicture: unknown;
  imgError: boolean;
  onError: () => void;
};

/** A credential row; `isVerified` is passed by callers but not rendered. */
export type ProfileFieldProps = {
  icon: ReactNode;
  label: ReactNode;
  value: unknown;
  isVerified?: unknown;
  /** Rendered next to the value (e.g. the phone-verified badge / Verify button). */
  extra?: ReactNode;
  onAction?: () => void;
  isExpanded?: boolean;
  children?: ReactNode;
};

/** Email / phone / password change flows inside ProfileView. */
export type ProfileWorkflowProps = {
  user?: unknown;
  step: number;
  setStep: (step: number) => void;
};

export type PasswordFormField = "current_password" | "password" | "password_confirmation";

/** edit-profile/EditProfile */
export type EditProfileProps = {
  user?: unknown;
};

/** Editable fields (seeded from the API user as given). */
export type EditProfileForm = {
  name: unknown;
  birthday: unknown;
  gender: unknown;
  /** UPD-004: optional second phone; cleared → null. */
  secondaryPhone: unknown;
  /** UPD-004: postal address, up to 191 characters. */
  address: unknown;
};

/** Field-level message from a 422 `errors` map (string or string[]). */
export type FieldErrorProps = {
  errors: unknown;
  field: string;
};
