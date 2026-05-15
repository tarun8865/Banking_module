import React, { useState } from "react";
import {
  Search,
  Upload,
  RefreshCw,
  Bell,
  UserCircle,
  ChevronDown,
  Settings,
  Building2,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

interface TopbarProps {
  activeView?: string;
  showLogo?: boolean;
  onLogoClick?: () => void;
}

export function Topbar({
  activeView = "Dashboard",
  showLogo,
  onLogoClick,
}: TopbarProps) {
  const [isSyncHovered, setIsSyncHovered] = useState(false);
  const [isUploadHovered, setIsUploadHovered] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(
    "Acme Corp Ltd.-Group",
  );

  const companies = [
    "Acme Corp Ltd.-Group",
    "Acme Corp Ltd.-Delhi",
    "Acme Corp Ltd.-U.P.",
    "Acme Corp Ltd.-Haryana",
  ];

  // Helper to determine active module name for search placeholder
  const getSearchPlaceholder = () => {
    let moduleName = activeView;
    if (
      activeView === "Bank & Cash" ||
      activeView === "Banking" ||
      activeView === "Banking Overview" ||
      activeView === "Transactions"
    ) {
      moduleName = "Bank & Cash";
    }
    return `Search in ${moduleName}`;
  };

  return (
    <header className="h-[52px] bg-[var(--color-bg-primary)] border-b border-[var(--color-border-subtle)] flex items-center justify-between px-4 shrink-0 z-10 sticky top-0">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4 flex-1">
        {showLogo && (
          <div className="flex items-center gap-3 pr-4 border-r border-[var(--color-border-subtle)] h-8">
            <button
              type="button"
              className="flex items-center gap-2 font-medium text-[var(--color-text-primary)] hover:opacity-80 transition-opacity"
              onClick={() => onLogoClick?.()}
            >
              <div className="w-5 h-5 bg-[var(--color-text-primary)] rounded flex items-center justify-center text-[var(--color-bg-primary)] text-[10px]">
                ZF
              </div>
              <span className="hidden sm:inline-block text-[14px]">
                ZeroFyn
              </span>
            </button>
          </div>
        )}

        {/* Sync to Tally Button */}
        <div
          className="relative flex items-center"
          onMouseEnter={() => setIsSyncHovered(true)}
          onMouseLeave={() => setIsSyncHovered(false)}
        >
          <Button
            className={cn(
              "h-8 px-2 bg-[var(--color-status-info-bg)] text-[var(--color-status-info-text)] hover:bg-[var(--color-status-info-bg)]/80 transition-all duration-300 rounded-md overflow-hidden flex items-center gap-2",
              isSyncHovered ? "w-32" : "w-8",
            )}
            variant="ghost"
          >
            <RefreshCw
              size={16}
              strokeWidth={1.5}
              className={cn("shrink-0", isSyncHovered && "animate-spin-slow")}
            />
            <AnimatePresence>
              {isSyncHovered && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-[13px] font-medium whitespace-nowrap"
                >
                  Sync to Tally
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>

        {/* Module-Specific Search Bar */}
        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-tertiary)]" />
          <Input
            type="search"
            placeholder={getSearchPlaceholder()}
            className="pl-9 bg-[var(--color-bg-secondary)] border-[var(--color-border-subtle)] hover:border-[var(--color-border-strong)] focus-visible:border-[var(--color-text-primary)] focus-visible:bg-[var(--color-bg-primary)] h-8 text-[13px] transition-all rounded-md w-full"
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-2">
        {/* Company Group Dropdown */}
        <div className="relative">
          <Button
            variant="ghost"
            className="h-8 gap-2 text-[13px] font-medium text-[var(--color-text-primary)] px-2 bg-transparent hover:bg-[var(--color-bg-hover)]"
            onClick={() => setIsCompanyDropdownOpen(!isCompanyDropdownOpen)}
          >
            <Building2
              size={16}
              strokeWidth={1.5}
              className="text-[var(--color-text-tertiary)]"
            />
            <span>{selectedCompany}</span>
            <ChevronDown
              size={14}
              strokeWidth={1.5}
              className="text-[var(--color-text-tertiary)]"
            />
          </Button>

          {isCompanyDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsCompanyDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-1 w-56 bg-[var(--color-bg-primary)] border border-[var(--color-border-subtle)] rounded-lg shadow-lg z-50 py-1 overflow-hidden">
                {companies.map((company) => (
                  <button
                    key={company}
                    className={cn(
                      "w-full text-left px-4 py-2 text-[13px] hover:bg-[var(--color-bg-hover)] transition-colors",
                      selectedCompany === company
                        ? "font-medium text-[var(--color-text-primary)] bg-[var(--color-bg-hover)]"
                        : "text-[var(--color-text-secondary)]",
                    )}
                    onClick={() => {
                      setSelectedCompany(company);
                      setIsCompanyDropdownOpen(false);
                    }}
                  >
                    {company}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="h-4 w-px bg-[var(--color-border-subtle)] mx-1"></div>

        {/* Quick Upload Button */}
        <div
          className="relative flex items-center"
          onMouseEnter={() => setIsUploadHovered(true)}
          onMouseLeave={() => setIsUploadHovered(false)}
        >
          <Button
            className={cn(
              "h-8 px-2 bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] hover:bg-[var(--color-text-primary)]/90 transition-all duration-300 rounded-md overflow-hidden flex items-center gap-2",
              isUploadHovered ? "w-32" : "w-8",
            )}
          >
            <Upload size={16} strokeWidth={1.5} className="shrink-0" />
            <AnimatePresence>
              {isUploadHovered && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-[13px] font-medium whitespace-nowrap"
                >
                  Quick Upload
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] h-8 w-8 relative"
        >
          <Bell size={18} strokeWidth={1.5} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border-white border" />
        </Button>

        {/* Settings */}
        <Button
          variant="ghost"
          size="icon"
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] h-8 w-8"
        >
          <Settings size={18} strokeWidth={1.5} />
        </Button>

        <div className="h-4 w-px bg-[var(--color-border-subtle)] mx-1"></div>

        {/* User Profile */}
        <Button
          variant="ghost"
          size="icon"
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] h-8 w-8 p-0"
        >
          <UserCircle
            size={22}
            strokeWidth={1.5}
            className="text-[var(--color-text-secondary)]"
          />
        </Button>
      </div>
    </header>
  );
}
