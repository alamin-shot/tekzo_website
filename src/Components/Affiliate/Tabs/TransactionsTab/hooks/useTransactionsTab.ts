import { useTransactionsTabState } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTabState";
import { useTransactionsTabFilteredTransactions } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTabFilteredTransactions";
import { useTransactionsTabWithdrawSubmit } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTabWithdrawSubmit";
import React from "react";

interface UseTransactionsTabParams {
  propShowWithdrawModal: boolean | undefined;
  propSetShowWithdrawModal: React.Dispatch<React.SetStateAction<boolean>> | undefined;
}

export function useTransactionsTab({ propShowWithdrawModal, propSetShowWithdrawModal }: UseTransactionsTabParams) {
  const {
    setShowWithdrawModal, paymentMethods, transactions, derivedStats, requestWithdrawal,
    isLight, showWithdrawModal,
  } = useTransactionsTabState({ propShowWithdrawModal, propSetShowWithdrawModal });

  const transactionsTabFilteredTransactions = useTransactionsTabFilteredTransactions({ setShowWithdrawModal, paymentMethods, transactions });
  const {
    currentPage, withdrawAmount, selectedPaymentMethod, withdrawNote, setWithdrawAmount,
    setWithdrawNote, searchTerm, setSearchTerm, typeFilter, setTypeFilter, totalPages,
    totalItems, setCurrentPage, modalError, setSelectedPaymentMethod, withdrawLoading,
  } = transactionsTabFilteredTransactions;
  const { paginatedList, handleWithdrawSubmit } = useTransactionsTabWithdrawSubmit({
    transactionsTabFilteredTransactions, derivedStats, requestWithdrawal,
    setShowWithdrawModal,
  });

  return {
    isLight, setShowWithdrawModal, derivedStats, searchTerm, setSearchTerm, typeFilter,
    setTypeFilter, paginatedList, currentPage, totalPages, totalItems, setCurrentPage,
    showWithdrawModal, modalError, handleWithdrawSubmit, withdrawAmount, setWithdrawAmount,
    selectedPaymentMethod, setSelectedPaymentMethod, paymentMethods, withdrawNote,
    setWithdrawNote, withdrawLoading,
  };
}
