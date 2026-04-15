export type ValidationContext = {
  min?: string; // YYYY-MM-DD
  max?: string; // YYYY-MM-DD
  disabledDates?: string[] | ((date: string) => boolean);
};

export function isDateDisabled(dateString: string, context: ValidationContext): boolean {
  if (context.min && dateString < context.min) return true;
  if (context.max && dateString > context.max) return true;
  
  if (context.disabledDates) {
    if (Array.isArray(context.disabledDates)) {
      if (context.disabledDates.includes(dateString)) return true;
    } else if (typeof context.disabledDates === 'function') {
      if (context.disabledDates(dateString)) return true;
    }
  }
  
  return false;
}

export function isTimeDisabled(
  timeString: string, 
  dateString: string | null, 
  disabledTimes?: (time: string, context: { date?: string | null }) => boolean
): boolean {
  if (disabledTimes) {
    return disabledTimes(timeString, { date: dateString });
  }
  return false;
}
