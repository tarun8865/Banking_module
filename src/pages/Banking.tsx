import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Plus, Upload } from "lucide-react";
import { Transactions } from "./Transactions";
import { ImportStatementModal } from "../components/ImportStatementModal";

const bankAccounts = [
  {
    id: 1,
    name: "HDFC Bank",
    number: "**** 1234",
    type: "Current",
    opening: "₹10,00,000.00",
    current: "₹11,20,000.00",
    synced: "2 hours ago",
    pending: 12,
  },
  {
    id: 2,
    name: "SBI Bank",
    number: "**** 9981",
    type: "Savings",
    opening: "₹1,00,000.00",
    current: "₹1,25,000.00",
    synced: "1 day ago",
    pending: 0,
  },
  {
    id: 3,
    name: "ICICI Corporate",
    number: "**** 4455",
    type: "Credit Card",
    opening: "₹0.00",
    current: "₹1,25,400.00",
    synced: "5 mins ago",
    pending: 3,
  },
];

const cashAccounts = [
  {
    id: 4,
    name: "Main Office Cash",
    number: "CASH-01",
    type: "Cash",
    opening: "₹50,000.00",
    current: "₹35,000.00",
    synced: "Just now",
    pending: 5,
  },
  {
    id: 5,
    name: "Petty Cash - Branch",
    number: "CASH-02",
    type: "Petty Cash",
    opening: "₹10,000.00",
    current: "₹10,000.00",
    synced: "2 days ago",
    pending: 0,
  },
];

export function Banking() {
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState<string>(
    String(bankAccounts[0].id),
  );

  const isSelectedAccountCash = cashAccounts.some(
    (acc) => acc.id.toString() === selectedAccountId,
  );

  return (
    <div className="flex flex-col h-full relative w-full">
      <div className="h-[64px] shrink-0 px-6 border-b border-[var(--color-border-subtle)] flex items-center justify-between w-full">
        <div className="flex flex-col justify-center">
          <h1 className="text-[20px] font-semibold text-[var(--color-text-primary)] tracking-tight leading-tight">
            Transaction Overview
          </h1>
          <p className="text-[13px] text-[var(--color-text-tertiary)] mt-1 leading-none">
            Manage and review transactions
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isSelectedAccountCash && (
            <Button
              onClick={() => console.log("Add Transaction")}
              variant="outline"
              className="h-9 px-4 gap-2 bg-[var(--color-bg-primary)] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] text-[13px] font-medium shadow-sm transition-all active:scale-95"
            >
              <Plus size={14} strokeWidth={1.5} />
              <span>Add Transaction</span>
            </Button>
          )}
          <Button
            onClick={() => setIsImportModalOpen(true)}
            variant="outline"
            className="h-9 px-4 gap-2 bg-transparent border-[var(--color-border-subtle)] text-[13px] font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] shadow-sm"
          >
            <Upload size={14} strokeWidth={1.5} />
            <span>Import Statement</span>
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col px-6 pt-5 pb-6 min-h-0">
        <Transactions
          hideHeader={true}
          selectedAccount={selectedAccountId}
          onAccountChange={setSelectedAccountId}
          accounts={[...bankAccounts, ...cashAccounts]}
        />
      </div>

      <ImportStatementModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        bankAccounts={bankAccounts}
      />
    </div>
  );
}
