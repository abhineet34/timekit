export type PickerState = 
  | 'closed' 
  | 'open:popover' 
  | 'open:modal';

export type PickerView = 
  | 'selecting_date'
  | 'selecting_time'
  | 'completed';

export interface StateMachineOptions {
  initialState?: PickerState;
  initialView?: PickerView;
}

export class TimeKitState {
  state: PickerState;
  view: PickerView;

  private listeners: Set<() => void> = new Set();

  constructor(options: StateMachineOptions = {}) {
    this.state = options.initialState || 'closed';
    this.view = options.initialView || 'selecting_date';
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  open(mode: 'popover' | 'modal' = 'popover') {
    this.state = `open:${mode}`;
    this.notify();
  }

  close() {
    this.state = 'closed';
    this.notify();
  }

  setView(view: PickerView) {
    this.view = view;
    this.notify();
  }
}
