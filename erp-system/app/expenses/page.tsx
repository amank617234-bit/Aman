"use client";
import ExpenseStats from "./components/ExpenseStats";
import ExpenseFilters from "./components/ExpenseFilters";
import Sidebar from "../components/Sidebar";
import ExpenseChart from "./components/ExpenseChart";
import { useExpenses } from "./hooks/useExpenses";
import ExpenseView from "./components/ExpenseView";
import ExpenseTable from "./components/ExpenseTable";
import ExpensePagination from "./components/ExpensePagination";
import DeleteConfirmationModal from "./components/DeleteConfirmationModal";
import SuccessToast from "./components/SuccessToast";
import ExpenseFormModal from "./components/ExpenseFormModal";

export default function ExpensesPage() {
  const {
    selectedDate, setSelectedDate,
    showModal, setShowModal,
    searchTerm, setSearchTerm,
    selectedCategory, setSelectedCategory,
    editingIndex, setEditingIndex,
    editingId, setEditingId,
    expenses, setExpenses,
    categories, setCategories,
    customCategory, setCustomCategory,
    title, setTitle,
    amount, setAmount,
    category, setCategory,
    date, setDate,
    description, setDescription,
    viewExpense, setViewExpense,
    isViewMode, setIsViewMode,
    showDeleteModal, setShowDeleteModal,
    expenseToDelete, setExpenseToDelete,
    showSuccess, setShowSuccess,
    currentPage, setCurrentPage,
    handleViewExpense,
    resetForm,
    closeModal,
    handleDeleteExpense,
    confirmDelete,
    handleAddExpense,
    filteredExpenses,
    paginatedExpenses,
    totalExpenses,
    highestExpense,
    totalCount,
    categoryCount,
    monthlyChange,
    monthlyChangeLabel,
    categoryData,
  } = useExpenses();

  if (isViewMode && viewExpense) {
    return (
      <ExpenseView
        viewExpense={viewExpense}
        setIsViewMode={setIsViewMode}
        setViewExpense={setViewExpense}
        setEditingId={setEditingId}
        setTitle={setTitle}
        setAmount={setAmount}
        setCategory={setCategory}
        setDate={setDate}
        setDescription={setDescription}
        expenses={expenses}
        setEditingIndex={setEditingIndex}
        setShowModal={setShowModal}
        setExpenseToDelete={setExpenseToDelete}
        setShowDeleteModal={setShowDeleteModal}
        showDeleteModal={showDeleteModal}
        confirmDelete={confirmDelete}
        showSuccess={showSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#020817] text-white flex overflow-hidden">
      <div className="fixed top-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-200px] left-[-100px] w-[400px] h-[400px] bg-indigo-500/20 blur-[140px] rounded-full pointer-events-none" />

      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1600px] mx-auto px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold text-white">Expenses</h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${monthlyChange >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                  {monthlyChange >= 0 ? "+" : ""}{monthlyChange.toFixed(1)}% this month
                </span>
                <span className="text-slate-400 text-sm">Updated just now</span>
              </div>
              <p className="text-slate-400 mt-2 max-w-2xl">
                Organize expenses, review category spend, and manage cash flow from a single dashboard.
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition"
            >
              + Add Expense
            </button>
          </div>

          <div className="grid gap-6 xl:grid-cols-[2fr_420px] mb-8">
            <ExpenseChart expenses={filteredExpenses} />
            <ExpenseStats
              totalExpenses={totalExpenses}
              totalCount={totalCount}
              highestExpense={highestExpense}
              monthlyChangeLabel={monthlyChangeLabel}
              categories={categoryData}
            />
          </div>

          <ExpenseFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />

          <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Recent Expenses</h2>
            
            <ExpenseTable
              paginatedExpenses={paginatedExpenses}
              setIsViewMode={setIsViewMode}
              setEditingIndex={setEditingIndex}
              setEditingId={setEditingId}
              setTitle={setTitle}
              setAmount={setAmount}
              setCategory={setCategory}
              setDate={setDate}
              setDescription={setDescription}
              setShowModal={setShowModal}
              setExpenseToDelete={setExpenseToDelete}
              setShowDeleteModal={setShowDeleteModal}
              handleViewExpense={handleViewExpense}
            />

            <ExpensePagination 
              filteredExpenses={filteredExpenses}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            />
          </div>

          <DeleteConfirmationModal 
            showDeleteModal={showDeleteModal}
            setShowDeleteModal={setShowDeleteModal}
            setExpenseToDelete={setExpenseToDelete}
            confirmDelete={confirmDelete}
          />

          <SuccessToast showSuccess={showSuccess} />

          <ExpenseFormModal 
            showModal={showModal}
            isViewMode={isViewMode}
            editingIndex={editingIndex}
            closeModal={closeModal}
            handleAddExpense={handleAddExpense}
            title={title}
            setTitle={setTitle}
            amount={amount}
            setAmount={setAmount}
            category={category}
            setCategory={setCategory}
            categories={categories}
            customCategory={customCategory}
            setCustomCategory={setCustomCategory}
            date={date}
            setDate={setDate}
            description={description}
            setDescription={setDescription}
          />
        </div>
      </main>
    </div>
  );
}