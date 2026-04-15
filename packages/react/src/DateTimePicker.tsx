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
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleSelectDate = (date: Date) => {
    const dateStr = toIsoDateString(date);
    const newValue: TimeKitValue = { mode: 'date', value: dateStr };
    
    if (!isControlled) setInternalValue(newValue);
    if (onChange) onChange(newValue);
    
    if (mode === 'date') {
      setIsOpen(false);
    }
  };

  // Basic styling for the MVP implementation
  return (
    <div className={`tk-wrapper ${className}`} ref={containerRef}>
      <input 
        type="text" 
        readOnly 
        value={currentValue?.value || ''} 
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
            <div className="tk-calendar">
              <div className="tk-calendar-header">
                <button aria-label="Previous month">&lt;</button>
                <span>{new Date().toLocaleDateString(locale, { month: 'long', year: 'numeric'})}</span>
                <button aria-label="Next month">&gt;</button>
              </div>
              <div className="tk-calendar-grid">
                {getMonthGrid(new Date().getFullYear(), new Date().getMonth()).map((day, i) => (
                  <button 
                    key={i} 
                    className={`tk-day ${!day.isCurrentMonth ? 'tk-day-outside' : ''} ${day.isToday ? 'tk-day-today' : ''}`}
                    onClick={() => handleSelectDate(day.date)}
                    aria-label={format(day.date, locale)}
                  >
                    {day.date.getDate()}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
