import { useEffect, useState } from "react";
import { Supplier } from "../../types";

export type SupplierData = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  status: string;
};

export function useSuppliers() {
  const [suppliers, setSuppliers] = useState<SupplierData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingSupplierId, setEditingSupplierId] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/suppliers")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch suppliers");
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setSuppliers(data);
        } else {
          console.error("Invalid data format received:", data);
          setSuppliers([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load suppliers. Please try again later.");
        setLoading(false);
      });
  }, []);

  const handleStatusChange = async (supplierId: number, newStatus: string) => {
    try {
      setError(null);
      const res = await fetch(`/api/suppliers/${supplierId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update supplier status");
      }

      setSuppliers((prev) =>
        prev.map((sup) =>
          sup.id === supplierId ? { ...sup, status: newStatus } : sup
        )
      );
      setEditingSupplierId(null);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to update supplier status. Please try again.");
    }
  };

  const handleDeleteClick = async (supplierId: number) => {
    if (!window.confirm("Are you sure you want to delete this supplier and all their associated records?")) {
      return;
    }

    try {
      setError(null);
      const res = await fetch(`/api/suppliers/${supplierId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete supplier");
      }

      setSuppliers((prev) => prev.filter((sup) => sup.id !== supplierId));
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to delete supplier. Please try again.");
    }
  };

  return {
    suppliers,
    loading,
    error,
    editingSupplierId,
    setEditingSupplierId,
    handleStatusChange,
    handleDeleteClick
  };
}
