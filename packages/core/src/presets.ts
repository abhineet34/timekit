import { toIsoDateString } from './calendar';

export type DateRangePreset = {
  label: string;
  getRange: () => { start: string; end: string };
};

export const defaultPresets: DateRangePreset[] = [
  {
    label: 'Today',
    getRange: () => {
      const today = new Date();
      return { start: toIsoDateString(today), end: toIsoDateString(today) };
    }
  },
  {
    label: 'Yesterday',
    getRange: () => {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      return { start: toIsoDateString(d), end: toIsoDateString(d) };
    }
  },
  {
    label: 'Last 7 days',
    getRange: () => {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 6);
      return { start: toIsoDateString(start), end: toIsoDateString(end) };
    }
  },
  {
    label: 'Last 30 days',
    getRange: () => {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 29);
      return { start: toIsoDateString(start), end: toIsoDateString(end) };
    }
  },
  {
    label: 'This Month',
    getRange: () => {
      const today = new Date();
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      return { start: toIsoDateString(start), end: toIsoDateString(end) };
    }
  }
];
