/** The visitor's answer to the cookie question. */
export type ConsentChoice = "accepted" | "declined";

/**
 * How the cookie question is shown. "none": not yet, nothing is drawn.
 * "tucked": rolled up into the small cookie button. "closed": slid away.
 */
export type ConsentView = "none" | "open" | "tucked" | "closed";

export type ConsentStore = {
  /** null until the visitor answers. */
  choice: ConsentChoice | null;
  /** True once the saved answer has been read; before that, null may still be a "declined". */
  isRead: boolean;
  view: ConsentView;
  /** True after an answer, while the banner says so and leaves. */
  isSaved: boolean;
  /** True when the visitor opened the banner, from the footer or the cookie button. */
  isReopened: boolean;
  hydrate: () => void;
  ask: () => void;
  tuck: () => void;
  choose: (choice: ConsentChoice) => void;
  reopen: () => void;
  close: () => void;
};
