export type Category = {
  id: number;
  name: string;
};

export type Supplier = {
  id: number;
  name: string;
};

export type InventoryItem = {
  id: number;
  quantity_available: number;
  product: {
    id: number;
    sku: string;
    name: string;
    description: string | null;
    cost_price: number;
    selling_price: number;
    status: string;
    category?: Category | null;
    supplier?: Supplier | null;
    unitofmeasure?: {
      id: number;
      name: string;
      symbol: string;
    } | null;
  };
};
