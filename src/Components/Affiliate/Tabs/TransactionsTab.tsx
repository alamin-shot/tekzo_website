"use client";
import type { WithdrawModalProps } from "@/types/props/affiliate";

import {
  Wallet
} from "lucide-react";
import { useTransactionsTab } from "@/Components/Affiliate/Tabs/TransactionsTab/hooks/useTransactionsTab";
import BalanceCards from "@/Components/Affiliate/Tabs/TransactionsTab/BalanceCards";
import RequestPayoutDisbursementFields from "@/Components/Affiliate/Tabs/TransactionsTab/RequestPayoutDisbursementFields";
import TransactionIDTable from "@/Components/Affiliate/Tabs/TransactionsTab/TransactionIDTable";

export default function TransactionsTab({
  showWithdrawModal: propShowWithdrawModal,
  setShowWithdrawModal: propSetShowWithdrawModal,
}: WithdrawModalProps = {}) {
  const transactionsTab = useTransactionsTab({ propShowWithdrawModal, propSetShowWithdrawModal });
  const { isLight, setShowWithdrawModal, derivedStats, showWithdrawModal } = transactionsTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & REQUEST WITHDRAWAL CTA */}
      <div className={`rounded-3xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div>
          <h2 className={`text-xl font-black tracking-tight ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            Financial Ledger & Payout History
          </h2>
          <p className={`text-xs mt-1 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            Complete transparent audit trail of payouts, commission credits, and bonuses
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowWithdrawModal(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg self-start sm:self-auto"
        >
          <Wallet className="w-4 h-4" />
          <span>Request Payout</span>
        </button>
      </div>

      {/* 2. SUMMARY STAT CARDS (iOS SQUIRCLE ICONS) */}
      <BalanceCards isLight={isLight} derivedStats={derivedStats} />

      {/* 3. TRANSACTION HISTORY TABLE */}
      <TransactionIDTable transactionsTab={transactionsTab} />

      {/* 4. WITHDRAWAL MODAL */}
      {showWithdrawModal && (
        <RequestPayoutDisbursementFields transactionsTab={transactionsTab} />
      )}
    </div>
  );
}
