"use client";

import { useInventory } from "./hooks/useInventory";
import InventoryHeader from "./components/InventoryHeader";
import InventoryTabs from "./components/InventoryTabs";
import InventoryStats from "./components/InventoryStats";
import InventoryTable from "./components/InventoryTable";
import EditProductModal from "./components/EditProductModal";

export default function InventoryPage() {
  const {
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
  } = useInventory();

  return (
    <div className="p-8 text-white relative min-h-screen">
      <InventoryHeader />
      <InventoryTabs />
      <InventoryStats 
        totalProducts={totalProducts} 
        inStock={inStock} 
        lowStock={lowStock} 
        outOfStock={outOfStock} 
      />
      <InventoryTable 
        loading={loading} 
        inventory={inventory} 
        onEditClick={handleEditClick} 
      />
      
      {selectedItem && (
        <EditProductModal 
          selectedItem={selectedItem}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSubmit={handleEditSubmit}
          categories={categories}
          suppliers={suppliers}
          editName={editName}
          setEditName={setEditName}
          editStock={editStock}
          setEditStock={setEditStock}
          editPrice={editPrice}
          setEditPrice={setEditPrice}
          editCostPrice={editCostPrice}
          setEditCostPrice={setEditCostPrice}
          editCategoryId={editCategoryId}
          setEditCategoryId={setEditCategoryId}
          editSupplierId={editSupplierId}
          setEditSupplierId={setEditSupplierId}
          editStatus={editStatus}
          setEditStatus={setEditStatus}
          saving={saving}
          editError={editError}
        />
      )}
    </div>
  );
}