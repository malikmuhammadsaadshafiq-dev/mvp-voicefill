"use client";

import { FileText, Trash2, Calendar, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormField {
  label: string;
  value: string;
  type: string;
}

interface Form {
  id: string;
  title: string;
  fields: FormField[];
  status: "completed" | "draft";
  createdAt: string;
  updatedAt: string;
}

interface FormCardProps {
  form: Form;
  onDelete: (id: string) => void;
  onClick: () => void;
}

export function FormCard({ form, onDelete, onClick }: FormCardProps) {
  const completedFields = form.fields.filter((f) => f.value.trim() !== "").length;
  const totalFields = form.fields.length;
  const progress = Math.round((completedFields / totalFields) * 100);

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative p-4 rounded-xl border transition-all duration-200 cursor-pointer",
        "bg-[var(--bg-raised)] border-[var(--border-default)]",
        "hover:bg-[var(--bg-hover)] hover:border-[var(--border-strong)]"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[var(--bg-active)]">
            <FileText className="w-5 h-5 text-[var(--accent)]" />
          </div>
          <div>
            <h3 className="font-medium text-[var(--text-primary)] text-sm">{form.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Calendar className="w-3 h-3 text-[var(--text-tertiary)]" />
              <span className="text-xs text-[var(--text-tertiary)]">
                {new Date(form.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(form.id);
          }}
          className="p-2 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg hover:bg-[var(--color-error)]/20"
        >
          <Trash2 className="w-4 h-4 text-[var(--color-error)]" />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-secondary)]">
            {completedFields} of {totalFields} fields
          </span>
          <span className="text-[var(--accent)] font-medium">{progress}%</span>
        </div>
        <div className="h-1.5 bg-[var(--bg-active)] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {form.status === "completed" && (
        <div className="absolute top-2 right-2">
          <CheckCircle2 className="w-4 h-4 text-[var(--color-success)]" />
        </div>
      )}
    </div>
  );
}