import { useState } from "react";
import { useRouter } from "next/navigation";

export type FormErrors = {
  name?: string;
  email?: string;
  phone?: string;
  gst_number?: string;
  pan_number?: string;
  payment_terms?: string;
  api?: string;
};

export function useAddSupplier() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    gst_number: "",
    pan_number: "",
    payment_terms: "",
    status: "ACTIVE",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalErrors, setModalErrors] = useState<string[]>([]);

  const countryCodes = [
    "+91", "+1", "+44", "+61", "+81",
    "+86", "+49", "+33", "+39", "+7",
    "+971", "+974", "+966", "+92", "+880",
    "+94", "+65", "+60", "+62", "+82",
    "+64", "+55", "+27", "+34", "+46"
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    let value = e.target.value;

    // Automatically capitalize GST & PAN input values
    if (e.target.name === "gst_number" || e.target.name === "pan_number") {
      value = value.toUpperCase();
    }

    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const validate = (): { isValid: boolean; messages: string[] } => {
    const tempErrors: FormErrors = {};
    const messages: string[] = [];
    let isValid = true;

    // Validate name (required)
    if (!formData.name || !formData.name.trim()) {
      tempErrors.name = "Business name is required.";
      messages.push("Business name is required.");
      isValid = false;
    }

    // Validate email (required & valid format)
    if (!formData.email || !formData.email.trim()) {
      tempErrors.email = "Email address is required.";
      messages.push("Email address is required.");
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        tempErrors.email = "Please enter a valid email address.";
        messages.push("Please enter a valid email address.");
        isValid = false;
      }
    }

    // Validate phone (required & 10 digits)
    if (!formData.phone || !formData.phone.trim()) {
      tempErrors.phone = "Phone number is required.";
      messages.push("Phone number is required.");
      isValid = false;
    } else {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(formData.phone.trim())) {
        tempErrors.phone = "Phone number must be exactly 10 digits.";
        messages.push("Phone number must be exactly 10 digits.");
        isValid = false;
      }
    }

    // Validate GST Number (optional)
    if (formData.gst_number && typeof formData.gst_number === "string" && formData.gst_number.trim()) {
      const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{3}$/;
      if (!gstRegex.test(formData.gst_number.trim())) {
        tempErrors.gst_number = "Invalid GST format (e.g. 09ABCDE1234F1Z5).";
        messages.push("Invalid GST format (e.g. 09ABCDE1234F1Z5).");
        isValid = false;
      }
    }

    // Validate PAN Number (required & valid format)
    if (!formData.pan_number || !formData.pan_number.trim()) {
      tempErrors.pan_number = "PAN number is required.";
      messages.push("PAN number is required.");
      isValid = false;
    } else {
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
      if (!panRegex.test(formData.pan_number.trim())) {
        tempErrors.pan_number = "Invalid PAN format (e.g. ABCDF1234E).";
        messages.push("Invalid PAN format (e.g. ABCDF1234E).");
        isValid = false;
      }
    }

    // Validate Payment Terms (required)
    if (!formData.payment_terms || !formData.payment_terms.trim()) {
      tempErrors.payment_terms = "Payment terms are required.";
      messages.push("Payment terms are required.");
      isValid = false;
    }

    setErrors(tempErrors);
    return { isValid, messages };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { isValid, messages } = validate();
    if (!isValid) {
      setModalErrors(messages);
      setShowModal(true);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const body = {
      tenant_id: 1, // replace with actual tenant id
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: `${formData.countryCode}${formData.phone.trim()}`,
      gst_number: formData.gst_number.trim() || null,
      pan_number: formData.pan_number.trim(),
      payment_terms: formData.payment_terms.trim(),
      status: formData.status,
    };

    try {
      const res = await fetch("/api/suppliers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create supplier");
      }

      router.push("/inventory/suppliers");
      router.refresh();
    } catch (error: any) {
      console.error(error);
      setErrors((prev) => ({
        ...prev,
        api: error.message || "An unexpected error occurred while saving the supplier.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    showModal,
    setShowModal,
    modalErrors,
    countryCodes,
    handleChange,
    handleSubmit
  };
}
