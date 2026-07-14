import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Category, Supplier } from "../../types";
import { Unit, GstRate, FormErrors } from "../types";

export function useAddProduct() {
  const router = useRouter();

  // Dropdown States
  const [categories, setCategories] = useState<Category[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);
  const [gstRates, setGstRates] = useState<GstRate[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  // Page Load State
  const [loadingMetadata, setLoadingMetadata] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form Fields
  const [sku, setSku] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [supplierId, setSupplierId] = useState("");
  const [unitId, setUnitId] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [quantityInStock, setQuantityInStock] = useState("0");
  const [reorderLevel, setReorderLevel] = useState("0");
  const [gstRateId, setGstRateId] = useState("");
  const [status, setStatus] = useState("ACTIVE");

  // Validation Errors State
  const [errors, setErrors] = useState<FormErrors>({});

  // Fetch Metadata on Load
  useEffect(() => {
    fetch("/api/inventory/metadata")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load metadata");
        return res.json();
      })
      .then((data) => {
        setCategories(data.categories || []);
        setUnits(data.units || []);
        setGstRates(data.gstRates || []);
        setSuppliers(data.suppliers || []);

        // Set default selections if data is present
        if (data.units && data.units.length > 0) {
          setUnitId(data.units[0].id.toString());
        }
        if (data.gstRates && data.gstRates.length > 0) {
          // Select 18% or first rate as default
          const defaultRate = data.gstRates.find((r: GstRate) => r.percentage === 18) || data.gstRates[0];
          setGstRateId(defaultRate.id.toString());
        }
        setLoadingMetadata(false);
      })
      .catch((err) => {
        console.error("Metadata load error:", err);
        setErrors((prev) => ({ ...prev, api: "Failed to load form dropdown values. Please refresh the page." }));
        setLoadingMetadata(false);
      });
  }, []);

  // Form Validation
  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!sku.trim()) {
      tempErrors.sku = "SKU is required.";
      isValid = false;
    }
    if (!name.trim()) {
      tempErrors.name = "Product name is required.";
      isValid = false;
    }
    if (!unitId) {
      tempErrors.unit_id = "Please select a unit of measure.";
      isValid = false;
    }
    if (!gstRateId) {
      tempErrors.gst_rate_id = "Please select a GST rate.";
      isValid = false;
    }

    // Custom Category Validation
    if (categoryId === "other" && !customCategory.trim()) {
      tempErrors.category_id = "Custom category name is required.";
      isValid = false;
    }

    // Cost Price Validation
    const cost = parseFloat(costPrice);
    if (costPrice.trim() === "" || Number.isNaN(cost)) {
      tempErrors.cost_price = "Cost price is required.";
      isValid = false;
    } else if (cost <= 0) {
      tempErrors.cost_price = "Cost price must be greater than 0.";
      isValid = false;
    }

    // Selling Price Validation
    const sell = parseFloat(sellingPrice);
    if (sellingPrice.trim() === "" || Number.isNaN(sell)) {
      tempErrors.selling_price = "Selling price is required.";
      isValid = false;
    } else if (sell <= 0) {
      tempErrors.selling_price = "Selling price must be greater than 0.";
      isValid = false;
    }

    // Quantity Validation
    const qty = parseInt(quantityInStock, 10);
    if (quantityInStock.trim() === "" || Number.isNaN(qty)) {
      tempErrors.quantity_in_stock = "Quantity in stock is required.";
      isValid = false;
    } else if (qty < 0) {
      tempErrors.quantity_in_stock = "Quantity cannot be negative.";
      isValid = false;
    }

    // Reorder Level Validation
    const reorder = parseInt(reorderLevel, 10);
    if (reorderLevel.trim() === "" || Number.isNaN(reorder)) {
      tempErrors.reorder_level = "Reorder level is required.";
      isValid = false;
    } else if (reorder < 0) {
      tempErrors.reorder_level = "Reorder level cannot be negative.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);
    setErrors({});

    const payload = {
      sku: sku.trim(),
      name: name.trim(),
      description: description.trim() || null,
      category_id: categoryId === "other" ? "other" : (categoryId ? parseInt(categoryId, 10) : null),
      custom_category: categoryId === "other" ? customCategory.trim() : null,
      supplier_id: supplierId ? parseInt(supplierId, 10) : null,
      unit_id: parseInt(unitId, 10),
      cost_price: parseFloat(costPrice),
      selling_price: parseFloat(sellingPrice),
      quantity_in_stock: parseInt(quantityInStock, 10),
      reorder_level: parseInt(reorderLevel, 10),
      gst_rate_id: parseInt(gstRateId, 10),
      status,
    };

    try {
      const res = await fetch("/api/inventory", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create product");
      }

      // Success - redirect to inventory table
      router.push("/inventory");
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setErrors((prev) => ({ ...prev, api: err.message || "Something went wrong while saving the product." }));
      setSubmitting(false);
    }
  };

  return {
    router,
    categories,
    units,
    gstRates,
    suppliers,
    loadingMetadata,
    submitting,
    sku,
    setSku,
    name,
    setName,
    description,
    setDescription,
    categoryId,
    setCategoryId,
    customCategory,
    setCustomCategory,
    supplierId,
    setSupplierId,
    unitId,
    setUnitId,
    costPrice,
    setCostPrice,
    sellingPrice,
    setSellingPrice,
    quantityInStock,
    setQuantityInStock,
    reorderLevel,
    setReorderLevel,
    gstRateId,
    setGstRateId,
    status,
    setStatus,
    errors,
    handleSubmit
  };
}
