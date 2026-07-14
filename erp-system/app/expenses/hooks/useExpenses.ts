import { useState, useEffect, type FormEvent } from "react";
import { ExpenseItem } from "../types";
import { defaultCategories } from "../constants";

export function useExpenses() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [categories, setCategories] = useState<string[]>(defaultCategories);
  const [customCategory, setCustomCategory] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Utilities");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [viewExpense, setViewExpense] = useState<ExpenseItem | null>(null);
  const [isViewMode, setIsViewMode] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedDate, expenses]);

  const handleViewExpense = (expenseId: number) => {
    const expense = expenses.find((e) => e.id === expenseId);
    if (!expense) return;
    setViewExpense(expense);
    setIsViewMode(true);
  };

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setCategory("Utilities");
    setDate("");
    setDescription("");
    setCustomCategory("");
    setEditingId(null);
    setEditingIndex(null);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleDeleteExpense = async (expenseId: number) => {
    try {
      console.log("Deleting ID:", expenseId);
      const response = await fetch(`/api/expenses/${expenseId}`, {
        method: "DELETE",
      });

      console.log("STATUS:", response.status);

      const data = await response.json();
      console.log("DATA:", data);

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete expense");
      }

      setExpenses((prev) => prev.filter((expense) => expense.id !== expenseId));
    } catch (error) {
      console.error(error);
    }
  };

  const confirmDelete = async () => {
    if (expenseToDelete === null) return;
    
    await handleDeleteExpense(expenseToDelete);
    
    setShowDeleteModal(false);
    setExpenseToDelete(null);
    setViewExpense(null);
    setIsViewMode(false);
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  useEffect(() => {
    fetch("/api/expenses")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch expenses from API");
        }
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("API response is not an array");
        }
        const formattedExpenses = data.map((expense: any) => ({
          id: expense.id,
          title: expense.description,
          category: expense.category?.name || "Unknown",
          amount: Number(expense.amount) || 0,
          date: expense.expense_date.split("T")[0],
          status: "Approved",
          notes: expense.notes || "",
          attachment_url: expense.attachment_url || "",
          created_by: expense.created_by || 1,
        }));

        setExpenses(formattedExpenses);
        setCategories((prevCategories) =>
          Array.from(
            new Set([
              ...defaultCategories,
              ...formattedExpenses.map((expense: ExpenseItem) => expense.category),
            ])
          )
        );
      })
      .catch((error) => {
        console.error("Failed to load expenses:", error);
      });
  }, []);

  const handleAddExpense = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (category === "__new__" && !customCategory.trim()) {
      alert("Please enter category name");
      return;
    }

    const finalCategory = category === "__new__" ? customCategory.trim() : category;

    if (!title || !amount || !date) return;

    const payload = {
      description: title,
      amount,
      date,
      notes: description,
      category: finalCategory,
    };

    if (editingId !== null) {
      const response = await fetch(`/api/expenses/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        console.error("Failed to update expense");
        return;
      }

      const updatedExpense = await response.json();
      const updatedRecord = {
        id: updatedExpense.id,
        title: updatedExpense.description,
        category: updatedExpense.category?.name || finalCategory,
        amount: Number(updatedExpense.amount) || 0,
        date: updatedExpense.expense_date.split("T")[0],
        status: "Approved",
        notes: updatedExpense.notes || "",
        attachment_url: updatedExpense.attachment_url || "",
        created_by: updatedExpense.created_by || 1,
      };

      setExpenses((current) =>
        current.map((expense) => (expense.id === updatedRecord.id ? updatedRecord : expense))
      );
      setCategories((prev) => Array.from(new Set([...prev, finalCategory])));
      closeModal();
      return;
    }

    const response = await fetch("/api/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("SAVE ERROR:", errorData);
      alert(JSON.stringify(errorData));
      return;
    }

    const savedExpense = await response.json();
    const newExpense: ExpenseItem = {
      id: savedExpense.id,
      title: savedExpense.description,
      category: savedExpense.category?.name || finalCategory,
      amount: Number(savedExpense.amount) || 0,
      date: savedExpense.expense_date.split("T")[0],
      status: "Approved",
      notes: savedExpense.notes || "",
      attachment_url: savedExpense.attachment_url || "",
      created_by: savedExpense.created_by || 1,
    };

    setExpenses((current) => [newExpense, ...current]);
    setCategories((prev) => Array.from(new Set([...prev, finalCategory])));
    closeModal();
  };

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(expense.amount).includes(searchTerm) ||
      expense.date?.includes(searchTerm);

    const matchesCategory = selectedCategory === "All" || expense.category === selectedCategory;

    let matchesDate = true;
    if (selectedDate) {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const day = String(selectedDate.getDate()).padStart(2, "0");
      const localDateString = `${year}-${month}-${day}`;
      matchesDate = expense.date === localDateString;
    }

    return matchesSearch && matchesCategory && matchesDate;
  });

  const totalPages = Math.ceil(filteredExpenses.length / 10);
  const safePage = Math.max(1, Math.min(currentPage, totalPages || 1));
  const startIndex = (safePage - 1) * 10;
  const paginatedExpenses = filteredExpenses.slice(startIndex, startIndex + 10);

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const highestExpense = filteredExpenses.length > 0 ? Math.max(...filteredExpenses.map((e) => Number(e.amount || 0))) : 0;
  const totalCount = filteredExpenses.length;
  const categoryCount = new Set(filteredExpenses.map((expense) => expense.category)).size;
  
  const currentDate = new Date();
  const currentMonthKey = `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}`;
  const previousMonthDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
  const previousMonthKey = `${previousMonthDate.getFullYear()}-${previousMonthDate.getMonth() + 1}`;

  const monthTotals = filteredExpenses.reduce((acc: Record<string, number>, expense) => {
    if (!expense.date) return acc;
    const parsed = new Date(expense.date);
    if (Number.isNaN(parsed.getTime())) return acc;
    const monthKey = `${parsed.getFullYear()}-${parsed.getMonth() + 1}`;
    acc[monthKey] = (acc[monthKey] || 0) + Number(expense.amount || 0);
    return acc;
  }, {});

  const currentMonthTotal = monthTotals[currentMonthKey] || 0;
  const previousMonthTotal = monthTotals[previousMonthKey] || 0;

  const monthlyChange =
    previousMonthTotal === 0
      ? currentMonthTotal === 0
        ? 0
        : 100
      : ((currentMonthTotal - previousMonthTotal) / previousMonthTotal) * 100;

  const monthlyChangeLabel =
    monthlyChange === 0
      ? "↔ Stable"
      : monthlyChange > 0
      ? `📈 +${monthlyChange.toFixed(1)}%`
      : `📉 ${monthlyChange.toFixed(1)}%`;

  const categoryData = Object.entries(
    filteredExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + Number(expense.amount);
      return acc;
    }, {} as Record<string, number>)
  )
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpenses > 0 ? ((amount / totalExpenses) * 100).toFixed(1) : "0",
    }))
    .sort((a, b) => b.amount - a.amount);

  return {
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
  };
}
