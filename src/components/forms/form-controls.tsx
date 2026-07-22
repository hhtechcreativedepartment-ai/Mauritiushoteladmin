import { ChevronDown } from "lucide-react";
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface FieldProps { label: string; hint?: string; error?: string; id: string }
export function Field({ label, hint, error, id, children }: FieldProps & { children: React.ReactNode }) {
  return <div className="field"><label htmlFor={id}>{label}</label>{children}{(hint || error) && <p className={error ? "field__error" : "field__hint"}>{error ?? hint}</p>}</div>;
}
export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) { return <input className={cn("input", className)} {...props} /> }
export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) { return <textarea className={cn("input textarea", className)} {...props} /> }
export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <div className="select-wrap"><select className={cn("input select", className)} {...props}>{children}</select><ChevronDown size={16} aria-hidden="true" /></div>;
}
export function Checklist({ legend, options }: { legend: string; options: string[] }) {
  return <fieldset className="checklist"><legend>{legend}</legend>{options.map((option, index) => <label key={option}><input type="checkbox" defaultChecked={index === 0} /><span aria-hidden="true" />{option}</label>)}</fieldset>;
}
