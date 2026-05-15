import React, { useState } from 'react';
import { X, UploadCloud, FileText, FileSpreadsheet, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface ImportStatementModalProps {
  isOpen: boolean;
  onClose: () => void;
  bankAccounts: { id: number; name: string; number: string; type: string }[];
}

export function ImportStatementModal({ isOpen, onClose, bankAccounts }: ImportStatementModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [fileType, setFileType] = useState<'PDF' | 'EXCEL' | null>(null);
  const [isProtected, setIsProtected] = useState(false);
  const [fileName, setFileName] = useState('');

  if (!isOpen) return null;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelected(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (file: File) => {
    setFileName(file.name);
    if (file.name.toLowerCase().endsWith('.pdf')) {
      setFileType('PDF');
    } else {
      setFileType('EXCEL');
    }
  };

  const handleNext = () => {
    if (step === 1 && fileType === 'EXCEL') {
      setStep(2);
    } else {
      // Simulate finish import
      onClose();
      // Reset state on close could be done here or in effect
      setTimeout(resetState, 300);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetState, 300);
  };

  const resetState = () => {
    setStep(1);
    setSelectedAccount('');
    setFileType(null);
    setIsProtected(false);
    setFileName('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-bg-overlay)] p-4 transition-opacity">
      {step === 1 ? (
        <div className="w-full max-w-2xl bg-[var(--color-bg-primary)] rounded-xl shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200 border border-[var(--color-border-subtle)]">
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-5 border-b border-[var(--color-border-subtle)]">
            <h2 className="text-[18px] font-semibold text-[var(--color-text-primary)]">Import Bank Statement</h2>
            <button onClick={handleClose} className="h-8 w-8 flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] rounded-md transition-colors">
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          {/* Body */}
          <div className="px-8 py-8 space-y-8">
            <div className="flex justify-end -mb-4">
              <button 
                onClick={() => {
                  // Simulating redirect to existing auto-upload setup flow
                  console.log('Redirecting to Auto-upload setup');
                }}
                className="text-[13px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] underline underline-offset-2 transition-colors"
              >
                Auto-upload bank statements from email
              </button>
            </div>

            {/* Account Selection */}
            <div className="space-y-2">
              <label className="text-[13px] font-medium text-[var(--color-text-primary)] flex gap-1">
                Select Bank & Credit Card Account <span className="text-[var(--color-status-error-text)]">*</span>
              </label>
              <select 
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
                className="w-full h-10 border border-[var(--color-border-subtle)] rounded-lg px-3 text-[13px] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-text-primary)] focus:ring-1 focus:ring-[var(--color-text-primary)] transition-shadow bg-[var(--color-bg-primary)]"
              >
                <option value="">Select an account</option>
                {bankAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>{acc.name} ({acc.number})</option>
                ))}
              </select>
            </div>

            {/* Upload Area */}
            <div className="space-y-2">
              <div 
                className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-colors ${fileType ? 'border-[var(--color-status-success-border)] bg-[var(--color-status-success-bg)]' : 'border-[var(--color-border-subtle)] hover:border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]/50'}`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                {fileType ? (
                  <div className="flex flex-col items-center">
                    {fileType === 'PDF' ? (
                      <FileText size={32} className="text-[var(--color-status-info-text)] mb-3" strokeWidth={1.5} />
                    ) : (
                      <FileSpreadsheet size={32} className="text-[var(--color-status-success-text)] mb-3" strokeWidth={1.5} />
                    )}
                    <span className="text-[14px] font-medium text-[var(--color-text-primary)]">{fileName}</span>
                    <button onClick={() => {setFileType(null); setFileName('');}} className="text-[12px] text-[var(--color-status-error-text)] hover:underline mt-2">Remove File</button>
                  </div>
                ) : (
                  <>
                    <UploadCloud size={32} className="text-[var(--color-text-tertiary)] mb-3" strokeWidth={1.5} />
                    <p className="text-[14px] font-medium text-[var(--color-text-primary)] mb-1">Upload PDF or Excel File</p>
                    <p className="text-[12px] text-[var(--color-text-secondary)] mb-4">Supported formats:<br/>PDF, XLS, XLSX</p>
                    <div className="relative">
                      <Button variant="outline" className="h-8 px-4 text-[13px]">
                        Browse Files
                      </Button>
                      <input 
                        type="file" 
                        accept=".pdf,.xls,.xlsx" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleFileChange}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Password Protection */}
            {fileType === 'PDF' && (
              <div className="space-y-3 pt-2">
                <label className="flex items-center gap-2 text-[13px] text-[var(--color-text-primary)] cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={isProtected}
                    onChange={(e) => setIsProtected(e.target.checked)}
                    className="w-4 h-4 rounded-[4px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)]" 
                  />
                  Is this document password protected?
                </label>
                {isProtected && (
                  <div className="pl-6 slide-in-from-top-2 animate-in duration-200">
                    <label className="text-[12px] font-medium text-[var(--color-text-secondary)] mb-1 block">Enter PDF Password</label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)]" />
                      <Input type="password" placeholder="Password" className="h-8 pl-8 text-[13px] max-w-[200px]" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-8 py-5 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/30 rounded-b-xl">
            <Button variant="outline" onClick={handleClose} className="h-9 px-4 text-[13px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)]">
              Cancel
            </Button>
            <Button 
              disabled={!selectedAccount || !fileType} 
              onClick={handleNext} 
              className="h-9 px-6 text-[13px] bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] hover:bg-[var(--color-text-primary)]/90"
            >
              {fileType === 'EXCEL' ? 'Next' : 'Import Statement'}
            </Button>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-4xl bg-[var(--color-bg-primary)] rounded-xl shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200 border border-[var(--color-border-subtle)] my-8">
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-5 border-b border-[var(--color-border-subtle)]">
            <h2 className="text-[18px] font-semibold text-[var(--color-text-primary)]">Map Imported File Headers</h2>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="h-8 px-4 text-[13px] bg-[var(--color-bg-secondary)] border-[var(--color-border-subtle)]">
                Change Headers
              </Button>
              <button onClick={handleClose} className="h-8 w-8 flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] rounded-md transition-colors">
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="px-8 py-8 overflow-y-auto max-h-[65vh]">
            <div className="grid grid-cols-2 gap-8 mb-6 border-b border-[var(--color-border-subtle)] pb-3 px-2">
              <div className="text-[12px] font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">Books Field</div>
              <div className="text-[12px] font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">Imported File Headers</div>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-8 items-center px-2">
                <div className="text-[14px] font-medium text-[var(--color-text-primary)] flex gap-1">Date <span className="text-[var(--color-status-error-text)]">*</span></div>
                <select className="w-full h-10 border border-[var(--color-border-subtle)] rounded-lg px-3 text-[13px] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-text-primary)] bg-[var(--color-bg-primary)] transition-shadow">
                  <option value="date">Date Column</option>
                  <option value="narration">Narration</option>
                  <option value="ref">Ref No.</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-8 items-center px-2">
                <div className="text-[14px] font-medium text-[var(--color-text-primary)]">Description</div>
                <select className="w-full h-10 border border-[var(--color-border-subtle)] rounded-lg px-3 text-[13px] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-text-primary)] bg-[var(--color-bg-primary)] transition-shadow">
                  <option value="narration">Narration</option>
                  <option value="date">Date Column</option>
                  <option value="ref">Ref No.</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-8 items-center px-2">
                <div className="text-[14px] font-medium text-[var(--color-text-primary)]">Reference Number</div>
                <select className="w-full h-10 border border-[var(--color-border-subtle)] rounded-lg px-3 text-[13px] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-text-primary)] bg-[var(--color-bg-primary)] transition-shadow">
                  <option value="ref">Ref No.</option>
                  <option value="date">Date Column</option>
                  <option value="narration">Narration</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-8 items-center px-2">
                <div className="text-[14px] font-medium text-[var(--color-text-primary)] flex gap-1">Withdrawals <span className="text-[var(--color-status-error-text)]">*</span></div>
                <select className="w-full h-10 border border-[var(--color-border-subtle)] rounded-lg px-3 text-[13px] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-text-primary)] bg-[var(--color-bg-primary)] transition-shadow">
                  <option value="debit">Debit</option>
                  <option value="credit">Credit</option>
                  <option value="amount">Amount</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-8 items-center px-2">
                <div className="text-[14px] font-medium text-[var(--color-text-primary)] flex gap-1">Deposits <span className="text-[var(--color-status-error-text)]">*</span></div>
                <select className="w-full h-10 border border-[var(--color-border-subtle)] rounded-lg px-3 text-[13px] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-text-primary)] bg-[var(--color-bg-primary)] transition-shadow">
                  <option value="credit">Credit</option>
                  <option value="debit">Debit</option>
                  <option value="amount">Amount</option>
                </select>
              </div>
            </div>

            <div className="mt-10 pt-5 border-t border-[var(--color-border-subtle)] px-2">
              <label className="flex items-center gap-2 text-[14px] text-[var(--color-text-primary)] cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  defaultChecked
                  className="w-4 h-4 rounded-[4px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)] focus:ring-[var(--color-text-primary)] transition-colors" 
                />
                Save these selections for use during future imports
              </label>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-8 py-5 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/30 rounded-b-xl">
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="h-9 px-4 text-[13px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)]">
                Previous
              </Button>
              <Button className="h-9 px-6 text-[13px] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] hover:bg-[var(--color-bg-hover)] pointer-events-none opacity-50">
                Next
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={handleClose} className="h-9 px-4 text-[13px] border-[var(--color-border-subtle)] text-[var(--color-text-primary)]">
                Cancel
              </Button>
              <Button onClick={handleClose} className="h-9 px-6 text-[13px] bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] hover:bg-[var(--color-text-primary)]/90">
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
