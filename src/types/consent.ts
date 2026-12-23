/** The visitor's answer to the cookie question. */
export type ConsentChoice = "accepted" | "declined";

export type ConsentStore = {
  /** null until the visitor answers. */
  choice: ConsentChoice | null;
  isOpen: boolean;
  /** True when the visitor opened the banner again from the footer. */
  isReopened: boolean;
  hydrate: () => void;
  choose: (choice: ConsentChoice) => void;
  reopen: () => void;
  close: () => void;
};
