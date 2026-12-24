import type { ConsentChoice } from "@/types/consent";

export type ConsentQuestionProps = {
  choice: ConsentChoice | null;
  /** Can be used now. */
  isActive: boolean;
  /** Stays drawn while the banner slides away. */
  isShown: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onAnswer: (choice: ConsentChoice) => void;
};

export type ConsentSavedProps = { isSaved: boolean };

export type ConsentTuckedButtonProps = { isTucked: boolean; onOpen: () => void };
