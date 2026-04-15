import * as React from 'react';
import { TimeKitValue, TimeKitState, getMonthGrid, toIsoDateString, format } from '@abhineet-labs/timekit-core';

export type DisabledDate = string; // YYYY-MM-DD
export type DisabledDatesProp = DisabledDate[] | ((date: string) => boolean);
export type DisabledTimesProp = ((time: string, context: { date?: string | null }) => boolean);

export interface DateTimePickerProps {
  // Value
  value?: TimeKitValue;
  defaultValue?: TimeKitValue;
  onChange?: (value: TimeKitValue) => void;
  min?: string;
  max?: string;
  disabledDates?: DisabledDatesProp;
  disabledTimes?: DisabledTimesProp;
  
  // Display
  theme?: 'light' | 'dark' | 'system';
  mode?: 'date' | 'time' | 'datetime';
  locale?: string;
  weekStartsOn?: 0 | 1;
  
  // HTML Pass-through
  id?: string;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  className?: string;
  inputClassName?: string;
  
  // Behaviors
  portal?: boolean;
  closeOnSelect?: boolean;
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({
  value,
  defaultValue,
  onChange,
  mode = 'datetime',
  locale = 'en-US',
  placeholder = 'Select Date/Time',
  className = '',
  disabled = false,
}) => {
  const [internalValue, setInternalValue] = React.useState<TimeKitValue | undefined>(defaultValue);
  
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  // Navigation
  const [currentDate, setCurrentDate] = React.useState(() => new Date());
  
  // Close when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const toggleOpen = () => {
    if (!disabled) setIsOpen(prev => !prev);
  };

  const handleSelectDate = (date: Date) => {
    const dateStr = toIsoDateString(date);
    const newValue: TimeKitValue = { mode: 'date', value: dateStr };
    
    if (!isControlled) setInternalValue(newValue);
    if (onChange) onChange(newValue);
    
    // Defer closing slightly so animation feels smooth
    setTimeout(() => setIsOpen(false), 50);
  };

  const getDisplayValue = () => {
    if (!currentValue) return '';
    return currentValue.mode === 'range' 
      ? `${currentValue.start} - ${currentValue.end}` 
      : currentValue.value;
  };

  return (
    <div className={`tk-wrapper ${className}`} ref={containerRef}>
      <input 
        type="text" 
        readOnly 
        value={getDisplayValue() || ''} 
        placeholder={placeholder}
        onClick={toggleOpen}
        disabled={disabled}
        className="tk-input"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      />
      
      {isOpen && (
        <div className="tk-popover" role="dialog" aria-label="Date picker">
          {mode !== 'time' && (
            <div className="tk-range-calendar">
              <div className="tk-calendar-header">
                <button aria-label="Previous month" className="tk-nav-btn" style={{position:'static'}} onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>&lt;</button>
                <span>{currentDate.toLocaleDateString(locale, { month: 'long', year: 'numeric'})}</span>
                <button aria-label="Next month" className="tk-nav-btn" style={{position:'static'}} onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>&gt;</button>
              </div>
              <div className="tk-calendar-grid">
                 {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                  <div key={d} className="tk-day-label">{d}</div>
                ))}
                {getMonthGrid(currentDate.getFullYear(), currentDate.getMonth()).map((day, i) => {
                   const dateStr = toIsoDateString(day.date);
                   const isSelected = currentValue?.mode !== 'range' && currentValue?.value === dateStr;
                   
                   return (
                     <button 
                       key={i} 
                       className={`tk-day ${!day.isCurrentMonth ? 'tk-day-outside' : ''} ${day.isToday ? 'tk-day-today' : ''} ${isSelected ? 'tk-day-selected' : ''}`}
                       onClick={() => handleSelectDate(day.date)}
                       aria-label={format(day.date, locale)}
                     >
                       {day.date.getDate()}
                     </button>
                   );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
