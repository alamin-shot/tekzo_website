import { useMemo, type FormEvent } from "react";
import type { useTransactionsTabFilteredTransactions } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTabFilteredTransactions";
import type { useTransactionsTabState } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTabState";

type UseTransactionsTabWithdrawSubmitParams = Pick<
  ReturnType<typeof useTransactionsTabState>,
  | "derivedStats" | "requestWithdrawal" | "setShowWithdrawModal"
> & {
  transactionsTabFilteredTransactions: ReturnType<typeof useTransactionsTabFilteredTransactions>;
};

export function useTransactionsTabWithdrawSubmit({
  transactionsTabFilteredTransactions, derivedStats, requestWithdrawal,
  setShowWithdrawModal,
}: UseTransactionsTabWithdrawSubmitParams) {
  const {
    currentPage, pageSize, filteredTransactions, setModalError, withdrawAmount,
    selectedPaymentMethod, setWithdrawLoading, withdrawNote, setWithdrawAmount,
    setWithdrawNote,
  } = transactionsTabFilteredTransactions;

  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTransactions.slice(start, start + pageSize);
  }, [filteredTransactions, currentPage, pageSize]);

  const handleWithdrawSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setModalError("");
    const amt = Number(withdrawAmount);

    if (!amt || amt < 500) {
      setModalError("Minimum payout request amount is ৳500.");
      return;
    }

    if (amt > derivedStats.availableBalance) {
      setModalError(`Requested amount exceeds your available balance of ৳${derivedStats.availableBalance.toLocaleString()}`);
      return;
    }

    if (!selectedPaymentMethod) {
      setModalError("Please select a payout method.");
      return;
    }

    setWithdrawLoading(true);
    try {
      await requestWithdrawal({ amount: amt, paymentMethodId: selectedPaymentMethod, note: withdrawNote });
      setShowWithdrawModal(false);
      setWithdrawAmount("");
      setWithdrawNote("");
    } catch {
      setModalError("Withdrawal request failed. Please try again.");
    } finally {
      setWithdrawLoading(false);
    }
  };

  return { paginatedList, handleWithdrawSubmit };
}
