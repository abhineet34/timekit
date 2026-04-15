import * as React from 'react';
import { TimeKitValue, getMonthGrid, toIsoDateString, format, defaultPresets } from '@abhineet-labs/timekit-core';

export interface DateRangePickerProps {
  value?: { start: string; end: string };
  onChange?: (range: { start: string; end: string }) => void;
  className?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  onChange,
  className = ''
}) => {
  const [internalStart, setInternalStart] = React.useState<string | null>(value?.start || null);
  const [internalEnd, setInternalEnd] = React.useState<string | null>(value?.end || null);
  
  const [hoverDate, setHoverDate] = React.useState<string | null>(null);
  
  // Navigation State
  const [currentDate, setCurrentDate] = React.useState(() => new Date());
  
  // Ensure we display two consecutive months
  const leftYear = currentDate.getFullYear();
  const leftMonth = currentDate.getMonth();
  const rightDate = new Date(leftYear, leftMonth + 1, 1);
  const rightYear = rightDate.getFullYear();
  const rightMonth = rightDate.getMonth();

  const handleSelectDate = (date: Date) => {
    const dateStr = toIsoDateString(date);
    
    // Logic: If setting start, or if end already set, start a new range
    if (!internalStart || (internalStart && internalEnd)) {
      setInternalStart(dateStr);
      setInternalEnd(null);
    } else {
      // If we already have a start, set the end.
      // Swap if user clicked an earlier date
      if (dateStr < internalStart) {
        setInternalEnd(internalStart);
        setInternalStart(dateStr);
        if (onChange) onChange({ start: dateStr, end: internalStart });
      } else {
        setInternalEnd(dateStr);
        if (onChange) onChange({ start: internalStart, end: dateStr });
      }
    }
  };

  const handlePresetSelect = (preset: typeof defaultPresets[0]) => {
    const range = preset.getRange();
    setInternalStart(range.start);
    setInternalEnd(range.end);
    if (onChange) onChange(range);
  };

  const isSelected = (dateStr: string) => dateStr === internalStart || dateStr === internalEnd;
  const isInRange = (dateStr: string) => {
    if (internalStart && internalEnd) {
      return dateStr > internalStart && dateStr < internalEnd;
    }
    if (internalStart && !internalEnd && hoverDate) {
      const lower = internalStart < hoverDate ? internalStart : hoverDate;
      const upper = internalStart > hoverDate ? internalStart : hoverDate;
      return dateStr > lower && dateStr < upper;
    }
    return false;
  };

  const renderMonth = (year: number, month: number) => {
    const grid = getMonthGrid(year, month);
    const dateObj = new Date(year, month);
    return (
      <div className="tk-range-calendar">
        <div className="tk-calendar-header">
          <span>{dateObj.toLocaleDateString('en-US', { month: 'long', year: 'numeric'})}</span>
        </div>
        <div className="tk-calendar-grid">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
            <div key={d} className="tk-day-label">{d}</div>
          ))}
          {grid.map((day, i) => {
            const dateStr = toIsoDateString(day.date);
            const selected = isSelected(dateStr);
            const inRange = isInRange(dateStr);
            return (
              <button 
                key={i} 
                className={`tk-day ${!day.isCurrentMonth ? 'tk-day-outside' : ''} ${selected ? 'tk-day-selected' : ''} ${inRange ? 'tk-day-in-range' : ''}`}
                onClick={() => handleSelectDate(day.date)}
                onMouseEnter={() => setHoverDate(dateStr)}
              >
                {day.date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const prevMonth = () => setCurrentDate(new Date(leftYear, leftMonth - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(leftYear, leftMonth + 1, 1));

  return (
    <div className={`tk-google-range-picker ${className}`}>
      <div className="tk-presets-sidebar">
        {defaultPresets.map(preset => (
          <button 
            key={preset.label} 
            className="tk-preset-btn"
            onClick={() => handlePresetSelect(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>
      
      <div className="tk-range-main">
        <div className="tk-range-inputs">
          <div className="tk-range-field">
            <label>Start date</label>
            <input type="text" readOnly value={internalStart || ''} placeholder="YYYY-MM-DD" />
          </div>
          <span className="tk-range-dash">—</span>
          <div className="tk-range-field">
            <label>End date</label>
            <input type="text" readOnly value={internalEnd || ''} placeholder="YYYY-MM-DD" />
          </div>
        </div>

        <div className="tk-range-calendars-container">
          <button className="tk-nav-btn tk-prev" onClick={prevMonth}>&lt;</button>
          {renderMonth(leftYear, leftMonth)}
          {renderMonth(rightYear, rightMonth)}
          <button className="tk-nav-btn tk-next" onClick={nextMonth}>&gt;</button>
        </div>
      </div>
    </div>
  );
};
