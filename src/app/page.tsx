"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, Plus, Search, Settings, LayoutDashboard, Home, Download, Moon, Sun, User, CheckCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { askAI } from "@/lib/ai";
import { Toast } from "@/components/Toast";
import { VoiceButton } from "@/components/VoiceButton";
import { FormCard } from "@/components/FormCard";
import { Skeleton, FormCardSkeleton } from "@/components/Skeleton";

interface FormField {
  label: string;
  value: string;
  type: "text" | "email" | "tel" | "address" | "date" | "number";
}

interface FormEntry {
  id: string;
  title: string;
  fields: FormField[];
  status: "completed" | "draft";
  createdAt: string;
  updatedAt: string;
}

const INITIAL_FORMS: FormEntry[] = [
  {
    id: "1",
    title: "Customer Registration - Sarah Chen",
    fields: [
      { label: "Full Name", value: "Sarah Chen", type: "text" },
      { label: "Email", value: "sarah.chen@techcorp.com", type: "email" },
      { label: "Phone", value: "+1 (555) 123-4567", type: "tel" },
      { label: "Address", value: "123 Innovation Drive, San Francisco, CA 94105", type: "address" },
      { label: "Company", value: "TechCorp Industries", type: "text" },
    ],
    status: "completed",
    createdAt: "2024-03-15T10:30:00Z",
    updatedAt: "2024-03-15T11:45:00Z",
  },
  {
    id: "2",
    title: "Insurance Claim - Michael Rodriguez",
    fields: [
      { label: "Policy Number", value: "INS-2024-8842", type: "text" },
      { label: "Claimant Name", value: "Michael Rodriguez", type: "text" },
      { label: "Date of Incident", value: "2024-03-10", type: "date" },
      { label: "Claim Amount", value: "$2,450.00", type: "number" },
      { label: "Description", value: "Vehicle damage from hail storm on March 10th", type: "text" },
    ],
    status: "draft",
    createdAt: "2024-03-14T09:15:00Z",
    updatedAt: "2024-03-14T16:20:00Z",
  },
  {
    id: "3",
    title: "Medical Intake - Emily Watson",
    fields: [
      { label: "Patient Name", value: "Emily Watson", type: "text" },
      { label: "Date of Birth", value: "1988-07-22", type: "date" },
      { label: "Insurance", value: "BlueCross Premium", type: "text" },
      { label: "Emergency Contact", value: "James Watson (555) 987-6543", type: "tel" },
      { label: "Allergies", value: "Penicillin, Shellfish", type: "text" },
    ],
    status: "completed",
    createdAt: "2024-03-13T14:00:00Z",
    updatedAt: "2024-03-13T14:30:00Z",
  },
  {
    id: "4",
    title: "Job Application - David Park",
    fields: [
      { label: "Applicant Name", value: "David Park", type: "text" },
      { label: "Position", value: "Senior Product Designer", type: "text" },
      { label: "Email", value: "david.park@design.io", type: "email" },
      { label: "Portfolio", value: "https://davidpark.design", type: "text" },
      { label: "Years Experience", value: "8", type: "number" },
    ],
    status: "draft",
    createdAt: "2024-03-12T11:20:00Z",
    updatedAt: "2024-03-12T11:20:00Z",
  },
  {
    id: "5",
    title: "Event Registration - Conference 2024",
    fields: [
      { label: "Attendee Name", value: "Jennifer Liu", type: "text" },
      { label: "Ticket Type", value: "VIP Access", type: "text" },
      { label: "Dietary Requirements", value: "Vegetarian, Gluten-free", type: "text" },
      { label: "Company", value: "StartupXYZ", type: "text" },
      { label: "LinkedIn", value: "linkedin.com/in/jenniferliu", type: "text" },
    ],
    status: "completed",
    createdAt: "2024-03-11T08:45:00Z",
    updatedAt: "2024-03-11T09:00:00Z",
  },
  {
    id: "6",
    title: "Bank Account Opening - Robert Taylor",
    fields: [
      { label: "Account Type", value: "Business Checking", type: "text" },
      { label: "Business Name", value: "Taylor Consulting LLC", type: "text" },
      { label: "EIN", value: "98-7654321", type: "text" },
      { label: "Business Address", value: "456 Commerce St, Austin, TX 78701", type: "address" },
      { label: "Annual Revenue", value: "$450,000", type: "number" },
    ],
    status: "draft",
    createdAt: "2024-03-10T13:30:00Z",
    updatedAt: "2024-03-10T15:45:00Z",
  },
  {
    id: "7",
    title: "Shipping Details - Order #88392",
    fields: [
      { label: "Recipient", value: "Amanda Foster", type: "text" },
      { label: "Address", value: "789 Pine Avenue, Seattle, WA 98101", type: "address" },
      { label: "Phone", value: "(206) 555-0198", type: "tel" },
      { label: "Delivery Instructions", value: "Leave with doorman", type: "text" },
      { label: "Order Total", value: "$127.50", type: "number" },
    ],
    status: "completed",
    createdAt: "2024-03-09T16:00:00Z",
    updatedAt: "2024-03-09T16:15:00Z",
  },
  {
    id: "8",
    title: "Volunteer Signup - Community Garden",
    fields: [
      { label: "Volunteer Name", value: "Carlos Mendez", type: "text" },
      { label: "Availability", value: "Saturdays 9am-1pm", type: "text" },
      { label: "Skills", value: "Landscaping, Carpentry", type: "text" },
      { label: "Emergency Contact", value: "Maria Mendez (555) 234-5678", type: "tel" },
      { label: "Waiver Signed", value: "Yes", type: "text" },
    ],
    status: "completed",
    createdAt: "2024-03-08T10:00:00Z",
    updatedAt: "2024-03-08T10:30:00Z",
  },
  {
    id: "9",
    title: "Warranty Claim - Laptop Repair",
    fields: [
      { label: "Product Model", value: "ProBook X1", type: "text" },
      { label: "Serial Number", value: "SN88472910", type: "text" },
      { label: "Purchase Date", value: "2023-11-15", type: "date" },
      { label: "Issue Description", value: "Battery not holding charge beyond 2 hours", type: "text" },
      { label: "Store Location", value: "Best Buy - Downtown", type: "text" },
    ],
    status: "draft",
    createdAt: "2024-03-07T09:30:00Z",
    updatedAt: "2024-03-07T11:00:00Z",
  },
  {
    id: "10",
    title: "Membership Renewal - Fitness Plus",
    fields: [
      { label: "Member Name", value: "Lisa Thompson", type: "text" },
      { label: "Membership ID", value: "FP-77234", type: "text" },
      { label: "Plan Type", value: "Premium Annual", type: "text" },
      { label: "Payment Method", value: "Credit Card ending 4242", type: "text" },
      { label: "Renewal Date", value: "2024-04-01", type: "date" },
    ],
    status: "completed",
    createdAt: "2024-03-06T14:20:00Z",
    updatedAt: "2024-03-06T14:25:00Z",
  },
  {
    id: "11",
    title: "Rental Application - Unit 4B",
    fields: [
      { label: "Applicant", value: "Kevin Zhang", type: "text" },
      { label: "Current Address", value: "321 Oak Street, Boston, MA 02108", type: "address" },
      { label: "Monthly Income", value: "$6,500", type: "number" },
      { label: "Move-in Date", value: "2024-04-15", type: "date" },
      { label: "References", value: "Previous landlord: (617) 555-0143", type: "text" },
    ],
    status: "draft",
    createdAt: "2024-03-05T11:00:00Z",
    updatedAt: "2024-03-05T13:30:00Z",
  },
  {
    id: "12",
    title: "Donation Form - Wildlife Fund",
    fields: [
      { label: "Donor Name", value: "Rachel Green", type: "text" },
      { label: "Amount", value: "$250.00", type: "number" },
      { label: "Email", value: "rachel.green@email.com", type: "email" },
      { label: "Dedication", value: "In memory of Grandma Rose", type: "text" },
      { label: "Newsletter", value: "Subscribed", type: "text" },
    ],
    status: "completed",
    createdAt: "2024-03-04T08:15:00Z",
    updatedAt: "2024-03-04T08:20:00Z",
  },
];

export default function VoiceFillApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [forms, setForms] = useState<FormEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [userName, setUserName] = useState("Alex Morgan");
  const [isListening, setIsListening] = useState(false);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const [selectedForm, setSelectedForm] = useState<FormEntry | null>(null);
  const [showNewFormModal, setShowNewFormModal] = useState(false);
  const [newFormTitle, setNewFormTitle] = useState("");
  const [newFormTitleError, setNewFormTitleError] = useState("");
  const [editingForm, setEditingForm] = useState<FormEntry | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("voicefill-forms");
    const savedUser = localStorage.getItem("voicefill-user");
    const savedDark = localStorage.getItem("voicefill-darkmode");
    
    if (saved) {
      setForms(JSON.parse(saved));
    } else {
      setForms(INITIAL_FORMS);
    }
    
    if (savedUser) setUserName(savedUser);
    if (savedDark) setDarkMode(JSON.parse(savedDark));
    
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (forms.length > 0) {
      localStorage.setItem("voicefill-forms", JSON.stringify(forms));
    }
  }, [forms]);

  useEffect(() => {
    localStorage.setItem("voicefill-user", userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem("voicefill-darkmode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-US";
      
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      
      recognition.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript;
        await processVoiceCommand(transcript);
      };
      
      recognition.onerror = () => {
        setIsListening(false);
        setToast({ message: "Voice recognition error. Please try again.", type: "error" });
      };
      
      recognitionRef.current = recognition;
    }
  }, []);

  const processVoiceCommand = async (transcript: string) => {
    setIsProcessingVoice(true);
    try {
      const systemPrompt = `You are a form field parser. Extract field names and values from voice commands. 
      If the user says something like "Address field: 123 Main Street", extract field="address" and value="123 Main Street".
      If they say "Submit form" or "Save form", return action="submit".
      If they say "Clear field" or "Delete", return action="clear".
      Respond ONLY in JSON format: {"field": "fieldname", "value": "value"} or {"action": "actionname"}.`;
      
      const result = await askAI(`Parse this voice command: "${transcript}"`, systemPrompt);
      
      try {
        const parsed = JSON.parse(result);
        
        if (parsed.action === "submit" && editingForm) {
          handleSubmitForm();
        } else if (parsed.field && parsed.value && editingForm) {
          const fieldIndex = editingForm.fields.findIndex(
            f => f.label.toLowerCase().includes(parsed.field.toLowerCase()) || 
                 parsed.field.toLowerCase().includes(f.label.toLowerCase().split(" ")[0])
          );
          
          if (fieldIndex !== -1) {
            const updatedFields = [...editingForm.fields];
            updatedFields[fieldIndex].value = parsed.value;
            setEditingForm({ ...editingForm, fields: updatedFields });
            setToast({ message: `Updated ${updatedFields[fieldIndex].label}`, type: "success" });
          } else {
            setToast({ message: `Field "${parsed.field}" not found`, type: "error" });
          }
        } else {
          setToast({ message: "Command not recognized", type: "error" });
        }
      } catch {
        setToast({ message: "Could not parse command", type: "error" });
      }
    } catch (error) {
      setToast({ message: "AI processing failed", type: "error" });
    } finally {
      setIsProcessingVoice(false);
    }
  };

  const toggleVoice = () => {
    if (!recognitionRef.current) {
      setToast({ message: "Speech recognition not supported in this browser", type: "error" });
      return;
    }
    
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const filteredForms = forms
    .filter((form) => form.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "date") return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      if (sortBy === "name") return a.title.localeCompare(b.title);
      if (sortBy === "status") return a.status.localeCompare(b.status);
      return 0;
    });

  const handleDeleteForm = (id: string) => {
    setForms(forms.filter((f) => f.id !== id));
    setToast({ message: "Form deleted successfully", type: "success" });
    if (selectedForm?.id === id) {
      setSelectedForm(null);
      setEditingForm(null);
    }
  };

  const handleCreateForm = (e: React.FormEvent) => {
    e.preventDefault();
    setNewFormTitleError("");
    
    if (!newFormTitle.trim()) {
      setNewFormTitleError("Form title is required");
      return;
    }
    
    const newForm: FormEntry = {
      id: Date.now().toString(),
      title: newFormTitle,
      fields: [
        { label: "Full Name", value: "", type: "text" },
        { label: "Email", value: "", type: "email" },
        { label: "Phone", value: "", type: "tel" },
        { label: "Address", value: "", type: "address" },
        { label: "Notes", value: "", type: "text" },
      ],
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setForms([newForm, ...forms]);
    setNewFormTitle("");
    setShowNewFormModal(false);
    setToast({ message: "New form created", type: "success" });
    setSelectedForm(newForm);
    setEditingForm(newForm);
    setActiveTab("home");
  };

  const handleSubmitForm = () => {
    if (!editingForm) return;
    
    const hasErrors = editingForm.fields.some((f) => !f.value.trim() && f.type !== "text");
    if (hasErrors) {
      setToast({ message: "Please fill in all required fields", type: "error" });
      return;
    }
    
    const updated = forms.map((f) =>
      f.id === editingForm.id
        ? { ...editingForm, status: "completed" as const, updatedAt: new Date().toISOString() }
        : f
    );
    setForms(updated);
    setToast({ message: "Form submitted successfully", type: "success" });
    setSelectedForm(null);
    setEditingForm(null);
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(forms, null, 2);
    navigator.clipboard.writeText(dataStr);
    setToast({ message: "Data copied to clipboard", type: "success" });
  };

  const stats = {
    total: forms.length,
    completed: forms.filter((f) => f.status === "completed").length,
    draft: forms.filter((f) => f.status === "draft").length,
    completionRate: forms.length > 0 ? Math.round((forms.filter((f) => f.status === "completed").length / forms.length) * 100) : 0,
  };

  const renderHome = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Voice Forms</h1>
          <p className="text-[var(--text-secondary)] mt-1">Speak to fill forms hands-free</p>
        </div>
        <button
          onClick={() => setShowNewFormModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold rounded-lg transition-all shadow-lg shadow-emerald-500/25"
        >
          <Plus className="w-4 h-4" />
          New Form
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
          <input
            type="text"
            placeholder="Search forms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-10 pr-4 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none transition-colors"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="h-9 px-3 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-default)] text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
        >
          <option value="date">Sort by Date</option>
          <option value="name">Sort by Name</option>
          <option value="status">Sort by Status</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <FormCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredForms.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--bg-raised)] flex items-center justify-center mb-4">
            <Mic className="w-8 h-8 text-[var(--text-tertiary)]" />
          </div>
          <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">No forms found</h3>
          <p className="text-[var(--text-secondary)] mb-6 max-w-sm">
            Get started by creating your first voice-enabled form
          </p>
          <button
            onClick={() => setShowNewFormModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold rounded-lg transition-all"
          >
            Create your first form
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredForms.map((form) => (
            <FormCard
              key={form.id}
              form={form}
              onDelete={handleDeleteForm}
              onClick={() => {
                setSelectedForm(form);
                setEditingForm(form);
              }}
            />
          ))}
        </div>
      )}

      {editingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-xl p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">{editingForm.title}</h2>
              <button
                onClick={() => {
                  setEditingForm(null);
                  setSelectedForm(null);
                }}
                className="p-2 hover:bg-[var(--bg-hover)] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[var(--text-secondary)]" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6 p-3 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-default)]">
              <VoiceButton
                isListening={isListening}
                isProcessing={isProcessingVoice}
                onClick={toggleVoice}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {isListening ? "Listening..." : isProcessingVoice ? "Processing..." : "Tap to speak"}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Say "Address field: 123 Main Street" or "Submit form"
                </p>
              </div>
            </div>

            <form className="space-y-4">
              {editingForm.fields.map((field, idx) => (
                <div key={idx}>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                    {field.label}
                  </label>
                  <input
                    type={field.type === "number" ? "text" : field.type}
                    value={field.value}
                    onChange={(e) => {
                      const updated = { ...editingForm };
                      updated.fields[idx].value = e.target.value;
                      setEditingForm(updated);
                    }}
                    placeholder={`Enter ${field.label.toLowerCase()}...`}
                    className={cn(
                      "w-full h-9 px-3 rounded-lg bg-[var(--bg-base)] border text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition-colors",
                      formErrors[field.label] ? "border-[var(--color-error)]" : "border-[var(--border-default)] focus:border-[var(--accent)]"
                    )}
                  />
                  {formErrors[field.label] && (
                    <p className="mt-1 text-xs text-[var(--color-error)]">{formErrors[field.label]}</p>
                  )}
                </div>
              ))}
            </form>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setEditingForm(null)}
                className="flex-1 h-9 px-4 rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitForm}
                className="flex-1 h-9 px-4 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold transition-all"
              >
                Submit Form
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-xl p-6 animate-slide-up">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Create New Form</h2>
            <form onSubmit={handleCreateForm}>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                Form Title
              </label>
              <input
                type="text"
                value={newFormTitle}
                onChange={(e) => setNewFormTitle(e.target.value)}
                placeholder="e.g., Customer Registration"
                className={cn(
                  "w-full h-9 px-3 rounded-lg bg-[var(--bg-base)] border text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition-colors mb-1",
                  newFormTitleError ? "border-[var(--color-error)]" : "border-[var(--border-default)] focus:border-[var(--accent)]"
                )}
              />
              {newFormTitleError && (
                <p className="text-xs text-[var(--color-error)] mb-4">{newFormTitleError}</p>
              )}
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowNewFormModal(false);
                    setNewFormTitleError("");
                  }}
                  className="flex-1 h-9 px-4 rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-9 px-4 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold transition-all"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Dashboard</h1>
        <p className="text-[var(--text-secondary)] mt-1">Overview of your form activity</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <p className="text-sm text-[var(--text-secondary)] mb-1">Total Forms</p>
          <p className="text-2xl font-semibold text-[var(--text-primary)] tabular-nums">{stats.total}</p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <p className="text-sm text-[var(--text-secondary)] mb-1">Completed</p>
          <p className="text-2xl font-semibold text-[var(--color-success)] tabular-nums">{stats.completed}</p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <p className="text-sm text-[var(--text-secondary)] mb-1">Drafts</p>
          <p className="text-2xl font-semibold text-[var(--color-warning)] tabular-nums">{stats.draft}</p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <p className="text-sm text-[var(--text-secondary)] mb-1">Completion Rate</p>
          <p className="text-2xl font-semibold text-[var(--accent)] tabular-nums">{stats.completionRate}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <h3 className="font-medium text-[var(--text-primary)] mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {forms.slice(0, 5).map((form) => (
              <div key={form.id} className="flex items-center justify-between py-2 border-b border-[var(--border-default)] last:border-0">
                <div>
                  <p className="text-sm text-[var(--text-primary)] truncate max-w-[200px]">{form.title}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">
                    {new Date(form.updatedAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    form.status === "completed"
                      ? "bg-[var(--color-success)]/20 text-[var(--color-success)]"
                      : "bg-[var(--color-warning)]/20 text-[var(--color-warning)]"
                  )}
                >
                  {form.status}
                </span>
              </div>
            ))}
            {forms.length === 0 && (
              <p className="text-sm text-[var(--text-secondary)] text-center py-4">No activity yet</p>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <h3 className="font-medium text-[var(--text-primary)] mb-4">Status Breakdown</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-[var(--text-secondary)]">Completed</span>
                <span className="text-[var(--text-primary)]">{stats.completed}</span>
              </div>
              <div className="h-2 bg-[var(--bg-active)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-success)] rounded-full"
                  style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-[var(--text-secondary)]">Drafts</span>
                <span className="text-[var(--text-primary)]">{stats.draft}</span>
              </div>
              <div className="h-2 bg-[var(--bg-active)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-warning)] rounded-full"
                  style={{ width: `${stats.total > 0 ? (stats.draft / stats.total) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Settings</h1>
        <p className="text-[var(--text-secondary)] mt-1">Manage your preferences</p>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[var(--bg-active)]">
                <User className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <div>
                <h3 className="font-medium text-[var(--text-primary)]">Display Name</h3>
                <p className="text-sm text-[var(--text-secondary)]">Used throughout the application</p>
              </div>
            </div>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-48 h-9 px-3 rounded-lg bg-[var(--bg-base)] border border-[var(--border-default)] text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[var(--bg-active)]">
                {darkMode ? (
                  <Moon className="w-5 h-5 text-[var(--accent)]" />
                ) : (
                  <Sun className="w-5 h-5 text-[var(--accent)]" />
                )}
              </div>
              <div>
                <h3 className="font-medium text-[var(--text-primary)]">Dark Mode</h3>
                <p className="text-sm text-[var(--text-secondary)]">Toggle interface theme</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                "relative w-12 h-6 rounded-full transition-colors",
                darkMode ? "bg-[var(--accent)]" : "bg-[var(--bg-active)]"
              )}
            >
              <span
                className={cn(
                  "absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform",
                  darkMode ? "translate-x-6" : "translate-x-0"
                )}
              />
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-raised)] border border-[var(--border-default)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[var(--bg-active)]">
                <Download className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <div>
                <h3 className="font-medium text-[var(--text-primary)]">Export Data</h3>
                <p className="text-sm text-[var(--text-secondary)]">Download all your form data</p>
              </div>
            </div>
            <button
              onClick={handleExportData}
              className="px-4 py-2 rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors font-medium"
            >
              Export JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-40 h-14 border-b border-[var(--border-default)] bg-[var(--bg-overlay)]/80 backdrop-blur-xl">
        <div className="max-w-[1080px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
              <Mic className="w-4 h-4 text-black" />
            </div>
            <span className="font-semibold text-[var(--text-primary)]">VoiceFill</span>
          </div>

          <div className="flex items-center gap-1">
            {[
              { id: "home", label: "Home", icon: Home },
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "text-[var(--accent)] bg-[var(--accent)]/10"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-[var(--text-secondary)] hidden sm:block">{userName}</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-black font-semibold text-sm">
              {userName.charAt(0)}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-[1080px] mx-auto px-4 py-8">
        {activeTab === "home" && renderHome()}
        {activeTab === "dashboard" && renderDashboard()}
        {activeTab === "settings" && renderSettings()}
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}