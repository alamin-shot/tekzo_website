import { cardStyles } from "@/Components/ReuseableComponent/Form/BusinessForm/styles/card.styles";
import { layoutStyles } from "@/Components/ReuseableComponent/Form/BusinessForm/styles/layout.styles";
import { inputErrorsStyles } from "@/Components/ReuseableComponent/Form/BusinessForm/styles/inputErrors.styles";
import { policySectionStyles } from "@/Components/ReuseableComponent/Form/BusinessForm/styles/policySection.styles";
import { popupStyles } from "@/Components/ReuseableComponent/Form/BusinessForm/styles/popup.styles";
import { popupInfoStyles } from "@/Components/ReuseableComponent/Form/BusinessForm/styles/popupInfo.styles";

/** Page-scoped CSS of the partner forms, in cascade order. */
export const businessFormStyles = [
  cardStyles, layoutStyles, inputErrorsStyles, policySectionStyles, popupStyles, popupInfoStyles,
].join("\n");
