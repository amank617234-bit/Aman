import { Category, Supplier } from "../../types";

export type Unit = {
  id: number;
  name: string;
  symbol: string;
};

export type GstRate = {
  id: number;
  name: string;
  percentage: number;
};

export type FormErrors = {
  sku?: string;
  name?: string;
  unit_id?: string;
  cost_price?: string;
  selling_price?: string;
  gst_rate_id?: string;
  quantity_in_stock?: string;
  reorder_level?: string;
  category_id?: string;
  api?: string;
};
