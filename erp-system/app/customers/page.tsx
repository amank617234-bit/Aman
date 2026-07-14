"use client";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import CustomerHeader from "./components/CustomerHeader";
import StatsCards from "../components/StatsCards";
import CustomerTable from "./components/CustomerTable";
import AddCustomerModal from "./components/AddCustomerModal";
import CustomerFilters from "./components/CustomerFilters";
import { useCustomers } from "./hooks/useCustomers";

export default function CustomersPage() {
  const {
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
  } = useCustomers();

  return (
    <div className="min-h-screen bg-[#050816] text-white flex overflow-hidden">
      {/* Background glow */}
      <div className="fixed top-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="fixed bottom-[-200px] left-[-100px] w-[400px] h-[400px] bg-indigo-500/20 blur-[140px] rounded-full pointer-events-none" />

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1500px] mx-auto px-10 py-10">
          {/* Search bar */}
          <Topbar search={search} setSearch={setSearch} />

          {/* Header */}
          <CustomerHeader
            onAddCustomer={() => {
              setEditingCustomer(null);
              setOpenModal(true);
            }}
          />

          {/* Stats */}
          <StatsCards />

          {/* Filters */}
          <CustomerFilters
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
          />

          {/* Table */}
          <CustomerTable
            customers={filteredCustomers}
            onEdit={handleEditCustomer}
            onDelete={handleDeleteCustomer}
          />
        </div>
      </main>

      {/* Modal */}
      <AddCustomerModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSave={handleSaveCustomer}
        editingCustomer={editingCustomer}
      />
    </div>
  );
}