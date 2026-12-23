import React, { useState } from "react";
import { useAffiliate } from "@/context/AffiliateContext";

interface UseTransactionsTabStateParams {
  propShowWithdrawModal: boolean | undefined;
  propSetShowWithdrawModal: React.Dispatch<React.SetStateAction<boolean>> | undefined;
}

export function useTransactionsTabState({ propShowWithdrawModal, propSetShowWithdrawModal }: UseTransactionsTabStateParams) {
  const [internalModal, setInternalModal] = useState(false);
  const showWithdrawModal =
    propShowWithdrawModal !== undefined ? propShowWithdrawModal : internalModal;
  const setShowWithdrawModal = propSetShowWithdrawModal || setInternalModal;

  const {
    transactions,
    paymentMethods,
    derivedStats,
    requestWithdrawal,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  return {
    setShowWithdrawModal, paymentMethods, transactions, derivedStats, requestWithdrawal,
    isLight, showWithdrawModal,
  };
}
