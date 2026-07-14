import { useEffect, useState } from "react";
import { InventoryItem, Category, Supplier } from "../types";

export function useInventory() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Dropdown lists
  const [categories, setCategories] = useState<Category[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  // Edit Modal State
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editStock, setEditStock] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCostPrice, setEditCostPrice] = useState("");
  const [editCategoryId, setEditCategoryId] = useState("");
  const [editSupplierId, setEditSupplierId] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/inventory")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch inventory");
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setInventory(data);
        } else {
          console.error("Invalid data format received from API:", data);
          setInventory([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setInventory([]);
        setLoading(false);
      });

    // Fetch categories and suppliers
    fetch("/api/inventory/metadata")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch metadata");
        return res.json();
      })
      .then((data) => {
        setCategories(data.categories || []);
        setSuppliers(data.suppliers || []);
      })
      .catch((err) => console.error("Failed to load metadata", err));
  }, []);

  const handleEditClick = (item: InventoryItem) => {
    setSelectedItem(item);
    setEditName(item.product.name);
    setEditStock(item.quantity_available.toString());
    setEditPrice(item.product.selling_price.toString());
    setEditCostPrice(item.product.cost_price.toString());
    setEditCategoryId(item.product.category?.id?.toString() || "");
    setEditSupplierId(item.product.supplier?.id?.toString() || "");
    setEditStatus(item.product.status);
    setEditError(null);
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    const stock = parseInt(editStock, 10);
    const price = parseFloat(editPrice);
    const cost = parseFloat(editCostPrice);

    if (!editName.trim()) {
      setEditError("Product name is required.");
      return;
    }
    if (isNaN(stock) || stock < 0) {
      setEditError("Stock quantity must be a non-negative integer.");
      return;
    }
    if (isNaN(cost) || cost <= 0) {
      setEditError("Cost price must be greater than 0.");
      return;
    }
    if (isNaN(price) || price <= 0) {
      setEditError("Selling price must be greater than 0.");
      return;
    }

    setSaving(true);
    setEditError(null);

    try {
      const res = await fetch(`/api/inventory/${selectedItem.product.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: editName.trim(),
          category_id: editCategoryId ? parseInt(editCategoryId, 10) : null,
          supplier_id: editSupplierId ? parseInt(editSupplierId, 10) : null,
          cost_price: cost,
          selling_price: price,
          status: editStatus,
          quantity_available: stock,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update product details");
      }

      const updatedProduct = data.product;

      // Update state locally
      setInventory((prev) =>
        prev.map((item) => {
          if (item.id === selectedItem.id) {
            return {
              ...item,
              quantity_available: stock,
              product: {
                ...item.product,
                name: updatedProduct.name,
                cost_price: updatedProduct.cost_price,
                selling_price: updatedProduct.selling_price,
                status: updatedProduct.status,
                category: updatedProduct.productcategory ? {
                  id: updatedProduct.productcategory.id,
                  name: updatedProduct.productcategory.name
                } : null,
                supplier: updatedProduct.supplier ? {
                  id: updatedProduct.supplier.id,
                  name: updatedProduct.supplier.name
                } : null,
              },
            };
          }
          return item;
        })
      );

      setIsEditModalOpen(false);
      setSelectedItem(null);
    } catch (err: any) {
      console.error(err);
      setEditError(err.message || "Failed to update product. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const totalProducts = inventory.length;

  const inStock = inventory.filter(
    (item) => item.quantity_available > 10
  ).length;

  const lowStock = inventory.filter(
    (item) =>
      item.quantity_available > 0 &&
      item.quantity_available <= 10
  ).length;

  const outOfStock = inventory.filter(
    (item) => item.quantity_available === 0
  ).length;

  return {
    inventory,
    loading,
    categories,
    suppliers,
    selectedItem,
    isEditModalOpen,
    setIsEditModalOpen,
    editName,
    setEditName,
    editStock,
    setEditStock,
    editPrice,
    setEditPrice,
    editCostPrice,
    setEditCostPrice,
    editCategoryId,
    setEditCategoryId,
    editSupplierId,
    setEditSupplierId,
    editStatus,
    setEditStatus,
    saving,
    editError,
    handleEditClick,
    handleEditSubmit,
    totalProducts,
    inStock,
    lowStock,
    outOfStock
  };
}
