/** One FAQ entry. `confirm` is an open design note shown only when SHOW_CONFIRM is on. */
export interface FaqItem {
  q: string;
  a: string;
  confirm?: string;
}
