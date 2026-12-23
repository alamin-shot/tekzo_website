import type { ComponentType, ReactNode } from "react";
import type { BusinessFormData } from "@/types/props/content";

export type BusinessFormProps = {
  title: string;
  setData: (data: BusinessFormData) => void;
};

/** Field name → message / chosen file name / shake flag. */
export type StringMap = Record<string, string>;
export type FlagMap = Record<string, boolean>;

/** AboutUs/OurJourney timeline entry; `year` / `title` are rendered but no entry sets them. */
export type TimelineItem = {
  year?: string;
  title?: string;
  description: string;
};

/** AboutHeading's pill → section component map. */
export type PillComponentMap = Record<string, ComponentType>;

/** ReuseableComponent/LoginPage/LoginPageAnimation */
export type LoginPageAnimationProps = {
  children?: ReactNode;
  title: string;
};

/** ReuseableComponent/LoginPage/LoginToggle */
export type LoginToggleProps = {
  isLogin: boolean;
  setIsLogin: (isLogin: boolean) => void;
};

// ─── Careers (ported from main b3b9ecf / af7e9eb) ──────────────────────────────

/** Components/Careers/CareersClient: the job list from getCareers(). */
export type CareersClientProps = {
  jobs?: unknown;
};

export type JobCircularProps = {
  jobs?: unknown;
};

export type CareerCardProps = {
  job: unknown;
};

/** Components/Careers/JobRichText: description / qualification / benefits strings. */
export type JobRichTextProps = {
  items?: unknown;
  className?: string;
  gap?: string;
};

export type JobBulletProps = {
  children: ReactNode;
  className?: string;
};
