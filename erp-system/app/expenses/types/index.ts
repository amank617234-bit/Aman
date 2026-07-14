export type ExpenseItem = {
  id: number;
  title: string;
  category: string;
  amount: number;
  date: string;
  status: string;
  notes?: string;
  attachment_url?: string;
  created_by?: number;
};
