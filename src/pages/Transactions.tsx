import React, { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Paperclip,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Calendar,
  Type,
  DollarSign,
  User,
  Tag,
  FileText,
  Activity,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import * as Tooltip from "@radix-ui/react-tooltip";
import { TransactionDetailPanel } from "./TransactionDetailPanel";
import { DateRangePicker } from "../components/DateRangePicker";

const summaryData = [
  { label: "Total Transactions", value: "1,248", subtext: "₹4.2M Volume" },
  {
    label: "Matched",
    value: "1,127",
    subtext: "90% Match Rate",
    color: "text-green-600",
  },
  {
    label: "Unmatched",
    value: "121",
    subtext: "Action Required",
    color: "text-red-600",
  },
];

export type Transaction = {
  id: string;
  date: string;
  desc: string;
  subId: string;
  debit: string;
  credit: string;
  balance: string;
  counterparty: string;
  category: string | null;
  attachments: string[];
  categoryColor?: string;
  ledger?: string;
  status?: string;
  type?: string;
  aiStatus?: string;
  confidence?: string;
  remark?: string;
};

export const transactions: Transaction[] = [
  {
    id: "UNCAT-001",
    date: "01-01-2023",
    desc: "*NEFT/CR/336733038273/Payment from Vishal fertilizer/SBIN00",
    subId: "",
    debit: "-",
    credit: "24,000.00",
    balance: "24,204.85",
    counterparty: "Vishal fertilizer",
    type: "Sales",
    aiStatus: "AI Categorized",
    confidence: "100%",
    remark: "Exact Match",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-002",
    date: "02-01-2023",
    desc: "UPI TRANSFER/236517451151/Payment from PhonePe",
    subId: "",
    debit: "59.00",
    credit: "-",
    balance: "24,145.85",
    counterparty: "-",
    type: "-",
    aiStatus: "AI Categorized",
    confidence: "89%",
    remark: "Refund received on 05/01/2023",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-003",
    date: "03-01-2023",
    desc: "SHOBHIT 2363165",
    subId: "",
    debit: "5,000.00",
    credit: "-",
    balance: "19,145.85",
    counterparty: "Shobhit",
    type: "Salary",
    aiStatus: "AI Categorized",
    confidence: "95%",
    remark: "Exact Match",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-004",
    date: "05-01-2023",
    desc: "UPI TRANSFER/236525491525/refundCSR221231LFTCB",
    subId: "",
    debit: "-",
    credit: "59.00",
    balance: "19,204.85",
    counterparty: "-",
    type: "-",
    aiStatus: "AI Categorized",
    confidence: "89%",
    remark: "Refund of Payment Made on 02/01/2023",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-005",
    date: "15-01-2023",
    desc: "UPI TRANSFER/236276249873/DMOJAY",
    subId: "",
    debit: "500.00",
    credit: "-",
    balance: "18,704.85",
    counterparty: "Jai Restaurant",
    type: "Food Expenses",
    aiStatus: "AI Categorized",
    confidence: "100%",
    remark: "Exact Match",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-006",
    date: "17-01-2023",
    desc: "UPI TRANSFER/665766887666/DMOJAY",
    subId: "",
    debit: "450.00",
    credit: "-",
    balance: "18,254.85",
    counterparty: "Jai Restaurant",
    type: "Food Expenses",
    aiStatus: "AI Partial Categorized",
    confidence: "50%",
    remark: "No Invoice Found",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-007",
    date: "19-01-2023",
    desc: "UPI TRANSFER/272970879752/Payment from PhonePe",
    subId: "",
    debit: "2,000.00",
    credit: "-",
    balance: "16,254.85",
    counterparty: "-",
    type: "-",
    aiStatus: "Uncategorized",
    confidence: "0%",
    remark: "Unable to identify party",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-008",
    date: "20-01-2023",
    desc: "AKARA CAPITAL AD/CMS3031928978 NEFT/ICIC",
    subId: "",
    debit: "-",
    credit: "5,000.00",
    balance: "21,254.85",
    counterparty: "Akara Capital",
    type: "Sales",
    aiStatus: "AI Partial Categorized",
    confidence: "90%",
    remark: "New Party / No Invoice Found",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-009",
    date: "25-01-2023",
    desc: "Shyamgarms/CMS3031923788 NEFT/ICIC",
    subId: "",
    debit: "-",
    credit: "50,000.00",
    balance: "71,254.85",
    counterparty: "Shyam Garments",
    type: "Sales",
    aiStatus: "AI Multi-Categorized",
    confidence: "100%",
    remark: "Adjusted Against Multiple Invoice",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-010",
    date: "27-01-2023",
    desc: "Kishanste/CMS3031945455 RTGS/HDFC",
    subId: "",
    debit: "-",
    credit: "44,000.00",
    balance: "1,15,254.85",
    counterparty: "Kishan Store",
    type: "Sales",
    aiStatus: "AI Partial Multi-Categorized",
    confidence: "85%",
    remark: "Adjusted Against Multiple Invoice and Balance Outstanding",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-011",
    date: "31-01-2023",
    desc: "UPI/2343323031945/HDFC/KiranS",
    subId: "",
    debit: "-",
    credit: "44,000.00",
    balance: "1,59,254.85",
    counterparty: "Kiran Singh",
    type: "Sales",
    aiStatus: "AI Partial Multi-Categorized",
    confidence: "80%",
    remark: "Adjusted Against Multiple Invoice and Balance Advance",
    category: null,
    attachments: [],
  },
  {
    id: "UNCAT-012",
    date: "02-02-2023",
    desc: "NEFT CR Client Receipt Ref 9921",
    subId: "",
    debit: "-",
    credit: "3,500.00",
    balance: "1,62,754.85",
    counterparty:  "-",
    type: "-",
    aiStatus: "Uncategorized",
    confidence: "0%",
    remark: "Unable to identify party",
    category: null,
    attachments: [],
  },
];

const StatusIcon = ({ status }: { status: string }) => {
  if (status === "Matched") {
    return (
      <div title="Matched" className="flex justify-center">
        <CheckCircle2 className="text-[var(--color-status-positive-text)] w-5 h-5" />
      </div>
    );
  }
  return (
    <div title="Action Required: Unmatched" className="flex justify-center">
      <AlertCircle className="text-[var(--color-status-danger-text)] w-5 h-5" />
    </div>
  );
};

export const UncatStatusBadge = ({
  status,
  remark,
  confidence,
  className,
  isManuallyMatched,
  isApproved,
}: {
  status?: string;
  remark?: string;
  confidence?: string;
  className?: string;
  isManuallyMatched?: boolean;
  isApproved?: boolean;
}) => {
  if (!status) return null;
  let colorClass = "bg-slate-50 text-slate-700 border-slate-200";
  let displayStatus = status;

  if (isManuallyMatched) {
    displayStatus = "Manually Matched";
    colorClass = "bg-blue-50 text-blue-700 border-blue-200 font-medium";
    remark = "Matched manually by user";
    confidence = "-";
  } else if (status === "AI Categorized") {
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

  const badgeContent = (
    <div
      className={`text-[12px] px-2 py-0.5 rounded-full border whitespace-nowrap cursor-default inline-flex items-center gap-1.5 ${colorClass} ${className || ""}`}
    >
      {displayStatus}
      {isApproved && (
        <CheckCircle2 className="text-[var(--color-status-positive-text)] w-3.5 h-3.5" />
      )}
    </div>
  );

  if (!remark) {
    return badgeContent;
  }

  return (
    <Tooltip.Provider delayDuration={0}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{badgeContent}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side="bottom"
            align="center"
            sideOffset={6}
            collisionPadding={10}
            className="z-50 flex flex-col px-3 py-2.5 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] rounded shadow-sm w-max max-w-[240px] text-left leading-relaxed animate-in fade-in zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=closed]:zoom-out-95"
          >
            <span className="text-[12px] whitespace-normal break-words">
              {remark}
            </span>
            {confidence && (
              <span className="text-[11px] text-[var(--color-text-tertiary)] mt-1">
                Confidence: {confidence}
              </span>
            )}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
};

const EmptySelectionState = () => (
  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-[var(--color-border-subtle)] rounded-[8px] bg-[var(--color-bg-secondary)] mt-6">
    <div className="w-12 h-12 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center mb-4">
      <Activity size={24} className="text-[var(--color-text-tertiary)]" />
    </div>
    <h3 className="text-[16px] font-medium text-[var(--color-text-primary)] mb-1">
      Select an account to view and manage transactions.
    </h3>
    <p className="text-[13px] text-[var(--color-text-secondary)] max-w-sm">
      Choose an account from the dropdown above to see its transaction history
      and metrics.
    </p>
  </div>
);

export function Transactions({
  hideHeader = false,
  selectedAccount,
  onAccountChange,
  accounts = [],
}: {
  hideHeader?: boolean;
  selectedAccount?: string;
  onAccountChange?: (val: string) => void;
  accounts?: any[];
}) {
  const [selectedTrx, setSelectedTrx] = useState<string | null>(null);

  // Controlled or uncontrolled account selection
  const [internalAccount, setInternalAccount] = useState<string>("");
  const accountId =
    selectedAccount !== undefined ? selectedAccount : internalAccount;
  const setAccountId = onAccountChange || setInternalAccount;

  const [manuallyMatchedData, setManuallyMatchedData] = useState<Record<string, { invoices: number[], balanced: boolean, ledger: string | null }>>({});
  const [approvedTransactions, setApprovedTransactions] = useState<Record<string, boolean>>({});

  const [viewMode, setViewMode] = useState<"categorized" | "uncategorized">(
    "uncategorized",
  );

  const [dateFilter, setDateFilter] = useState("All Transactions");

  const filteredTransactions = transactions.filter((trx) =>
    viewMode === "categorized" ? trx.category !== null : trx.category === null,
  );

  const dateOptions = [
    "All Transactions",
    "Today",
    "This Week",
    "This Month",
    "This Quarter",
    "This Year",
    "Year To Date",
    "Yesterday",
    "Previous Week",
    "Previous Month",
    "Previous Quarter",
    "Previous Year",
    "Custom",
  ];

  return (
    <div className="flex flex-col h-full relative">
      {!hideHeader && (
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="text-[13px] text-[var(--color-text-tertiary)] mb-1">
              ZeroFyn / Transactions
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[24px]">💸</span>
              <h1 className="text-[22px] font-medium text-[var(--color-text-primary)]">
                Transactions
              </h1>
            </div>
            <p className="text-[14px] text-[var(--color-text-secondary)] mt-1">
              All bank & cash activity across accounts
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-[var(--color-bg-primary)] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] shadow-sm"
            >
              <Download size={14} strokeWidth={1.5} /> Export
            </Button>
          </div>
        </div>
      )}

      {accountId ? (
        <div className="grid grid-cols-4 gap-4 mb-6">
          {summaryData.map((item, i) => (
            <Card
              key={i}
              className="shadow-sm border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]"
            >
              <CardContent className="p-4">
                <p className="text-[12px] font-medium text-[var(--color-text-tertiary)] uppercase tracking-[0.06em]">
                  {item.label}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-[24px] font-medium text-[var(--color-text-primary)] tabular-nums">
                    {item.value}
                  </span>
                </div>
                <p
                  className={`text-[12px] mt-1 font-medium ${item.color || "text-[var(--color-text-tertiary)]"}`}
                >
                  {item.subtext}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      <div className="flex-1 flex flex-col min-h-0">
        <div className="py-2 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 flex-1">
            <div className="flex bg-[#F1F5F9] p-0.5 rounded-full mr-2">
              <button
                onClick={() => setViewMode("categorized")}
                className={`px-3 py-1 text-[13px] font-medium rounded-full transition-all duration-200 ${viewMode === "categorized" ? "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}`}
              >
                Synced
              </button>
              <button
                onClick={() => setViewMode("uncategorized")}
                className={`px-3 py-1 text-[13px] font-medium rounded-full transition-all duration-200 ${viewMode === "uncategorized" ? "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}`}
              >
                For Review
              </button>
            </div>
            <div className="relative w-72">
              <Search className="absolute left-2.5 top-2 h-4 w-4 text-[var(--color-text-tertiary)]" />
              <Input
                placeholder="Search description, amount..."
                className="pl-9 h-8 text-[13px] border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] focus-visible:ring-[var(--color-border-strong)]"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-2 text-[13px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]"
            >
              <Filter size={14} strokeWidth={1.5} /> Filter
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              className="h-8 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-2 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:ring-2 focus:ring-[var(--color-border-strong)]"
            >
              <option value="">Select Account</option>
              {accounts.length > 0 ? (
                accounts.map((acc) => (
                  <option key={acc.id} value={acc.id.toString()}>
                    {acc.name} {acc.number}
                  </option>
                ))
              ) : (
                <>
                  <option value="hdfc">HDFC Current *1234</option>
                  <option value="sbi">SBI Cash Credit *9981</option>
                </>
              )}
            </select>
            <DateRangePicker
              value={dateFilter}
              onChange={setDateFilter}
              options={dateOptions}
            />
          </div>
        </div>

        {accountId ? (
          <div className="overflow-auto no-scrollbar flex-1 mt-2 transition-opacity duration-150">
            <Table>
              <TableHeader className="sticky top-0 z-10 transition-colors">
                {viewMode === "categorized" ? (
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Debit</TableHead>
                    <TableHead className="text-right">Credit</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                    <TableHead>Counterparty</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Ledger</TableHead>
                    <TableHead className="text-center">Docs</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                ) : (
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Withdrawn</TableHead>
                    <TableHead className="text-right">Deposit</TableHead>
                    <TableHead className="text-right">
                      Running Balance
                    </TableHead>
                    <TableHead>Counterparty</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                )}
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((trx) => (
                  <TableRow
                    key={trx.id}
                    className="cursor-pointer group"
                    onClick={() => setSelectedTrx(trx.id)}
                  >
                    <TableCell className="font-medium text-[var(--color-text-primary)] whitespace-nowrap">
                      {trx.date}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col max-w-[150px] md:max-w-[200px] lg:max-w-[250px] xl:max-w-[350px]">
                        <span
                          className="text-[var(--color-text-primary)] font-medium line-clamp-3 break-words"
                          title={trx.desc}
                        >
                          {trx.desc}
                        </span>
                        <span className="text-[12px] text-[var(--color-text-tertiary)]">
                          {trx.subId}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-[var(--color-text-primary)] font-mono tabular-nums whitespace-nowrap">
                      {trx.debit}
                    </TableCell>
                    <TableCell className="text-right text-[var(--color-status-positive-text)] font-medium font-mono tabular-nums whitespace-nowrap">
                      {trx.credit}
                    </TableCell>
                    <TableCell className="text-right text-[var(--color-text-secondary)] font-mono tabular-nums whitespace-nowrap">
                      {trx.balance}
                    </TableCell>

                    {viewMode === "categorized" ? (
                      <>
                        <TableCell>
                          <span
                            className="text-[var(--color-text-primary)] truncate block max-w-[100px] lg:max-w-[150px]"
                            title={trx.counterparty}
                          >
                            {trx.counterparty}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={`border-0 ${trx.categoryColor} cursor-pointer hover:opacity-80 transition-opacity whitespace-nowrap`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {trx.category}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] cursor-pointer transition-colors truncate max-w-[100px] lg:max-w-[130px]"
                            onClick={(e) => e.stopPropagation()}
                            title={trx.ledger}
                          >
                            {trx.ledger}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          {trx.attachments.length > 0 ? (
                            <div
                              className="flex justify-center"
                              title={trx.attachments.join(", ")}
                            >
                              <Paperclip
                                size={14}
                                strokeWidth={1.5}
                                className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                              />
                            </div>
                          ) : (
                            <span className="text-[var(--color-text-tertiary)]">
                              -
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          <StatusIcon status={trx.status} />
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell>
                          <span
                            className="text-[var(--color-text-primary)] truncate block max-w-[120px] lg:max-w-[180px]"
                            title={trx.counterparty}
                          >
                            {trx.counterparty || "-"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-[12px] text-[var(--color-text-secondary)] whitespace-nowrap">
                            {trx.type || "-"}
                          </span>
                        </TableCell>
                        <TableCell className="text-center flex justify-center py-2.5">
                          <UncatStatusBadge
                            status={trx.aiStatus}
                            remark={trx.remark}
                            confidence={trx.confidence}
                            isManuallyMatched={!!manuallyMatchedData[trx.id]}
                            isApproved={!!approvedTransactions[trx.id]}
                          />
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <EmptySelectionState />
        )}
      </div>

      {selectedTrx && (
        <TransactionDetailPanel
          transactionId={selectedTrx}
          bankName={
            accounts?.find((a: any) => String(a.id) === String(selectedAccount))
              ?.name
          }
          onClose={() => setSelectedTrx(null)}
          onManualMatchCompleted={(id, invoices, balanced, ledger) => {
            setManuallyMatchedData((prev) => ({
              ...prev,
              [id]: { invoices: invoices || [], balanced: balanced || false, ledger: ledger || null }
            }));
          }}
          onUnmatchCompleted={(id) => {
            setManuallyMatchedData((prev) => {
              const newData = { ...prev };
              delete newData[id];
              return newData;
            });
          }}
          onSaveAndApprove={(id) => {
            setApprovedTransactions((prev) => ({
              ...prev,
              [id]: true
            }));
          }}
          isManuallyMatched={!!manuallyMatchedData[selectedTrx]}
          manuallyMatchedData={manuallyMatchedData[selectedTrx]}
        />
      )}
    </div>
  );
}
