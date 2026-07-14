import { useState, useEffect } from "react";
import { Customer } from "../types";

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [openModal, setOpenModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    fetch("/api/auth/customers")
      .then((res) => res.json())
      .then((data) => setCustomers(data))
      .catch((err) => console.error("Error loading customers:", err));
  }, []);

  const handleSaveCustomer = async (customer: Customer) => {
    try {
      const response = await fetch("/api/auth/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(customer),
      });

      const newCustomer = await response.json();
      setCustomers((prev) => [newCustomer, ...prev]);
      setEditingCustomer(null);
    } catch (error) {
      console.error(error);
      alert("Failed to save customer");
    }
  };

  const handleDeleteCustomer = (id: number) => {
    const confirmDelete = confirm("Delete this customer?");
    if (!confirmDelete) return;

    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setOpenModal(true);
  };

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || c.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return {
    customers,
    search,
    setSearch,
    selectedStatus,
    setSelectedStatus,
    openModal,
    setOpenModal,
    editingCustomer,
    setEditingCustomer,
    filteredCustomers,
    handleSaveCustomer,
    handleDeleteCustomer,
    handleEditCustomer,
  };
}
