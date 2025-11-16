import React, { useState, useEffect } from 'react';
import type { Form, FormSubmission } from '../types';
import { generateId } from '../utils';

interface FormViewerProps {
  forms: Form[];
  setSubmissions: React.Dispatch<React.SetStateAction<FormSubmission[]>>;
  formId?: string;
  navigate: (path: string) => void;
}

const FormViewer: React.FC<FormViewerProps> = ({ forms, setSubmissions, formId, navigate }) => {
  const [form, setForm] = useState<Form | null>(null);
  const [formData, setFormData] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const currentForm = forms.find(f => f.id === formId);
    if (currentForm) {
      setForm(currentForm);
    } else {
      // Form not found
    }
  }, [formId, forms]);

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    const newSubmission: FormSubmission = {
      id: generateId('sub'),
      formId: form.id,
      submittedAt: new Date().toISOString(),
      data: formData,
    };
    setSubmissions(prev => [...prev, newSubmission]);
    setSubmitted(true);
  };

  if (!form) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-600">فرم یافت نشد</h2>
        <p className="text-gray-500 mt-2">ممکن است لینک شما اشتباه باشد یا این فرم حذف شده باشد.</p>
      </div>
    );
  }

  if (submitted) {
    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg text-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-green-500 mx-auto mb-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            <h2 className="text-2xl font-bold text-slate-800">با تشکر!</h2>
            <p className="text-gray-600 mt-2">پاسخ شما با موفقیت ثبت شد.</p>
        </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-slate-800 border-b pb-4">{form.title}</h1>
      <p className="text-gray-600 my-4">{form.description}</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        {form.fields.map(field => (
          <div key={field.id}>
            <label className="block font-semibold mb-2 text-slate-700">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            {field.type === 'TEXT' && <input type="text" required={field.required} placeholder={field.placeholder} onChange={(e) => handleInputChange(field.id, e.target.value)} className="w-full p-2 border rounded-md focus:ring-sky-500 focus:border-sky-500" />}
            {field.type === 'EMAIL' && <input type="email" required={field.required} placeholder={field.placeholder} onChange={(e) => handleInputChange(field.id, e.target.value)} className="w-full p-2 border rounded-md focus:ring-sky-500 focus:border-sky-500" />}
            {field.type === 'NUMBER' && <input type="number" required={field.required} placeholder={field.placeholder} onChange={(e) => handleInputChange(field.id, e.target.value)} className="w-full p-2 border rounded-md focus:ring-sky-500 focus:border-sky-500" />}
            {field.type === 'TEXTAREA' && <textarea required={field.required} placeholder={field.placeholder} onChange={(e) => handleInputChange(field.id, e.target.value)} className="w-full p-2 border rounded-md focus:ring-sky-500 focus:border-sky-500" rows={4}></textarea>}
            {field.type === 'SELECT' && (
              <select required={field.required} onChange={(e) => handleInputChange(field.id, e.target.value)} className="w-full p-2 border bg-white rounded-md focus:ring-sky-500 focus:border-sky-500">
                <option value="">انتخاب کنید...</option>
                {field.options?.map(opt => <option key={opt.id} value={opt.value}>{opt.value}</option>)}
              </select>
            )}
            {field.type === 'RADIO' && (
              <div className="space-y-2">
                {field.options?.map(opt => (
                  <label key={opt.id} className="flex items-center gap-2">
                    <input type="radio" name={field.id} value={opt.value} required={field.required} onChange={(e) => handleInputChange(field.id, e.target.value)} className="text-sky-600 focus:ring-sky-500" />
                    <span>{opt.value}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
        <button type="submit" className="w-full bg-sky-600 text-white font-bold py-3 rounded-lg hover:bg-sky-700 transition">
          ارسال پاسخ
        </button>
      </form>
    </div>
  );
};

export default FormViewer;
