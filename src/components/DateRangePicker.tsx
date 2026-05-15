import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface DateRangePickerProps {
  value: string;
  onChange: (value: string) => void;
  options?: string[];
  hidePresets?: boolean;
  customTrigger?: React.ReactNode;
}

export function DateRangePicker({ value, onChange, options = [], hidePresets = false, customTrigger }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [align, setAlign] = useState<'left' | 'right'>('right');

  // Actual logic for selection
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectionStage, setSelectionStage] = useState<'start' | 'end'>('start');
  const [currentDate, setCurrentDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const years = Array.from({length: 10}).map((_, i) => new Date().getFullYear() - 5 + i);

  const m1 = currentDate.getMonth();
  const y1 = currentDate.getFullYear();
  
  const m2 = m1 === 11 ? 0 : m1 + 1;
  const y2 = m1 === 11 ? y1 + 1 : y1;

  const daysInMonth1 = new Date(y1, m1 + 1, 0).getDate();
  const adjustedFirstDay1 = (new Date(y1, m1, 1).getDay() + 6) % 7;

  const daysInMonth2 = new Date(y2, m2 + 1, 0).getDate();
  const adjustedFirstDay2 = (new Date(y2, m2, 1).getDay() + 6) % 7;

  const prevMonth = (e: React.MouseEvent) => { e.preventDefault(); setCurrentDate(new Date(y1, m1 - 1, 1)); };
  const nextMonth = (e: React.MouseEvent) => { e.preventDefault(); setCurrentDate(new Date(y1, m1 + 1, 1)); };

  const handleDayClick = (dayStr: string) => {
    if (selectionStage === 'start') {
      setStartDate(dayStr);
      setEndDate('');
      setSelectionStage('end');
    } else {
      if (dayStr < startDate) {
        setEndDate(startDate);
        setStartDate(dayStr);
      } else {
        setEndDate(dayStr);
      }
      setSelectionStage('start');
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && dropdownRef.current && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const dropdownRect = dropdownRef.current.getBoundingClientRect();
      
      if (buttonRect.left + dropdownRect.width > window.innerWidth - 20) {
        setAlign('right');
      } else {
        setAlign('left');
      }
    }
  }, [isOpen]);

  const defaultOptions = [
    'All Transactions', 'Today', 'This Week', 'This Month', 'This Quarter', 'This Year', 'Year To Date',
    'Yesterday', 'Previous Week', 'Previous Month', 'Previous Quarter', 'Previous Year', 'Custom'
  ];

  const dateOptions = options.length > 0 ? options : defaultOptions;

  const handleOptionClick = (opt: string) => {
    onChange(opt);
    if (opt !== 'Custom') {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative w-full">
      <div 
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={customTrigger ? "cursor-pointer" : "cursor-pointer"}
      >
        {customTrigger ? customTrigger : (
          <button 
            className="w-full h-8 flex items-center justify-between gap-2 rounded-[4px] border border-[var(--color-border-subtle)] text-[13px] px-3 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] outline-none focus:ring-2 focus:ring-[var(--color-border-strong)] min-w-[150px]"
          >
            <span>{value}</span>
            <ChevronDown size={14} className="text-[var(--color-text-secondary)]" />
          </button>
        )}
      </div>

      {isOpen && (
        <div 
          ref={dropdownRef}
          className={`absolute top-full mt-1 z-[60] bg-[var(--color-bg-primary)] rounded-lg shadow-xl flex border border-[var(--color-border-subtle)] overflow-hidden ${(value === 'Custom' || hidePresets) ? (hidePresets ? 'w-[520px]' : 'w-[680px]') : 'w-[160px]'} ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {/* Left Side: Quick Presets */}
          {!hidePresets && (
            <div className={`w-[160px] border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/30 py-2 flex flex-col ${value === 'Custom' ? 'h-[400px]' : 'max-h-[300px]'} overflow-y-auto`}>
              {dateOptions.map(opt => (
                <button 
                  key={opt}
                  onClick={() => handleOptionClick(opt)}
                  className={`text-left px-4 py-2 flex-shrink-0 text-[12px] font-medium transition-colors hover:bg-[var(--color-bg-hover)] ${value === opt ? 'bg-[var(--color-bg-hover)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Right Side: Calendar & Custom Date Range */}
          {(value === 'Custom' || hidePresets) && (
            <div className="flex-1 flex flex-col">
              <div className="p-4 flex flex-col gap-4">
                {/* Inputs */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 space-y-1.5 flex flex-col">
                    <label className="text-[12px] font-medium text-[var(--color-text-secondary)]">Start Date</label>
                    <Input 
                      type="date" 
                      className="h-8 text-[12px] px-2" 
                      value={startDate} 
                      onChange={(e) => setStartDate(e.target.value)} 
                    />
                  </div>
                  <div className="flex-1 space-y-1.5 flex flex-col">
                    <label className="text-[12px] font-medium text-[var(--color-text-secondary)]">End Date</label>
                    <Input 
                      type="date" 
                      className="h-8 text-[12px] px-2" 
                      value={endDate} 
                      onChange={(e) => setEndDate(e.target.value)} 
                    />
                  </div>
                </div>
                
                {/* Dual Calendar Setup directly visible */}
                <div className="grid grid-cols-2 gap-6 pt-3">
                  {/* Month 1 */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <button onClick={prevMonth} className="h-6 w-6 flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] rounded"><ArrowLeft size={14} /></button>
                      <div className="flex items-center gap-1">
                        <select 
                          value={months[m1]} 
                          onChange={(e) => setCurrentDate(new Date(y1, months.indexOf(e.target.value), 1))}
                          className="text-[12px] font-semibold bg-transparent border-none outline-none appearance-none cursor-pointer text-[var(--color-text-primary)]"
                        >
                          {months.map(m => <option key={m}>{m}</option>)}
                        </select>
                        <select 
                          value={y1.toString()} 
                          onChange={(e) => setCurrentDate(new Date(parseInt(e.target.value), m1, 1))}
                          className="text-[12px] font-semibold bg-transparent border-none outline-none appearance-none cursor-pointer text-[var(--color-text-primary)]"
                        >
                          {years.map(y => <option key={y}>{y}</option>)}
                        </select>
                      </div>
                      <button onClick={nextMonth} className="h-6 w-6 flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] rounded"><ArrowRight size={14} /></button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d => (
                        <div key={d} className="text-[10px] font-medium text-[var(--color-text-tertiary)] py-1">{d}</div>
                      ))}
                      {Array.from({length: adjustedFirstDay1}).map((_, i) => (
                        <div key={`empty1-${i}`} className="text-transparent py-1">.</div>
                      ))}
                      {Array.from({length: daysInMonth1}).map((_, i) => {
                        const dayStr = `${y1}-${String(m1+1).padStart(2, '0')}-${String(i+1).padStart(2, '0')}`;
                        let isSelected = false;
                        let isHighlight = false;
                        if (dayStr === startDate || dayStr === endDate) isSelected = true;
                        if (startDate && endDate && dayStr > startDate && dayStr < endDate) isHighlight = true;
                        
                        return (
                          <div 
                            key={i} 
                            onClick={() => handleDayClick(dayStr)}
                            className={`text-[12px] py-1 rounded cursor-pointer ${isSelected ? 'bg-[var(--color-text-primary)] text-white' : isHighlight ? 'bg-[var(--color-bg-hover)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'}`}
                          >
                            {i + 1}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Month 2 */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <button onClick={prevMonth} className="h-6 w-6 flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] rounded"><ArrowLeft size={14} /></button>
                      <div className="flex items-center gap-1">
                        <select 
                          value={months[m2]} 
                          onChange={(e) => setCurrentDate(new Date(y2, months.indexOf(e.target.value) - 1, 1))}
                          className="text-[12px] font-semibold bg-transparent border-none outline-none appearance-none cursor-pointer text-[var(--color-text-primary)]"
                        >
                          {months.map(m => <option key={m}>{m}</option>)}
                        </select>
                        <select 
                          value={y2.toString()} 
                          onChange={(e) => setCurrentDate(new Date(parseInt(e.target.value), m2 - 1, 1))}
                          className="text-[12px] font-semibold bg-transparent border-none outline-none appearance-none cursor-pointer text-[var(--color-text-primary)]"
                        >
                          {years.map(y => <option key={y}>{y}</option>)}
                        </select>
                      </div>
                      <button onClick={nextMonth} className="h-6 w-6 flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] rounded"><ArrowRight size={14} /></button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d => (
                        <div key={d} className="text-[10px] font-medium text-[var(--color-text-tertiary)] py-1">{d}</div>
                      ))}
                      {Array.from({length: adjustedFirstDay2}).map((_, i) => (
                        <div key={`empty2-${i}`} className="text-transparent py-1">.</div>
                      ))}
                      {Array.from({length: daysInMonth2}).map((_, i) => {
                        const dayStr = `${y2}-${String(m2+1).padStart(2, '0')}-${String(i+1).padStart(2, '0')}`;
                        let isSelected = false;
                        let isHighlight = false;
                        if (dayStr === startDate || dayStr === endDate) isSelected = true;
                        if (startDate && endDate && dayStr > startDate && dayStr < endDate) isHighlight = true;
                        
                        return (
                          <div 
                            key={i} 
                            onClick={() => handleDayClick(dayStr)}
                            className={`text-[12px] py-1 rounded cursor-pointer ${isSelected ? 'bg-[var(--color-text-primary)] text-white' : isHighlight ? 'bg-[var(--color-bg-hover)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]'}`}
                          >
                            {i + 1}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end px-4 py-3 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/30 gap-2 shrink-0">
                <Button variant="outline" onClick={() => setIsOpen(false)} className="h-8 px-3 text-[12px] border-[var(--color-border-subtle)]">Cancel</Button>
                <Button onClick={() => setIsOpen(false)} className="h-8 px-4 text-[12px] bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] hover:opacity-90">Apply</Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
