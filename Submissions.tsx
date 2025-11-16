import React, { useState, useEffect } from 'react';
import type { Form, FormSubmission } from '../types';

interface SubmissionsProps {
  forms: Form[];
  submissions: FormSubmission[];
  formId?: string;
  navigate: (path: string) => void;
}

const Submissions: React.FC<SubmissionsProps> = ({ forms, submissions, formId, navigate }) => {
  const [form, setForm] = useState<Form | null>(null);
  const [formSubmissions, setFormSubmissions] = useState<FormSubmission[]>([]);

  useEffect(() => {
    const currentForm = forms.find(f => f.id === formId);
    if (currentForm) {
      setForm(currentForm);
      setFormSubmissions(submissions.filter(s => s.formId === formId));
    } else {
      navigate('/');
    }
  }, [formId, forms, submissions, navigate]);
  
  const downloadCSV = () => {
    if (!form || formSubmissions.length === 0) return;

    const headers = ['تاریخ ارسال', ...form.fields.map(f => f.label)];
    const rows = formSubmissions.map(sub => {
      const rowData = [new Date(sub.submittedAt).toLocaleString('fa-IR')];
      form.fields.forEach(field => {
        const answer = sub.data[field.id];
        rowData.push(Array.isArray(answer) ? answer.join(', ') : answer || '');
      });
      return rowData.join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${form.title}_submissions.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  if (!form) return <div>در حال بارگذاری...</div>;

  return (
    <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
                <h1 className="text-3xl font-bold text-slate-800">{form.title}</h1>
                <p className="text-gray-500 mt-1">پاسخ‌های دریافتی</p>
            </div>
            <button onClick={downloadCSV} className="bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-green-700 transition flex items-center gap-2" disabled={formSubmissions.length === 0}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                <span>خروجی CSV</span>
            </button>
        </div>
      
      {formSubmissions.length > 0 ? (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-right">
                    <thead className="bg-slate-50 text-sm text-slate-600">
                        <tr>
                            <th className="p-3">تاریخ ارسال</th>
                            {form.fields.map(field => <th key={field.id} className="p-3">{field.label}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {formSubmissions.map(sub => (
                            <tr key={sub.id} className="border-b hover:bg-slate-50">
                                <td className="p-3 text-sm text-gray-500 whitespace-nowrap">{new Date(sub.submittedAt).toLocaleString('fa-IR')}</td>
                                {form.fields.map(field => (
                                    <td key={field.id} className="p-3">
                                        {Array.isArray(sub.data[field.id]) 
                                            ? (sub.data[field.id] as string[]).join(', ') 
                                            : sub.data[field.id] || <span className="text-gray-400">-</span>}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-lg shadow-sm">
            <p className="text-gray-500">هنوز هیچ پاسخی برای این فرم ثبت نشده است.</p>
        </div>
      )}
    </div>
  );
};

export default Submissions;
