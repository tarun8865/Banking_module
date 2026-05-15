import React, { useState, useEffect } from "react";
import {
  X,
  FileText,
  BrainCircuit,
  Check,
  AlertTriangle,
  Clock,
  Paperclip,
  UploadCloud,
  Filter,
  Plus,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { transactions } from "./Transactions";
import { DateRangePicker } from "../components/DateRangePicker";

const LEDGER_MAPPING: Record<string, string> = {
  "Vishal fertilizer": "Vishal Fertilizer A/c",
  "Vishal Fertilizer": "Vishal Fertilizer A/c",
  "Shyam Garments": "Shyam Garments A/c",
  "Future Design Works": "Future Design Works A/c",
  "Fluffy Tails Pet Store": "Fluffy Tails Pet Store A/c",
  "Tech Innovate Solutions Pvt Ltd": "Tech Innovate Solutions Pvt Ltd A/c",
  "Greenfield Office Supplies": "Greenfield Office Supplies A/c",
  "Urban Clothing Co.": "Urban Clothing Co. A/c",
  "CozyPaws Grooming": "CozyPaws Grooming A/c",
  "Shobit Kumar": "Shobit Kumar Salary A/c",
  Shobhit: "Shobit Kumar Salary A/c",
  "ABC Supplies": "ABC Supplies Vendor A/c",
  "John Smith": "John Smith Reimbursement A/c",
  "Office Rent Party": "Office Rent Expense A/c",
  "Electricity Board": "Electricity Charges A/c",
  "Internet Provider": "Internet Expense A/c",
  "Courier Partner": "Courier Charges A/c",
  "Kishan Store": "Kishan Store A/c",
  "Kiran Singh": "Kiran Singh A/c",
  "Jai Restaurant": "Jai Restaurant A/c",
};

const getLedgerName = (name: string | undefined): string => {
  if (!name || name === "-") return "Select Ledger...";
  return LEDGER_MAPPING[name] || `${name} A/c`;
};

interface Props {
  transactionId: string;
  bankName?: string;
  onClose: () => void;
  onManualMatchCompleted?: (id: string, invoices?: number[], balanced?: boolean, ledger?: string | null) => void;
  onUnmatchCompleted?: (id: string) => void;
  onSaveAndApprove?: (id: string) => void;
  isManuallyMatched?: boolean;
  manuallyMatchedData?: { invoices: number[], balanced: boolean, ledger: string | null };
}

const getUncatStatusDisplay = (status?: string) => {
  if (!status) return { text: "", colorClass: "" };
  let colorClass = "bg-slate-50 text-slate-700 border-slate-200";
  let displayStatus = status;

  if (status === "AI Categorized") {
    displayStatus = "Full Match";
    colorClass = "bg-green-50 text-green-700 border-green-200 font-normal";
  } else if (status === "AI Multi-Categorized") {
    displayStatus = "Multi-Match";
    colorClass = "bg-blue-50 text-blue-700 border-blue-200";
  } else if (status === "AI Partial Categorized") {
    displayStatus = "Part-Match";
    colorClass = "bg-yellow-50 text-yellow-700 border-yellow-200";
  } else if (status === "AI Partial Multi-Categorized") {
    displayStatus = "Incomplete-Match";
    colorClass = "bg-orange-50 text-orange-700 border-orange-200";
  } else if (status === "Uncategorized") {
    displayStatus = "Unmatched";
    colorClass = "bg-red-50 text-red-700 border-red-200 text-center";
  }

  return { text: displayStatus, colorClass };
};

interface InvoiceRow {
  invoice: string;
  payableType?: string;
  payable?: string;
  paymentType?: string;
  payment?: string;
  remainingType?: string;
  remaining?: string;
  isTotal?: boolean;
}

const getInvoiceDetails = (date: string): InvoiceRow[] | null => {
  switch (date) {
    case "01-01-2023":
      return [
        {
          invoice: "25-26/005",
          payableType: "Receivable",
          payable: "₹24,000",
          paymentType: "Receipt",
          payment: "₹24,000",
          remainingType: "Remaining",
          remaining: "₹0",
        },
      ];
    case "05-01-2023":
    case "17-01-2023":
    case "19-01-2023":
    case "20-01-2023":
    case "03-01-2023":
    case "02-01-2023":
      return null;
    case "15-01-2023":
      return [
        {
          invoice: "1165",
          payableType: "Payable",
          payable: "₹500",
          paymentType: "Payment",
          payment: "₹500",
          remainingType: "Remaining",
          remaining: "₹0",
        },
      ];
    case "25-01-2023":
      return [
        {
          invoice: "ZEO/24-25/002",
          payableType: "Receivable",
          payable: "₹15,000",
          paymentType: "Receipt",
          payment: "₹15,000",
          remainingType: "Remaining",
          remaining: "₹0",
        },
        {
          invoice: "ZEO/24-25/004",
          payableType: "Receivable",
          payable: "₹20,000",
          paymentType: "Receipt",
          payment: "₹20,000",
          remainingType: "Remaining",
          remaining: "₹0",
        },
        {
          invoice: "ZEO/24-25/009",
          payableType: "Receivable",
          payable: "₹15,000",
          paymentType: "Receipt",
          payment: "₹15,000",
          remainingType: "Remaining",
          remaining: "₹0",
        },
        {
          invoice: "Total row",
          payableType: "Receivable",
          payable: "₹50,000",
          paymentType: "Receipt",
          payment: "₹50,000",
          remainingType: "Remaining",
          remaining: "₹0",
          isTotal: true,
        },
      ];
    case "27-01-2023":
      return [
        {
          invoice: "ZEO/24-25/005",
          payableType: "Receivable",
          payable: "₹18,000",
          paymentType: "Receipt",
          payment: "₹18,000",
          remainingType: "Remaining",
          remaining: "₹0",
        },
        {
          invoice: "ZEO/24-25/007",
          payableType: "Receivable",
          payable: "₹16,000",
          paymentType: "Receipt",
          payment: "₹16,000",
          remainingType: "Remaining",
          remaining: "₹0",
        },
        {
          invoice: "ZEO/24-25/025",
          payableType: "Receivable",
          payable: "₹14,000",
          paymentType: "Receipt",
          payment: "₹10,000",
          remainingType: "Remaining",
          remaining: "₹4,000",
        },
        {
          invoice: "Total row",
          payableType: "Receivable",
          payable: "₹48,000",
          paymentType: "Receipt",
          payment: "₹44,000",
          remainingType: "Remaining",
          remaining: "₹4,000",
          isTotal: true,
        },
      ];
    case "31-01-2023":
      return [
        {
          invoice: "ZEO/24-25/012",
          payableType: "Receivable",
          payable: "₹12,000",
          paymentType: "Receipt",
          payment: "₹12,000",
          remainingType: "Advance",
          remaining: "₹0",
        },
        {
          invoice: "ZEO/24-25/014",
          payableType: "Receivable",
          payable: "₹14,000",
          paymentType: "Receipt",
          payment: "₹14,000",
          remainingType: "Advance",
          remaining: "₹0",
        },
        {
          invoice: "ZEO/24-25/015",
          payableType: "Receivable",
          payable: "₹15,000",
          paymentType: "Receipt",
          payment: "₹18,000",
          remainingType: "Advance",
          remaining: "₹3,000",
        },
        {
          invoice: "Total row",
          payableType: "Receivable",
          payable: "₹41,000",
          paymentType: "Receipt",
          payment: "₹44,000",
          remainingType: "Advance",
          remaining: "₹3,000",
          isTotal: true,
        },
      ];
    default:
      return null;
  }
};

export function TransactionDetailPanel({
  transactionId,
  bankName,
  onClose,
  onManualMatchCompleted,
  onUnmatchCompleted,
  onSaveAndApprove,
  isManuallyMatched = false,
  manuallyMatchedData,
}: Props) {
  const [activeTab, setActiveTab] = useState<"Details" | "Audit Trail">(
    "Details",
  );

  const [unmatchedActiveTab, setUnmatchedActiveTab] = useState<
    "Possible Matches" | "Categorize Manually"
  >("Possible Matches");
  const [isUnmatchedFilterOpen, setIsUnmatchedFilterOpen] = useState(false);
  const [selectedUnmatchedInvoices, setSelectedUnmatchedInvoices] = useState<
    number[]
  >(manuallyMatchedData?.invoices || []);

  const [manualCategorizeRows, setManualCategorizeRows] = useState<{ id: string; ledger: string; debit: string; credit: string }[]>([]);
  const [manualCategorizeNarration, setManualCategorizeNarration] = useState("");
  const [confirmedManualCategorizeRows, setConfirmedManualCategorizeRows] = useState<{ id: string; ledger: string; debit: string; credit: string }[] | null>(null);



  const transaction =
    transactions.find((t) => t.id === transactionId) || transactions[0];

  const UNMATCHED_DUMMY_INVOICES =
    transaction.id === "UNCAT-012"
      ? [
          {
            id: 101,
            party: "Tech Innovate Solutions Pvt Ltd",
            invoiceNo: "INV-05121",
            date: "20/01/2023",
            amount: 3200.0,
          },
          {
            id: 102,
            party: "Tech Innovate Solutions Pvt Ltd",
            invoiceNo: "INV-05124",
            date: "21/01/2023",
            amount: 300.0,
          },
          {
            id: 103,
            party: "Tech Innovate Solutions Pvt Ltd",
            invoiceNo: "INV-05130",
            date: "19/01/2023",
            amount: 3500.0,
          },
          {
            id: 104,
            party: "Urban Clothing Co.",
            invoiceNo: "INV-05141",
            date: "18/01/2023",
            amount: 3650.0,
          },
        ]
      : [
          {
            id: 1,
            party: "Future Design Works",
            invoiceNo: "INV-04129",
            date: "09/01/2023",
            amount: 1950.0,
          },
          {
            id: 2,
            party: "ABC Supplies",
            invoiceNo: "INV-04142",
            date: "08/01/2023",
            amount: 2050.0,
          },
          {
            id: 3,
            party: "Office Rent Party",
            invoiceNo: "INV-04151",
            date: "10/01/2023",
            amount: 2000.0,
          },
          {
            id: 4,
            party: "Vishal Fertilizer",
            invoiceNo: "INV-04160",
            date: "12/01/2023",
            amount: 50.0,
          },
          {
            id: 5,
            party: "Shyam Garments",
            invoiceNo: "INV-04161",
            date: "15/01/2023",
            amount: 100.0,
          },
          {
            id: 6,
            party: "Jai Restaurant",
            invoiceNo: "INV-04162",
            date: "16/01/2023",
            amount: 500.0,
          },
        ];

  const [selectedPreviewLedger, setSelectedPreviewLedger] = useState<
    string | null
  >(manuallyMatchedData?.ledger || null);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isSlideUpPanelOpen, setIsSlideUpPanelOpen] = useState(false);
  const [isManualBalancingEntryCompleted, setIsManualBalancingEntryCompleted] =
    useState(manuallyMatchedData?.balanced || false);
  const [isManualMatchCompleted, setIsManualMatchCompleted] = useState(isManuallyMatched || false);
  const [targetUploadAction, setTargetUploadAction] = useState<
    "detail" | "unmatchedSlideUp"
  >("detail");

  const [uploadState, setUploadState] = useState<
    "idle" | "uploading" | "uploaded"
  >("idle");
  const [recordInvoiceOption, setRecordInvoiceOption] =
    useState<boolean>(false);
  const [recordTransactionOnlyOption, setRecordTransactionOnlyOption] =
    useState<boolean>(false);

  const [localAttachments, setLocalAttachments] = useState<
    { name: string; date: string }[]
  >([]);
  const [localInvoices, setLocalInvoices] = useState<InvoiceRow[]>([]);
  const [pendingUploadInfo, setPendingUploadInfo] = useState<{
    pdfName: string;
    invoiceRefName: string;
    isDummy: boolean;
  } | null>(null);

  useEffect(() => {
    setSelectedPreviewLedger(manuallyMatchedData?.ledger || null);
    setIsUploadModalOpen(false);
    setIsSlideUpPanelOpen(false);
    setIsManualBalancingEntryCompleted(manuallyMatchedData?.balanced || false);
    setIsManualMatchCompleted(isManuallyMatched);
    setSelectedUnmatchedInvoices(manuallyMatchedData?.invoices || []);
    setUploadState("idle");
    setRecordInvoiceOption(false);
    setRecordTransactionOnlyOption(false);
    setLocalAttachments([]);
    setLocalInvoices([]);
  }, [transactionId, isManuallyMatched, manuallyMatchedData]);

  const parseAmount = (str: string) =>
    parseFloat(str.replace(/[^0-9.-]+/g, "")) || 0;
  const unmatchedTransAmount = parseAmount(
    transaction.debit && transaction.debit !== "-"
      ? transaction.debit
      : transaction.credit,
  );
  const selectedInvoicesTotal = UNMATCHED_DUMMY_INVOICES.filter((inv) =>
    selectedUnmatchedInvoices.includes(inv.id),
  ).reduce((sum, inv) => sum + inv.amount, 0);
  const rawPendingDifference = unmatchedTransAmount - selectedInvoicesTotal;
  const pendingDifference = isManualBalancingEntryCompleted
    ? 0
    : rawPendingDifference;

  const DUMMY_LEDGERS = [
    "Vishal Fertilizer A/c",
    "Shyam Garments A/c",
    "Jai Restaurant A/c",
    "ABC Supplies Vendor A/c",
    "Salary Outstanding A/c",
    "Employee Advance A/c",
    "Office Rent Expense A/c",
    "Electricity Charges A/c",
    "Internet Expense A/c",
    "Kiran Singh A/c",
  ];

  const getNextPdfNameAndInvoice = (currentAttachmentsLength: number) => {
    const existingInvoices = getInvoiceDetails(transaction.date);
    let invoiceRefName = "";
    let dummyName = "";
    let isDummy = false;

    if (existingInvoices && existingInvoices.length > 0) {
      const standardInvoices = existingInvoices.filter((i) => !i.isTotal);
      if (currentAttachmentsLength < standardInvoices.length) {
        invoiceRefName = standardInvoices[currentAttachmentsLength].invoice;
      } else {
        dummyName = `ZF-0${currentAttachmentsLength - standardInvoices.length + 1}`;
        invoiceRefName = dummyName;
        isDummy = true;
      }
    } else {
      dummyName = `ZF-0${currentAttachmentsLength + 1}`;
      invoiceRefName = dummyName;
      isDummy = true;
    }

    const safeInvoiceRefName = invoiceRefName.replace(/\//g, "-");
    const pdfName = `INV_${safeInvoiceRefName}.pdf`;

    return { pdfName, invoiceRefName, isDummy };
  };

  // Simulated audit logs
  const auditLogs = [
    {
      id: 1,
      title: "Auto-matched by AI",
      time: "10:42 AM",
      color: "bg-[var(--color-status-info-text)]",
      details: (
        <>
          System identified 99% match with{" "}
          <span className="font-medium">INV-2023-089</span>.
        </>
      ),
    },
    {
      id: 2,
      title: "Category updated",
      time: "10:40 AM",
      color: "bg-[var(--color-text-secondary)]",
      details: (
        <>
          System set category to{" "}
          <span className="font-medium">Software Subscriptions</span> based on
          vendor config.
        </>
      ),
    },
    {
      id: 3,
      title: "Attachment added",
      time: "10:25 AM",
      color: "bg-[var(--color-text-secondary)]",
      details: (
        <>
          User <span className="font-medium">Jane Doe</span> uploaded{" "}
          <Paperclip size={12} className="inline text-slate-400" />{" "}
          <span className="font-mono text-[11px]">aws_invoice_oct2023.pdf</span>
        </>
      ),
    },
    {
      id: 4,
      title: "Imported from Bank",
      time: "09:15 AM",
      color: "bg-[var(--color-border-strong)]",
      details: "Transaction synced securely from HDFC Current *1234",
    },
  ];

  const getStatusDisplay = () => {
    if (isManualMatchCompleted && (transaction.aiStatus === "Uncategorized" || (transaction as any).status === "Unmatched")) {
      return { label: "Manually Matched", variant: "manually-matched" as const };
    }

    if (transaction.status === "Matched")
      return { label: "Matched", variant: "matched" as const };

    switch (transaction.aiStatus) {
      case "AI Categorized":
        return { label: "Full Match", variant: "matched" as const };
      case "AI Multi-Categorized":
        return { label: "Multi-Match", variant: "matched" as const };
      case "AI Partial Categorized":
        return { label: "Part-Match", variant: "info" as const };
      case "AI Partial Multi-Categorized":
        return { label: "Incomplete-Match", variant: "info" as const };
      case "Uncategorized":
      default:
        return { label: "Unmatched", variant: "unmatched" as const };
    }
  };

  const statusInfo = getStatusDisplay();

  const finalInvoiceRows = React.useMemo(() => {
    let invoices = getInvoiceDetails(transaction.date);
    const isReceipt = transaction.credit && transaction.credit !== "-";

    if (isManualMatchCompleted && (!invoices || invoices.length === 0)) {
      const matchedOnes = UNMATCHED_DUMMY_INVOICES.filter((inv) =>
        selectedUnmatchedInvoices.includes(inv.id),
      );
      invoices = matchedOnes.map((inv) => ({
        invoice: inv.invoiceNo,
        payableType: isReceipt ? "Receivable" : "Payable",
        payable: `₹${inv.amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        paymentType: isReceipt ? "Receipt" : "Payment",
        payment: `₹${inv.amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        remainingType: "Remaining",
        remaining: "₹0.00",
      }));
      if (isManualBalancingEntryCompleted) {
        invoices.push({
          invoice: "No Invoice",
          payableType: isReceipt ? "Receivable" : "Payable",
          payable: `₹${Math.abs(rawPendingDifference).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          paymentType: isReceipt ? "Receipt" : "Payment",
          payment: `₹${Math.abs(rawPendingDifference).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          remainingType: "Remaining",
          remaining: "₹0.00",
        });
      }
    }

    const allInvoices = invoices ? [...invoices] : [];
    if (!invoices && localInvoices.length > 0) {
      allInvoices.push(...localInvoices);
    } else if (invoices && localInvoices.length > 0) {
      const totalIndex = allInvoices.findIndex((inv) => inv.isTotal);
      if (totalIndex !== -1) {
        allInvoices.splice(totalIndex, 0, ...localInvoices);
      } else {
        allInvoices.push(...localInvoices);
      }
    }
    return allInvoices;
  }, [
    transaction.date,
    transaction.credit,
    isManualMatchCompleted,
    selectedUnmatchedInvoices,
    isManualBalancingEntryCompleted,
    rawPendingDifference,
    localInvoices,
  ]);

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-40 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 bottom-0 w-[480px] bg-[var(--color-bg-primary)] shadow-2xl z-50 flex flex-col border-l border-[var(--color-border-subtle)] animate-in slide-in-from-right duration-300">
        <div className="flex-shrink-0 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] z-10 sticky top-0">
          <div className="flex items-end justify-between px-4 pt-4">
            {statusInfo.variant === "unmatched" ? (
              <div className="flex gap-4">
                <button
                  onClick={() => setUnmatchedActiveTab("Possible Matches")}
                  className={`pb-3 text-[13px] font-medium transition-colors relative ${unmatchedActiveTab === "Possible Matches" ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}`}
                >
                  Possible Matches
                  {unmatchedActiveTab === "Possible Matches" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] rounded-t-full" />
                  )}
                </button>
                <button
                  onClick={() => {
                    const isDeposit = transaction.credit && transaction.credit !== "-";
                    const amount = isDeposit ? transaction.credit : transaction.debit;
                    if (manualCategorizeRows.length === 0) {
                      setManualCategorizeRows([
                        { 
                          id: "row-1", 
                          ledger: bankName || transaction.ledger || "Bank A/c", 
                          debit: isDeposit ? amount : "", 
                          credit: !isDeposit ? amount : "" 
                        },
                        { 
                          id: "row-2", 
                          ledger: "", 
                          debit: !isDeposit ? amount : "", 
                          credit: isDeposit ? amount : "" 
                        }
                      ]);
                      setManualCategorizeNarration("");
                    }
                    setUnmatchedActiveTab("Categorize Manually");
                  }}
                  className={`pb-3 text-[13px] font-medium transition-colors relative ${unmatchedActiveTab === "Categorize Manually" ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}`}
                >
                  Categorize Manually
                  {unmatchedActiveTab === "Categorize Manually" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] rounded-t-full" />
                  )}
                </button>
              </div>
            ) : (
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab("Details")}
                  className={`pb-3 text-[13px] font-medium transition-colors relative ${activeTab === "Details" ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}`}
                >
                  Details
                  {activeTab === "Details" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] rounded-t-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("Audit Trail")}
                  className={`pb-3 text-[13px] font-medium transition-colors relative ${activeTab === "Audit Trail" ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}`}
                >
                  Audit Trail
                  {activeTab === "Audit Trail" && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-text-primary)] rounded-t-full" />
                  )}
                </button>
              </div>
            )}
            <div className="flex items-center gap-3 pb-2">
              <button
                onClick={onClose}
                className="h-7 w-7 flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] rounded-md transition-colors"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {statusInfo.variant === "unmatched" ? (
          <>
            <div
              className={`flex-1 overflow-y-auto no-scrollbar p-6 ${unmatchedActiveTab === "Possible Matches" ? "block animate-in fade-in duration-200" : "hidden"}`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <h2 className="text-[20px] font-semibold text-red-600">
                    Unmatched
                  </h2>
                  <span className="text-[20px] font-semibold text-[var(--color-text-primary)]">
                    {transaction.debit && transaction.debit !== "-"
                      ? transaction.debit
                      : transaction.credit}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    className="h-8 text-[12px] border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]"
                    onClick={() => {
                      if (
                        selectedUnmatchedInvoices.length ===
                        UNMATCHED_DUMMY_INVOICES.length
                      ) {
                        setSelectedUnmatchedInvoices([]);
                      } else {
                        setSelectedUnmatchedInvoices(
                          UNMATCHED_DUMMY_INVOICES.map((inv) => inv.id),
                        );
                      }
                    }}
                  >
                    Select All
                  </Button>
                  <Button
                    variant="outline"
                    className="h-8 gap-2 border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]"
                    onClick={() =>
                      setIsUnmatchedFilterOpen(!isUnmatchedFilterOpen)
                    }
                  >
                    <Filter
                      size={14}
                      className="text-[var(--color-text-secondary)]"
                    />
                    Filter
                  </Button>
                </div>
              </div>

              {isUnmatchedFilterOpen && (
                <div className="mb-6 animate-in slide-in-from-top-2 duration-200 p-4 border border-[var(--color-border-subtle)] rounded-[8px] bg-[var(--color-bg-secondary)] space-y-4">
                  <div>
                    <label className="text-[12px] font-medium text-[var(--color-text-secondary)] mb-1 block">
                      Existing Party Filter
                    </label>
                    <select className="w-full h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)]">
                      <option value="">All Parties</option>
                      <option value="Vishal Fertilizer">
                        Vishal Fertilizer
                      </option>
                      <option value="Shyam Garments">Shyam Garments</option>
                      <option value="Jai Restaurant">Jai Restaurant</option>
                      <option value="Future Design Works">
                        Future Design Works
                      </option>
                      <option value="ABC Supplies">ABC Supplies</option>
                      <option value="Kishan Store">Kishan Store</option>
                      <option value="Kiran Singh">Kiran Singh</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[12px] font-medium text-[var(--color-text-secondary)] mb-1 block">
                        Min Amount
                      </label>
                      <input
                        type="text"
                        placeholder="₹1,500"
                        className="w-full h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)]"
                      />
                    </div>
                    <div>
                      <label className="text-[12px] font-medium text-[var(--color-text-secondary)] mb-1 block">
                        Max Amount
                      </label>
                      <input
                        type="text"
                        placeholder="₹2,500"
                        className="w-full h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)]"
                      />
                    </div>
                  </div>

                  <div>
                    <DateRangePicker
                      value="Custom"
                      onChange={() => {}}
                      hidePresets={true}
                      customTrigger={
                        <div className="grid grid-cols-2 gap-3 pointer-events-none">
                          <div>
                            <label className="text-[12px] font-medium text-[var(--color-text-secondary)] mb-1 block">
                              Start Date
                            </label>
                            <input
                              type="text"
                              placeholder="Start Date"
                              readOnly
                              className="w-full h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)] cursor-pointer"
                            />
                          </div>
                          <div>
                            <label className="text-[12px] font-medium text-[var(--color-text-secondary)] mb-1 block">
                              End Date
                            </label>
                            <input
                              type="text"
                              placeholder="End Date"
                              readOnly
                              className="w-full h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)] cursor-pointer"
                            />
                          </div>
                        </div>
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--color-border-subtle)]">
                    <Button
                      variant="ghost"
                      className="h-8 text-[12px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] px-0"
                      onClick={() => {}}
                    >
                      Reset
                    </Button>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="h-8 text-[12px] border-[var(--color-border-subtle)]"
                        onClick={() => setIsUnmatchedFilterOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        className="h-8 text-[12px] bg-[var(--color-text-primary)] text-[var(--color-bg-primary)]"
                        onClick={() => setIsUnmatchedFilterOpen(false)}
                      >
                        Confirm
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3 mb-[80px]">
                {UNMATCHED_DUMMY_INVOICES.map((inv) => {
                  const isSelected = selectedUnmatchedInvoices.includes(inv.id);
                  return (
                    <div
                      key={inv.id}
                      className={`p-4 border rounded-[8px] shadow-sm flex flex-col gap-3 transition-colors ${isSelected ? "bg-green-50 border-green-200" : "bg-[var(--color-bg-primary)] border-[var(--color-border-subtle)]"}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4
                            className={`text-[13px] font-medium ${isSelected ? "text-green-800" : "text-[var(--color-text-primary)]"}`}
                          >
                            {inv.party}
                          </h4>
                          <p
                            className={`text-[12px] mt-0.5 ${isSelected ? "text-green-600" : "text-[var(--color-text-secondary)]"}`}
                          >
                            Invoice#: {inv.invoiceNo} • {inv.date}
                          </p>
                        </div>
                        <span
                          className={`text-[14px] font-semibold ${isSelected ? "text-green-800" : "text-[var(--color-text-primary)]"}`}
                        >
                          ₹
                          {inv.amount.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                      <Button
                        variant={isSelected ? "default" : "outline"}
                        className={`w-full text-[13px] ${isSelected ? "bg-green-600 hover:bg-green-700 text-white border-green-600" : "border-[var(--color-border-subtle)]"}`}
                        onClick={() => {
                          setSelectedUnmatchedInvoices((prev) =>
                            prev.includes(inv.id)
                              ? prev.filter((i) => i !== inv.id)
                              : [...prev, inv.id],
                          );
                        }}
                      >
                        {isSelected ? "Selected" : "Select"}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Categorize Manually Inline View */}
            <div className={`flex-1 overflow-y-auto no-scrollbar p-6 ${unmatchedActiveTab === "Categorize Manually" ? "block animate-in fade-in duration-200" : "hidden"}`}>
              {(() => {
                const manualTotalDebit = manualCategorizeRows.reduce((acc, row) => acc + parseAmount(row.debit), 0);
                const manualTotalCredit = manualCategorizeRows.reduce((acc, row) => acc + parseAmount(row.credit), 0);

                return (
                  <div>
                    <div className="border border-[var(--color-border-subtle)] rounded-[4px] bg-[var(--color-bg-primary)] overflow-hidden">
                      <table className="w-full text-left text-[12px]">
                        <thead className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]">
                          <tr>
                            <th className="px-3 py-2 font-medium border-r border-[var(--color-border-subtle)]">Account</th>
                            <th className="px-3 py-2 font-medium w-[120px] text-right border-r border-[var(--color-border-subtle)]">Debit</th>
                            <th className="px-3 py-2 font-medium w-[120px] text-right">Credit</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-border-subtle)]">
                          {manualCategorizeRows.map((row, index) => (
                            <tr key={row.id} className="group hover:bg-[var(--color-bg-secondary)] transition-colors relative">
                              <td className="px-3 py-2 border-r border-[var(--color-border-subtle)]">
                                <div className="flex items-center gap-2">
                                  {index >= 2 ? (
                                    <button
                                      onClick={() => {
                                        setManualCategorizeRows(manualCategorizeRows.filter((_, i) => i !== index));
                                      }}
                                      className="opacity-0 group-hover:opacity-100 flex-shrink-0 text-[var(--color-text-tertiary)] hover:text-red-500 w-5 h-5 flex items-center justify-center rounded transition-opacity"
                                    >
                                      <X size={14} />
                                    </button>
                                  ) : (
                                    <div className="w-5 h-5 flex-shrink-0" />
                                  )}
                                  <div className="flex-1 min-w-0">
                                    {index === 0 ? (
                                      <span className="text-[var(--color-text-primary)] font-medium block h-8 leading-8 px-2 truncate">{row.ledger}</span>
                                    ) : (
                                      <select 
                                        value={row.ledger}
                                        onChange={(e) => {
                                          const newRows = [...manualCategorizeRows];
                                          newRows[index].ledger = e.target.value;
                                          setManualCategorizeRows(newRows);
                                        }}
                                        className="w-full h-8 rounded-[4px] border-none bg-transparent text-[var(--color-text-primary)] px-2 outline-none focus:ring-1 focus:ring-[var(--color-border-strong)] truncate"
                                      >
                                        <option value="">Select Ledger...</option>
                                        {DUMMY_LEDGERS.map((l) => (
                                          <option key={l} value={l}>{l}</option>
                                        ))}
                                      </select>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="px-3 py-2 text-right border-r border-[var(--color-border-subtle)]">
                                <input
                                  type="text"
                                  value={row.debit}
                                  placeholder="0.00"
                                  onChange={(e) => {
                                    const newRows = [...manualCategorizeRows];
                                    newRows[index].debit = e.target.value;
                                    setManualCategorizeRows(newRows);
                                  }}
                                  className="w-full h-8 rounded-[4px] border-none bg-transparent text-[var(--color-text-primary)] px-2 text-right outline-none focus:ring-1 focus:ring-[var(--color-border-strong)] disabled:text-[var(--color-text-secondary)] disabled:opacity-50"
                                  disabled={index === 0 || (!!row.credit && row.credit.trim() !== '')}
                                />
                              </td>
                              <td className="px-3 py-2 text-right">
                                <input
                                  type="text"
                                  value={row.credit}
                                  placeholder="0.00"
                                  onChange={(e) => {
                                    const newRows = [...manualCategorizeRows];
                                    newRows[index].credit = e.target.value;
                                    setManualCategorizeRows(newRows);
                                  }}
                                  className="w-full h-8 rounded-[4px] border-none bg-transparent text-[var(--color-text-primary)] px-2 text-right outline-none focus:ring-1 focus:ring-[var(--color-border-strong)] disabled:text-[var(--color-text-secondary)] disabled:opacity-50"
                                  disabled={index === 0 || (!!row.debit && row.debit.trim() !== '')}
                                />
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-subtle)] text-[var(--color-text-primary)]">
                            <td className="px-3 py-2 border-r border-[var(--color-border-subtle)] font-medium">
                              TOTAL
                            </td>
                            <td className="px-3 py-2 text-right border-r border-[var(--color-border-subtle)] font-medium">
                              {manualTotalDebit > 0 ? `₹${manualTotalDebit.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-"}
                            </td>
                            <td className="px-3 py-2 text-right font-medium">
                              {manualTotalCredit > 0 ? `₹${manualTotalCredit.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-"}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    
                    <div className="mt-4 flex justify-between">
                      <Button 
                        variant="outline" 
                        className="text-[13px] h-8 border-[var(--color-border-subtle)] text-[var(--color-text-primary)]"
                        onClick={() => {
                          setManualCategorizeRows([...manualCategorizeRows, { id: `row-${Date.now()}`, ledger: "", debit: "", credit: "" }]);
                        }}
                      >
                        <Plus size={14} className="mr-2" />
                        Add Row
                      </Button>
                    </div>

                    <div className="mt-6">
                      <textarea 
                        placeholder="Enter narration (optional)"
                        value={manualCategorizeNarration}
                        onChange={(e) => setManualCategorizeNarration(e.target.value)}
                        className="w-full min-h-[80px] p-3 rounded-[4px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] text-[13px] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)] resize-none"
                      />
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="flex-shrink-0 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] p-4 z-10 sticky bottom-0">
              {unmatchedActiveTab === "Categorize Manually" ? (() => {
                const manualTotalDebit = manualCategorizeRows.reduce((acc, row) => acc + parseAmount(row.debit), 0);
                const manualTotalCredit = manualCategorizeRows.reduce((acc, row) => acc + parseAmount(row.credit), 0);
                const isConfirmEnabled = manualTotalDebit > 0 && Math.abs(manualTotalDebit - manualTotalCredit) < 0.01;
                
                return (
                  <div className="flex justify-end gap-3 w-full">
                    <Button
                      variant="outline"
                      onClick={() => setUnmatchedActiveTab("Possible Matches")}
                      className="h-8 px-4 text-[13px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]"
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="h-8 px-4 text-[13px] bg-green-600 hover:bg-green-700 text-white border-green-600 disabled:opacity-50"
                      disabled={!isConfirmEnabled}
                      onClick={() => {
                        setConfirmedManualCategorizeRows(manualCategorizeRows);
                        setIsManualMatchCompleted(true);
                        setIsManualBalancingEntryCompleted(true);
                        const row2 = manualCategorizeRows.find(r => r.id === "row-2");
                        onManualMatchCompleted?.(transactionId, [], true, row2?.ledger || DUMMY_LEDGERS[0]);
                      }}
                    >
                      Confirm
                    </Button>
                  </div>
                );
              })() : selectedUnmatchedInvoices.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {pendingDifference !== 0 && (
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[13px] font-medium text-[var(--color-text-primary)] underline cursor-pointer decoration-[var(--color-border-subtle)] underline-offset-4"
                        onClick={() => setIsSlideUpPanelOpen(true)}
                      >
                        Create New Transaction
                      </span>
                      <span className="text-[13px] text-[var(--color-text-secondary)] font-medium">
                        Pending: {pendingDifference < 0 ? "-" : ""}₹
                        {Math.abs(pendingDifference).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  )}
                  {pendingDifference === 0 && (
                    <div className="flex items-center justify-end">
                      <span className="text-[13px] text-green-600 font-medium">
                        Pending: ₹0.00
                      </span>
                    </div>
                  )}
                  <div className="flex justify-end gap-3">
                    <Button
                      variant="outline"
                      className="h-8 px-4 text-[13px] border-[var(--color-border-subtle)]"
                      onClick={() => setSelectedUnmatchedInvoices([])}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="h-8 px-4 text-[13px] bg-green-600 hover:bg-green-700 text-white border-green-600 disabled:opacity-50"
                      disabled={rawPendingDifference !== 0}
                      onClick={() => {
                        setIsManualMatchCompleted(true);
                        setIsManualBalancingEntryCompleted(false);
                        onManualMatchCompleted?.(transactionId, selectedUnmatchedInvoices, false, null);
                      }}
                    >
                      Match
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>

            {/* NESTED SLIDE-UP PANEL FOR CREATE NEW TRANSACTION */}
            {isSlideUpPanelOpen && (
              <div className="absolute inset-0 bg-[var(--color-bg-primary)] z-50 flex flex-col animate-in slide-in-from-bottom-full duration-300">
                <div className="flex-shrink-0 border-b border-[var(--color-border-subtle)] p-4 flex items-center justify-between sticky top-0 bg-[var(--color-bg-primary)] z-10">
                  <h3 className="text-[16px] font-medium text-[var(--color-text-primary)]">
                    Journal Entry
                  </h3>
                  <button
                    onClick={() => setIsSlideUpPanelOpen(false)}
                    className="h-7 w-7 flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] rounded-md transition-colors"
                  >
                    <X size={18} strokeWidth={1.5} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                  {/* Journal Entry View */}
                  <div className="border border-[var(--color-border-subtle)] rounded-[8px] bg-[var(--color-bg-secondary)] overflow-hidden text-[13px]">
                    <table className="w-full text-left">
                      <thead className="bg-[#f4f4f5] border-b border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]">
                        <tr>
                          <th className="px-4 py-2 font-medium">Account</th>
                          <th className="px-4 py-2 font-medium text-right w-24">
                            Debit
                          </th>
                          <th className="px-4 py-2 font-medium text-right w-24">
                            Credit
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]">
                        {rawPendingDifference > 0 ? (
                          <>
                            <tr>
                              <td className="px-4 py-3">
                                {bankName || transaction.ledger || "Bank A/c"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.credit && transaction.credit !== "-"
                                  ? `₹${unmatchedTransAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.debit &&
                                transaction.debit !== "-"
                                  ? `₹${unmatchedTransAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                            </tr>
                            <tr>
                              <td className="px-4 py-3">
                                {UNMATCHED_DUMMY_INVOICES.filter((inv) =>
                                  selectedUnmatchedInvoices.includes(inv.id),
                                )
                                  .map((inv) => `${inv.party} A/c`)
                                  .filter(
                                    (value, index, self) =>
                                      self.indexOf(value) === index,
                                  )
                                  .join(", ") || "Party A/c"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.debit &&
                                transaction.debit !== "-"
                                  ? `₹${selectedInvoicesTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.credit && transaction.credit !== "-"
                                  ? `₹${selectedInvoicesTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                            </tr>
                            <tr>
                              <td className="px-4 py-3">
                                <select 
                                  className="w-full h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[12px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)]"
                                  value={selectedPreviewLedger || ""}
                                  onChange={(e) => setSelectedPreviewLedger(e.target.value)}
                                >
                                  <option value="">
                                    Select Ledger Account...
                                  </option>
                                  {DUMMY_LEDGERS.map((ledger) => (
                                    <option key={ledger} value={ledger}>
                                      {ledger}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.debit &&
                                transaction.debit !== "-"
                                  ? `₹${Math.abs(rawPendingDifference).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.credit && transaction.credit !== "-"
                                  ? `₹${Math.abs(rawPendingDifference).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                            </tr>
                          </>
                        ) : (
                          <>
                            <tr>
                              <td className="px-4 py-3">
                                {bankName || transaction.ledger || "Bank A/c"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.credit && transaction.credit !== "-"
                                  ? `₹${unmatchedTransAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.debit &&
                                transaction.debit !== "-"
                                  ? `₹${unmatchedTransAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                            </tr>
                            <tr>
                              <td className="px-4 py-3">
                                <select 
                                  className="w-full h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[12px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)]"
                                  value={selectedPreviewLedger || ""}
                                  onChange={(e) => setSelectedPreviewLedger(e.target.value)}
                                >
                                  <option value="">
                                    Select Ledger Account...
                                  </option>
                                  {DUMMY_LEDGERS.map((ledger) => (
                                    <option key={ledger} value={ledger}>
                                      {ledger}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.credit && transaction.credit !== "-"
                                  ? `₹${Math.abs(rawPendingDifference).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.debit &&
                                transaction.debit !== "-"
                                  ? `₹${Math.abs(rawPendingDifference).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                            </tr>
                            <tr>
                              <td className="px-4 py-3">
                                {UNMATCHED_DUMMY_INVOICES.filter((inv) =>
                                  selectedUnmatchedInvoices.includes(inv.id),
                                )
                                  .map((inv) => `${inv.party} A/c`)
                                  .filter(
                                    (value, index, self) =>
                                      self.indexOf(value) === index,
                                  )
                                  .join(", ") || "Party A/c"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.debit &&
                                transaction.debit !== "-"
                                  ? `₹${selectedInvoicesTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {transaction.credit && transaction.credit !== "-"
                                  ? `₹${selectedInvoicesTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                  : "-"}
                              </td>
                            </tr>
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button
                      variant="outline"
                      className="border-[var(--color-border-subtle)] text-[13px] gap-2 h-8"
                      onClick={() => {
                        setTargetUploadAction("unmatchedSlideUp");
                        setUploadState("idle");
                        setIsUploadModalOpen(true);
                      }}
                    >
                      <UploadCloud size={14} />
                      Upload Invoice for Remaining Transaction
                    </Button>
                  </div>
                  <div className="pt-4 flex justify-between items-center border-t border-[var(--color-border-subtle)] mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setIsSlideUpPanelOpen(false)}
                      className="h-8 text-[13px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]"
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="h-8 px-4 text-[13px] bg-green-600 hover:bg-green-700 text-white border-green-600 disabled:opacity-50"
                      disabled={rawPendingDifference !== 0 && !selectedPreviewLedger}
                      onClick={() => {
                        setIsManualMatchCompleted(true);
                        const isBalanced = rawPendingDifference !== 0;
                        setIsManualBalancingEntryCompleted(isBalanced);
                        onManualMatchCompleted?.(transactionId, selectedUnmatchedInvoices, isBalanced, selectedPreviewLedger);
                        setIsSlideUpPanelOpen(false);
                      }}
                    >
                      Match
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Removed Slide Up Panel code */}
          </>
        ) : (
          <>
            {/* DETAILS TAB */}
            <div
              className={`flex-1 overflow-y-auto no-scrollbar p-6 ${activeTab === "Details" ? "block animate-in fade-in duration-200" : "hidden"}`}
            >
              <div className="space-y-8">
                {/* AI Suggestions / Matching for "For Review" */}
                {transaction.category === null && (
                  <div className="border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] rounded-[4px] p-4">
                    <div className="flex items-center gap-2 mb-3 text-[var(--color-text-primary)] font-medium text-[13px]">
                      <BrainCircuit size={16} strokeWidth={1.5} />
                      <span>AI Match Analysis</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-[var(--color-bg-primary)] p-3 rounded-[4px] border border-[var(--color-border-subtle)] shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-[4px] bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-text-secondary)]">
                            <FileText size={16} strokeWidth={1.5} />
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-[var(--color-text-primary)]">
                              System Analysis
                            </p>
                            <p className="text-[12px] text-[var(--color-text-tertiary)]">
                              {transaction.counterparty &&
                              transaction.counterparty !== "-"
                                ? transaction.counterparty
                                : "Match"}{" "}
                              •{" "}
                              {transaction.debit && transaction.debit !== "-"
                                ? transaction.debit
                                : transaction.credit}
                            </p>
                            {isManualMatchCompleted && transaction.aiStatus === "Uncategorized" ? (
                              <p className="text-[12px] text-[var(--color-text-secondary)] mt-1">
                                Matched manually by user
                              </p>
                            ) : (transaction as any).remark && (
                              <p className="text-[12px] text-[var(--color-text-secondary)] mt-1">
                                {(transaction as any).remark}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-[14px] font-semibold text-[var(--color-text-primary)] mb-1">
                            {isManualMatchCompleted && transaction.aiStatus === "Uncategorized"
                              ? "-"
                              : (transaction as any).confidence || "0%"}
                          </span>
                          <div
                            className={`text-[11px] px-1.5 py-0.5 rounded-[4px] border whitespace-nowrap ${
                              isManualMatchCompleted && transaction.aiStatus === "Uncategorized"
                                ? "bg-blue-50 text-blue-700 border-blue-200 font-medium"
                                : getUncatStatusDisplay((transaction as any).aiStatus).colorClass
                            }`}
                          >
                            {isManualMatchCompleted && transaction.aiStatus === "Uncategorized"
                              ? "Manually Matched"
                              : getUncatStatusDisplay(
                                  (transaction as any).aiStatus,
                                ).text}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Amount & Basic Info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2
                      className={`text-[32px] font-medium tabular-nums leading-none ${transaction.debit && transaction.debit !== "-" ? "text-red-600" : "text-green-600"}`}
                    >
                      {transaction.debit && transaction.debit !== "-"
                        ? transaction.debit
                        : transaction.credit}
                    </h2>
                    <p className="text-[14px] text-[var(--color-text-secondary)] mt-1.5">
                      on {transaction.date}
                    </p>
                    <p className="text-[15px] text-[var(--color-text-primary)] mt-0.5">
                      {transaction.category || transaction.type || "-"}
                    </p>
                  </div>
                  <Badge variant={statusInfo.variant} className="mt-1">
                    {statusInfo.label}
                  </Badge>
                </div>

                <>
                  <div className="h-px bg-[var(--color-border-subtle)] my-4" />
                  <div className="flex flex-col gap-4">
                    <div>
                      <p className="text-[12px] text-[var(--color-text-tertiary)] uppercase tracking-[0.06em] mb-1">
                        {transaction.type === "Salary"
                          ? "Employee Ledger"
                          : transaction.credit && transaction.credit !== "-"
                            ? "Customer / Income Ledger"
                            : "Vendor / Expense Ledger"}
                      </p>
                      {transaction.category === null && !(isManualMatchCompleted && transaction.aiStatus === "Uncategorized") ? (
                        <select
                          className="w-full h-8 mt-1 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-border-strong)] transition-colors"
                          value={
                            selectedPreviewLedger ||
                            getLedgerName(transaction.counterparty)
                          }
                          onChange={(e) =>
                            setSelectedPreviewLedger(e.target.value)
                          }
                        >
                          <option
                            value={getLedgerName(transaction.counterparty)}
                          >
                            {getLedgerName(transaction.counterparty)}
                          </option>
                          {Array.from(new Set(Object.values(LEDGER_MAPPING)))
                            .filter(
                              (name) =>
                                name !==
                                getLedgerName(transaction.counterparty),
                            )
                            .map((name) => (
                              <option key={name} value={name}>
                                {name}
                              </option>
                            ))}
                        </select>
                      ) : (
                        <div className={isManualMatchCompleted && transaction.aiStatus === "Uncategorized" ? "text-[14px] text-[var(--color-text-primary)] leading-relaxed" : "text-[14px] text-blue-600 hover:underline cursor-pointer"}>
                          {(() => {
                            if (isManualMatchCompleted && transaction.aiStatus === "Uncategorized") {
                              if (confirmedManualCategorizeRows && confirmedManualCategorizeRows.length > 0) {
                                // Skip index 0 which is bank
                                const ledgers = confirmedManualCategorizeRows.slice(1).map(r => r.ledger).filter(Boolean);
                                return (
                                  <div className="flex flex-col gap-1">
                                    {ledgers.map((l, i) => (
                                      <div key={i}>{i === 0 ? "" : "* "}{l}</div>
                                    ))}
                                  </div>
                                );
                              }

                              const matchedOnes = UNMATCHED_DUMMY_INVOICES.filter((inv) =>
                                selectedUnmatchedInvoices.includes(inv.id),
                              );

                              let ledgers: string[] = [];
                              
                              matchedOnes.forEach(inv => {
                                ledgers.push(`${inv.party} A/c`);
                              });

                              if (matchedOnes.length > 0 && isManualBalancingEntryCompleted && rawPendingDifference !== 0) {
                                ledgers.push(`* ${selectedPreviewLedger || getLedgerName(transaction.counterparty)}`);
                              } else if (matchedOnes.length === 0) {
                                ledgers.push(selectedPreviewLedger || getLedgerName(transaction.counterparty));
                              }
                              
                              return ledgers.map((l, i) => <div key={i}>{l}</div>);
                            } else {
                              return <div>{transaction.ledger || getLedgerName(transaction.counterparty)}</div>;
                            }
                          })()}
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-[12px] text-[var(--color-text-tertiary)] uppercase tracking-[0.06em] mb-1">
                        {transaction.credit && transaction.credit !== "-"
                          ? "Received Via"
                          : "Paid Via"}
                      </p>
                      <p className="text-[14px] text-[var(--color-text-primary)]">
                        {bankName || transaction.ledger || "-"}
                      </p>
                    </div>
                  </div>
                  <div className="h-px bg-[var(--color-border-subtle)] my-4" />
                  {transaction.category === null && (finalInvoiceRows.length > 0 || statusInfo.variant === "manually-matched" || statusInfo.variant === "info") && (
                    <div className="mb-4">
                      <div className="border border-[var(--color-border-subtle)] rounded-[4px] bg-[var(--color-bg-primary)] overflow-hidden">
                        <table className="w-full text-left text-[12px]">
                          <thead className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]">
                            {(() => {
                              const isReceipt =
                                transaction.credit &&
                                transaction.credit !== "-";
                              
                              const hasAdvance = finalInvoiceRows.some(
                                (inv) => inv.remainingType === "Advance",
                              );

                              return (
                                <tr>
                                  <th className="px-3 py-2 font-medium whitespace-nowrap">
                                    Invoice Details
                                  </th>
                                  <th className="px-3 py-2 font-medium whitespace-nowrap text-right">
                                    {isReceipt ? "Receivable" : "Payable"}
                                  </th>
                                  <th className="px-3 py-2 font-medium whitespace-nowrap text-right">
                                    {isReceipt ? "Receipt" : "Payment"}
                                  </th>
                                  <th className="px-3 py-2 font-medium whitespace-nowrap text-right">
                                    {hasAdvance ? "Advance" : "Remaining"}
                                  </th>
                                </tr>
                              );
                            })()}
                          </thead>
                          <tbody className="divide-y divide-[var(--color-border-subtle)]">
                            {(() => {
                              if (finalInvoiceRows.length === 0) {
                                return (
                                  <tr>
                                    <td
                                      colSpan={4}
                                      className="px-3 py-4 text-center text-[var(--color-text-tertiary)] italic"
                                    >
                                      No Invoice Found
                                    </td>
                                  </tr>
                                );
                              }
                              return finalInvoiceRows.map((inv, idx) => (
                                <tr
                                  key={idx}
                                  className={
                                    inv.isTotal
                                      ? "bg-[var(--color-bg-secondary)] font-medium"
                                      : ""
                                  }
                                >
                                  <td className="px-3 py-2 whitespace-nowrap text-[var(--color-text-primary)]">
                                    {inv.invoice !== "Total row"
                                      ? inv.invoice
                                      : "Total"}
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap text-right">
                                    <span
                                      className={
                                        inv.isTotal
                                          ? "text-[var(--color-text-primary)]"
                                          : "text-[var(--color-text-secondary)]"
                                      }
                                    >
                                      {inv.payable}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap text-right">
                                    <span
                                      className={
                                        inv.isTotal
                                          ? "text-[var(--color-text-primary)]"
                                          : "text-[var(--color-text-secondary)]"
                                      }
                                    >
                                      {inv.payment}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap text-right">
                                    <span
                                      className={
                                        inv.isTotal
                                          ? "text-[var(--color-text-primary)]"
                                          : inv.remaining !== "₹0"
                                            ? "text-[var(--color-status-danger-text)] font-medium"
                                            : "text-[var(--color-text-secondary)]"
                                      }
                                    >
                                      {inv.remaining}
                                    </span>
                                  </td>
                                </tr>
                              ));
                            })()}
                          </tbody>
                        </table>
                      </div>
                      <div className="h-px bg-[var(--color-border-subtle)] my-3" />
                      <div className="text-[12px] text-[var(--color-text-secondary)] px-1 whitespace-normal break-words leading-relaxed">
                        {transaction.desc}
                        {transaction.subId ? (
                          <span className="ml-1">{transaction.subId}</span>
                        ) : null}
                      </div>
                      <div className="h-px bg-[var(--color-border-subtle)] mt-3" />
                    </div>
                  )}
                </>

                {transaction.category !== null && (
                  <div className="text-[13px]">
                    <p className="text-[12px] text-[var(--color-text-tertiary)] uppercase tracking-[0.06em] mb-1">
                      Bank Description
                    </p>
                    <div className="font-mono text-[12px] text-[var(--color-text-primary)] bg-[var(--color-bg-secondary)] p-2 rounded-[4px] border border-[var(--color-border-subtle)] whitespace-normal break-words leading-relaxed overflow-hidden">
                      {transaction.desc}
                      {transaction.subId ? (
                        <span className="text-[var(--color-text-tertiary)] ml-1">
                          {transaction.subId}
                        </span>
                      ) : null}
                    </div>
                  </div>
                )}

                {transaction.category !== null && (
                  <div className="border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] rounded-[4px] p-4">
                    <div className="flex items-center gap-2 mb-3 text-[var(--color-text-primary)] font-medium text-[13px]">
                      <BrainCircuit size={16} strokeWidth={1.5} />
                      <span>AI Match Analysis</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-[var(--color-bg-primary)] p-3 rounded-[4px] border border-[var(--color-border-subtle)] shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-[4px] bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-text-secondary)]">
                            <FileText size={16} strokeWidth={1.5} />
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-[var(--color-text-primary)]">
                              System Analysis
                            </p>
                            <p className="text-[12px] text-[var(--color-text-tertiary)]">
                              {transaction.counterparty &&
                              transaction.counterparty !== "-"
                                ? transaction.counterparty
                                : "Match"}{" "}
                              •{" "}
                              {transaction.debit && transaction.debit !== "-"
                                ? transaction.debit
                                : transaction.credit}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <Badge variant="info" className="mb-1">
                            99% Match
                          </Badge>
                          <span className="text-[11px] text-[var(--color-text-tertiary)]">
                            Exact amount
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Journal Entry Preview */}
                <div>
                  <h4 className="text-[13px] font-medium text-[var(--color-text-primary)] mb-3">
                    Journal Entry Preview
                  </h4>
                  <div className="border border-[var(--color-border-subtle)] rounded-[4px] bg-[var(--color-bg-primary)] overflow-hidden">
                    <table className="w-full text-left text-[12px]">
                      <thead className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]">
                        <tr>
                          <th className="px-3 py-2 font-medium w-full">
                            Account
                          </th>
                          <th className="px-3 py-2 font-medium whitespace-nowrap text-right w-px">
                            Debit
                          </th>
                          <th className="px-3 py-2 font-medium whitespace-nowrap text-right w-px">
                            Credit
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-border-subtle)]">
                        {(() => {
                          if (confirmedManualCategorizeRows && confirmedManualCategorizeRows.length > 0) {
                            return (
                              <>
                                {confirmedManualCategorizeRows.map((row, idx) => (
                                  <tr key={`confirmed-${idx}`}>
                                    <td className="px-3 py-2 text-[var(--color-text-primary)]">
                                      {row.ledger || "Party A/c"}
                                    </td>
                                    <td className="px-3 py-2 text-[var(--color-text-primary)] text-right whitespace-nowrap">
                                      {row.debit && row.debit.trim() !== '' ? `₹${parseFloat(row.debit).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-"}
                                    </td>
                                    <td className="px-3 py-2 text-[var(--color-text-primary)] text-right whitespace-nowrap">
                                      {row.credit && row.credit.trim() !== '' ? `₹${parseFloat(row.credit).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-"}
                                    </td>
                                  </tr>
                                ))}
                              </>
                            );
                          }

                          const amount =
                            transaction.debit && transaction.debit !== "-"
                              ? transaction.debit
                              : transaction.credit;
                          const isDeposit =
                            transaction.credit && transaction.credit !== "-";
                          const bankAccount = bankName || "Bank A/c";

                          const formatAmt = (num: number) => {
                            if (num === 0) return "-";
                            const [intPart, decPart] = num.toFixed(2).split(".");
                            const formattedInt = parseInt(intPart, 10).toLocaleString('en-IN');
                            return `${formattedInt}.${decPart}`;
                          };

                          let ledgerEntries: { ledger: string; amountStr: string }[] = [];

                          if (isManualMatchCompleted && transaction.aiStatus === "Uncategorized") {
                            const matchedOnes = UNMATCHED_DUMMY_INVOICES.filter((inv) =>
                              selectedUnmatchedInvoices.includes(inv.id),
                            );

                            matchedOnes.forEach(inv => {
                              ledgerEntries.push({
                                ledger: `${inv.party} A/c`,
                                amountStr: formatAmt(inv.amount)
                              });
                            });

                            if (matchedOnes.length > 0 && isManualBalancingEntryCompleted && rawPendingDifference !== 0) {
                              ledgerEntries.push({
                                ledger: selectedPreviewLedger || getLedgerName(transaction.counterparty),
                                amountStr: formatAmt(Math.abs(rawPendingDifference))
                              });
                            } else if (matchedOnes.length === 0) {
                              ledgerEntries.push({
                                ledger: selectedPreviewLedger || getLedgerName(transaction.counterparty),
                                amountStr: amount
                              });
                            }
                          } else {
                            const activeLedger = transaction.category === null
                                ? selectedPreviewLedger || getLedgerName(transaction.counterparty)
                                : transaction.ledger || getLedgerName(transaction.counterparty);
                            ledgerEntries.push({
                              ledger: activeLedger,
                              amountStr: amount
                            });
                          }

                          return !isDeposit ? (
                            <>
                              {ledgerEntries.map((entry, idx) => (
                                <tr key={`ledger-${idx}`}>
                                  <td className="px-3 py-2 text-[var(--color-text-primary)]">
                                    {entry.ledger}
                                  </td>
                                  <td className="px-3 py-2 text-[var(--color-text-primary)] text-right whitespace-nowrap">
                                    {entry.amountStr}
                                  </td>
                                  <td className="px-3 py-2 text-[var(--color-text-secondary)] text-right whitespace-nowrap">
                                    -
                                  </td>
                                </tr>
                              ))}
                              <tr>
                                <td className="px-3 py-2 text-[var(--color-text-primary)]">
                                  {bankAccount}
                                </td>
                                <td className="px-3 py-2 text-[var(--color-text-secondary)] text-right whitespace-nowrap">
                                  -
                                </td>
                                <td className="px-3 py-2 text-[var(--color-text-primary)] text-right whitespace-nowrap">
                                  {amount}
                                </td>
                              </tr>
                            </>
                          ) : (
                            <>
                              <tr>
                                <td className="px-3 py-2 text-[var(--color-text-primary)]">
                                  {bankAccount}
                                </td>
                                <td className="px-3 py-2 text-[var(--color-text-primary)] text-right whitespace-nowrap">
                                  {amount}
                                </td>
                                <td className="px-3 py-2 text-[var(--color-text-secondary)] text-right whitespace-nowrap">
                                  -
                                </td>
                              </tr>
                              {ledgerEntries.map((entry, idx) => (
                                <tr key={`ledger-${idx}`}>
                                  <td className="px-3 py-2 text-[var(--color-text-primary)]">
                                    {entry.ledger}
                                  </td>
                                  <td className="px-3 py-2 text-[var(--color-text-secondary)] text-right whitespace-nowrap">
                                    -
                                  </td>
                                  <td className="px-3 py-2 text-[var(--color-text-primary)] text-right whitespace-nowrap">
                                    {entry.amountStr}
                                  </td>
                                </tr>
                              ))}
                            </>
                          );
                        })()}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Attachments */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[13px] font-medium text-[var(--color-text-primary)]">
                      Attachments
                    </h4>
                    <button
                      className="text-[12px] text-[var(--color-status-info-text)] hover:underline font-medium"
                      onClick={() => {
                        setTargetUploadAction("detail");
                        setUploadState("idle");
                        setPendingUploadInfo(
                          getNextPdfNameAndInvoice(localAttachments.length),
                        );
                        setIsUploadModalOpen(true);
                      }}
                    >
                      Upload Invoice
                    </button>
                  </div>
                  {(() => {
                    const allAttachments = [
                      ...(transaction.attachments
                        ? transaction.attachments.map((a: string) => ({
                            name: a,
                            date: "Attached document",
                            isLocal: false,
                          }))
                        : []),
                      ...localAttachments.map((a) => ({
                        name: a.name,
                        date: a.date,
                        isLocal: true,
                      })),
                    ];

                    return allAttachments.length > 0 ? (
                      <div className="space-y-2">
                        {allAttachments.map((attachment, i: number) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-3 border border-[var(--color-border-subtle)] rounded-[4px] bg-[var(--color-bg-primary)] hover:bg-[var(--color-bg-hover)] cursor-pointer transition-colors group"
                          >
                            <div className="w-10 h-10 rounded-[4px] bg-[var(--color-bg-secondary)] flex items-center justify-center text-[var(--color-text-secondary)]">
                              <Paperclip size={18} strokeWidth={1.5} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[13px] font-medium text-[var(--color-text-primary)] truncate">
                                {attachment.name}
                              </p>
                              <p className="text-[12px] text-[var(--color-text-tertiary)]">
                                {attachment.date}
                              </p>
                            </div>
                            {attachment.isLocal && (
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 pr-2">
                                <button className="text-[12px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                                  View
                                </button>
                                <button
                                  className="text-[12px] font-medium text-red-500 hover:text-red-600"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setLocalAttachments(
                                      localAttachments.filter(
                                        (a) => a.name !== attachment.name,
                                      ),
                                    );
                                  }}
                                >
                                  Remove
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-[13px] text-[var(--color-text-tertiary)] italic p-3 border border-dashed border-[var(--color-border-subtle)] rounded-[4px] text-center">
                        No attachments
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* AUDIT TRAIL TAB */}
            <div
              className={`flex-1 overflow-y-auto no-scrollbar p-6 ${activeTab === "Audit Trail" ? "block animate-in fade-in duration-200" : "hidden"}`}
            >
              {auditLogs.length > 0 ? (
                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-[var(--color-border-subtle)] pb-8">
                  {auditLogs.map((log, i) => (
                    <div
                      key={log.id}
                      className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active ${i !== auditLogs.length - 1 ? "mb-8" : ""}`}
                    >
                      <div
                        className={`flex items-center justify-center w-2 h-2 rounded-full ${log.color} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ring-4 ring-[var(--color-bg-primary)]`}
                      ></div>
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)]">
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-medium text-[var(--color-text-primary)] text-[13px]">
                            {log.title}
                          </div>
                          <time className="text-[11px] text-[var(--color-text-tertiary)]">
                            {log.time}
                          </time>
                        </div>
                        <div className="text-[12px] text-[var(--color-text-secondary)] mt-1 flex items-center gap-1.5 flex-wrap">
                          {log.details}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-[var(--color-text-secondary)]">
                  <Clock
                    size={24}
                    className="mb-3 text-[var(--color-text-tertiary)]"
                    strokeWidth={1.5}
                  />
                  <p className="text-[13px]">No activity recorded yet</p>
                </div>
              )}
            </div>

            <div
              className={`p-4 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] flex items-center gap-3 flex-shrink-0 z-10 ${isManualMatchCompleted ? "justify-between" : "justify-end"}`}
            >
              {isManualMatchCompleted && (
                <Button
                  variant="outline"
                  className="h-8 text-[13px] text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                  onClick={() => {
                    setIsManualMatchCompleted(false);
                    setIsManualBalancingEntryCompleted(false);
                    setIsSlideUpPanelOpen(false);
                    setSelectedUnmatchedInvoices([]);
                    setConfirmedManualCategorizeRows(null);
                    onUnmatchCompleted?.(transactionId);
                  }}
                >
                  Unmatch Transaction
                </Button>
              )}
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="h-8 text-[13px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]"
                >
                  Cancel
                </Button>
                <Button
                  className="h-8 text-[13px] bg-[var(--color-text-primary)] hover:bg-[var(--color-text-primary)]/90 text-[var(--color-bg-primary)]"
                  onClick={() => {
                    onSaveAndApprove?.(transactionId);
                    onClose();
                  }}
                >
                  Save and Approve
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Upload Invoice Modal */}
      {isUploadModalOpen && (
        <div className="absolute inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-[var(--color-bg-primary)] w-[400px] rounded-[8px] border border-[var(--color-border-subtle)] shadow-xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-4 py-3 border-b border-[var(--color-border-subtle)] flex items-center justify-between">
              <h3 className="text-[14px] font-medium text-[var(--color-text-primary)]">
                Upload Invoice
              </h3>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-4 flex flex-col">
              {uploadState === "idle" && (
                <div
                  className="w-full py-8 border-2 border-dashed border-[var(--color-border-subtle)] rounded-[6px] flex flex-col items-center justify-center hover:bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-strong)] transition-all cursor-pointer group"
                  onClick={() => {
                    setUploadState("uploading");
                    setTimeout(() => setUploadState("uploaded"), 1500);
                  }}
                >
                  <div className="w-10 h-10 rounded-full bg-[var(--color-bg-secondary)] group-hover:bg-[var(--color-bg-primary)] flex items-center justify-center mb-3">
                    <UploadCloud
                      size={20}
                      className="text-[var(--color-text-secondary)]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <p className="text-[13px] font-medium text-[var(--color-text-primary)]">
                    Click to upload invoice
                  </p>
                  <p className="text-[12px] text-[var(--color-text-tertiary)] mt-1">
                    PDF, JPG or PNG (max. 10MB)
                  </p>
                </div>
              )}

              {uploadState === "uploading" && (
                <div className="w-full py-8 border border-[var(--color-border-subtle)] rounded-[6px] flex flex-col items-center justify-center bg-[var(--color-bg-secondary)]">
                  <div className="w-6 h-6 border-2 border-[var(--color-text-tertiary)] border-t-[var(--color-text-primary)] rounded-full animate-spin mb-3"></div>
                  <p className="text-[13px] text-[var(--color-text-secondary)]">
                    Uploading document...
                  </p>
                </div>
              )}

              {uploadState === "uploaded" && (
                <>
                  <div className="w-full p-3 border border-green-200 bg-green-50 rounded-[6px] flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex flex-shrink-0 items-center justify-center text-green-600">
                      <FileText size={16} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-green-800 truncate">
                        {pendingUploadInfo?.pdfName ||
                          "invoice_placeholder.pdf"}
                      </p>
                      <p className="text-[11px] text-green-600">
                        142 KB • Uploaded successfully
                      </p>
                    </div>
                    <button
                      className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] p-1"
                      onClick={() => {
                        setUploadState("idle");
                        setRecordInvoiceOption(false);
                        setRecordTransactionOnlyOption(false);
                      }}
                    >
                      <X size={14} strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="space-y-3 mt-2">
                    <p className="text-[12px] font-medium text-[var(--color-text-secondary)] mb-1">
                      Select an action <span className="text-red-500">*</span>
                    </p>

                    <label className="flex items-start gap-2.5 cursor-pointer group">
                      <div className="mt-0.5">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded-[3px] border-[var(--color-border-strong)] text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)]"
                          checked={recordInvoiceOption}
                          onChange={(e) => {
                            setRecordInvoiceOption(e.target.checked);
                            if (e.target.checked)
                              setRecordTransactionOnlyOption(false);
                          }}
                        />
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-[var(--color-text-primary)] group-hover:text-black">
                          Record Invoice
                        </p>
                        <p className="text-[12px] text-[var(--color-text-tertiary)] leading-snug mt-0.5">
                          Record the full invoice in books and link this
                          transaction
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-2.5 cursor-pointer group">
                      <div className="mt-0.5">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded-[3px] border-[var(--color-border-strong)] text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)]"
                          checked={recordTransactionOnlyOption}
                          onChange={(e) => {
                            setRecordTransactionOnlyOption(e.target.checked);
                            if (e.target.checked) setRecordInvoiceOption(false);
                          }}
                        />
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-[var(--color-text-primary)] group-hover:text-black">
                          Record This Transaction Only
                        </p>
                        <p className="text-[12px] text-[var(--color-text-tertiary)] leading-snug mt-0.5">
                          Attach the file directly to bank payment without
                          generating an itemized bill
                        </p>
                      </div>
                    </label>
                  </div>
                </>
              )}
            </div>

            <div className="p-3 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] flex items-center justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setIsUploadModalOpen(false)}
                className="h-7 text-[12px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)]"
              >
                Cancel
              </Button>
              <Button
                className="h-7 text-[12px] bg-[var(--color-text-primary)] hover:bg-[var(--color-text-primary)]/90 text-[var(--color-bg-primary)] disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={
                  uploadState !== "uploaded" ||
                  (!recordInvoiceOption && !recordTransactionOnlyOption)
                }
                onClick={() => {
                  setIsUploadModalOpen(false);

                  if (targetUploadAction === "unmatchedSlideUp") {
                    setIsManualBalancingEntryCompleted(true);
                    setIsSlideUpPanelOpen(false);
                  } else {
                    if (pendingUploadInfo) {
                      setLocalAttachments([
                        ...localAttachments,
                        {
                          name: pendingUploadInfo.pdfName,
                          date: "Uploaded just now",
                        },
                      ]);
                      if (pendingUploadInfo.isDummy) {
                        const amount =
                          transaction.debit && transaction.debit !== "-"
                            ? transaction.debit
                            : transaction.credit;
                        const isPayment =
                          transaction.debit && transaction.debit !== "-";

                        setLocalInvoices([
                          ...localInvoices,
                          {
                            invoice: pendingUploadInfo.invoiceRefName,
                            payableType: isPayment ? "Payable" : "Receivable",
                            payable:
                              amount && amount !== "-" ? amount : "₹12,000",
                            paymentType: isPayment ? "Payment" : "Receipt",
                            payment:
                              amount && amount !== "-" ? amount : "₹12,000",
                            remainingType: "Remaining",
                            remaining: "₹0",
                          },
                        ]);
                      }
                    }
                  }
                }}
              >
                Proceed
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
