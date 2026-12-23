import { useEffect, useState, useMemo } from "react";
import type { useTransactionsTabState } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTabState";

type UseTransactionsTabFilteredTransactionsParams = Pick<
  ReturnType<typeof useTransactionsTabState>,
  | "setShowWithdrawModal" | "paymentMethods" | "transactions"
>;

export function useTransactionsTabFilteredTransactions({ setShowWithdrawModal, paymentMethods, transactions }: UseTransactionsTabFilteredTransactionsParams) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("withdraw") === "true") {
        setShowWithdrawModal(true);
      }
    }
  }, [setShowWithdrawModal]);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Withdrawal Modal State
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    paymentMethods.find((p) => p.isDefault)?.id || paymentMethods[0]?.id || ""
  );
  const [withdrawNote, setWithdrawNote] = useState("");
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [modalError, setModalError] = useState("");

  // Filter & Sort Logic
  const filteredTransactions = useMemo(() => {
    let list = [...transactions];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.referenceId.toLowerCase().includes(q) ||
          t.channel.toLowerCase().includes(q)
      );
    }

    if (typeFilter !== "all") {
      list = list.filter((t) => t.type.toLowerCase() === typeFilter.toLowerCase());
    }

    if (statusFilter !== "all") {
      list = list.filter((t) => t.status.toLowerCase() === statusFilter.toLowerCase());
    }

    list.sort((a, b) => {
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "amt-desc") return b.amount - a.amount;
      if (sortBy === "amt-asc") return a.amount - b.amount;
      return 0;
    });

    return list;
  }, [transactions, searchTerm, typeFilter, statusFilter, sortBy]);

  const totalItems = filteredTransactions.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;

  return {
    currentPage, pageSize, filteredTransactions, setModalError, withdrawAmount,
    selectedPaymentMethod, setWithdrawLoading, withdrawNote, setWithdrawAmount,
    setWithdrawNote, searchTerm, setSearchTerm, typeFilter, setTypeFilter, totalPages,
    totalItems, setCurrentPage, modalError, setSelectedPaymentMethod, withdrawLoading,
  };
}
