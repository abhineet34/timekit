export type TimeKitValue =
  | { mode: 'date'; value: string | null }
  | { mode: 'time'; value: string | null }
  | { mode: 'datetime'; value: string | null }
  | { mode: 'range'; start: string | null; end: string | null };
