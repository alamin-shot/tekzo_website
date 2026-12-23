import type { ReactNode } from "react";
import type { StatusTone } from "@/types/dashboardView";

export type SecurityFieldProps = {
  label: ReactNode;
  value: unknown;
  icon: ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export type VerificationWorkflowProps = {
  placeholder: string;
  type: string;
  step: number;
  setStep: (step: number) => void;
  onPhoneUpdate?: (phone: string) => void;
};

export type PasswordWorkflowProps = {
  step: number;
  setStep: (step: number) => void;
};

export type AddressFieldProps = {
  label: ReactNode;
  required?: boolean;
  children: ReactNode;
};

/** PhoneVerifyInline step: Verify button, or the OTP input. */
export type PhoneVerifyStep = "idle" | "code";

/** Profile: verify the account phone (UPD-002). */
export type PhoneVerifyInlineProps = {
  phone: unknown;
  verified: boolean;
  verifiedAt: unknown;
  onVerified: () => void;
};

/** A "Deliver to" line for an address with a recipient (UPD-005 / UPD-007). */
export type RecipientLineProps = {
  address: unknown;
  className?: string;
};

// ---------- Dashboard overview (/dashboard/dashboard) ----------
// View models live in src/types/dashboardView.ts.

export type OverviewIconButtonVariant = "surface" | "ink";

export type OverviewIconButtonProps = {
  label: string;
  href: string;
  variant?: OverviewIconButtonVariant;
  children: ReactNode;
};

export type NotchedCardTone = "default" | "brand";

export type NotchedCardProps = {
  children: ReactNode;
  /** Rendered in the cut-out top-right notch (one icon button). */
  actions?: ReactNode;
  tone?: NotchedCardTone;
  className?: string;
};

export type OverviewStatusPillProps = {
  tone: StatusTone;
  label: string;
  className?: string;
};
