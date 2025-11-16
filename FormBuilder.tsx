import React, { useState, useEffect } from 'react';
import type { Form, FormField, FormFieldType, FormFieldOption } from '../types';
import { generateId } from '../utils';

interface FormBuilderProps {
  forms: Form[];
  setForms: React.Dispatch<React.SetStateAction<Form[]>>;
  formId?: string;
  navigate: (path: string) => void;
}

const FormBuilder: React.FC<FormBuilderProps> = ({ forms, setForms, formId, navigate }) => {
  const [form, setForm] = useState<Form | null>(null);

  useEffect(() => {
    const currentForm = forms.find(f => f.id === formId);
    if (currentForm) {
      setForm(currentForm);
    } else {
      // Handle case where formId is invalid or not found
      navigate('/');
    }
  }, [formId, forms, navigate]);

  const updateForm = (updatedForm: Form) => {
    setForm(updatedForm);
    setForms(prevForms => prevForms.map(f => f.id === formId ? updatedForm : f));
  };
  
  const handleFieldUpdate = (fieldId: string, updates: Partial<FormField>) => {
    if (!form) return;
    const updatedFields = form.fields.map(f => f.id === fieldId ? { ...f, ...updates } : f);
    updateForm({ ...form, fields: updatedFields });
  };
  
  const handleOptionChange = (fieldId: string, optionId: string, value: string) => {
      if (!form) return;
      const updatedFields = form.fields.map(field => {
          if (field.id === fieldId) {
              const updatedOptions = field.options?.map(opt => opt.id === optionId ? {...opt, value} : opt);
              return {...field, options: updatedOptions};
          }
          return field;
      });
      updateForm({ ...form, fields: updatedFields });
  };
  
  const addOption = (fieldId: string) => {
    if (!form) return;
    const newOption: FormFieldOption = { id: generateId('opt'), value: `گزینه جدید` };
    const updatedFields = form.fields.map(field => {
        if (field.id === fieldId) {
            return {...field, options: [...(field.options || []), newOption]};
        }
        return field;
    });
    updateForm({ ...form, fields: updatedFields });
  };

  const removeOption = (fieldId: string, optionId: string) => {
    if (!form) return;
    const updatedFields = form.fields.map(field => {
        if (field.id === fieldId) {
            const updatedOptions = field.options?.filter(opt => opt.id !== optionId);
            return {...field, options: updatedOptions};
        }
        return field;
    });
    updateForm({ ...form, fields: updatedFields });
  };

  const addField = (type: FormFieldType) => {
    if (!form) return;
    const newField: FormField = {
      id: generateId('field'),
      type,
      label: 'سوال بدون عنوان',
      required: false,
      placeholder: '',
      options: type === 'RADIO' || type === 'SELECT' ? [{ id: generateId('opt'), value: 'گزینه ۱' }] : undefined,
    };
    updateForm({ ...form, fields: [...form.fields, newField] });
  };
  
  const removeField = (fieldId: string) => {
      if (!form) return;
      updateForm({...form, fields: form.fields.filter(f => f.id !== fieldId)});
  };

  if (!form) return <div>در حال بارگذاری...</div>;

  const fieldTypes: { type: FormFieldType, label: string }[] = [
    { type: 'TEXT', label: 'متن کوتاه' },
    { type: 'TEXTAREA', label: 'متن بلند (پاراگراف)' },
    { type: 'EMAIL', label: 'ایمیل' },
    { type: 'NUMBER', label: 'عدد' },
    { type: 'RADIO', label: 'گزینه تکی (Radio)' },
    { type: 'SELECT', label: 'لیست کشویی (Select)' },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Field Palette */}
      <aside className="lg:w-1/4">
        <div className="bg-white p-4 rounded-lg shadow-md sticky top-24">
          <h3 className="font-bold text-lg mb-4 border-b pb-2">افزودن فیلد جدید</h3>
          <div className="grid grid-cols-2 gap-3">
            {fieldTypes.map(({ type, label }) => (
              <button key={type} onClick={() => addField(type)} className="p-3 bg-slate-100 rounded-md text-sm text-center hover:bg-slate-200 transition">
                {label}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Form Canvas */}
      <div className="lg:w-3/4">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <input
                type="text"
                value={form.title}
                onChange={(e) => updateForm({ ...form, title: e.target.value })}
                className="text-3xl font-bold w-full border-none focus:ring-0 p-0 mb-2"
                placeholder="عنوان فرم"
            />
            <textarea
                value={form.description}
                onChange={(e) => updateForm({ ...form, description: e.target.value })}
                className="text-gray-600 w-full border-none focus:ring-0 p-0 resize-none"
                placeholder="توضیحات فرم"
                rows={2}
            />
        </div>

        <div className="space-y-4">
          {form.fields.map(field => (
            <div key={field.id} className="bg-white p-5 rounded-lg shadow-md">
                <div className="flex justify-between items-start gap-4">
                    <input
                        type="text"
                        value={field.label}
                        onChange={(e) => handleFieldUpdate(field.id, { label: e.target.value })}
                        className="font-semibold text-lg w-full border-b-2 border-transparent focus:border-sky-500 outline-none"
                    />
                    <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1 text-sm text-gray-600 cursor-pointer">
                            <input type="checkbox" checked={field.required} onChange={(e) => handleFieldUpdate(field.id, { required: e.target.checked })} className="rounded text-sky-500 focus:ring-sky-500" />
                            <span>ضروری</span>
                        </label>
                        <button onClick={() => removeField(field.id)} className="text-gray-400 hover:text-red-500">
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
                        </button>
                    </div>
                </div>
              <input
                type="text"
                value={field.placeholder}
                onChange={(e) => handleFieldUpdate(field.id, { placeholder: e.target.value })}
                className="text-sm text-gray-500 w-full mt-2 border-b-2 border-transparent focus:border-gray-300 outline-none"
                placeholder="متن راهنما (Placeholder)"
              />
              {(field.type === 'RADIO' || field.type === 'SELECT') && (
                <div className="mt-4 space-y-2">
                    {field.options?.map(option => (
                        <div key={option.id} className="flex items-center gap-2">
                            <input type="radio" className="opacity-50" disabled />
                            <input type="text" value={option.value} onChange={(e) => handleOptionChange(field.id, option.id, e.target.value)} className="w-full text-sm border-b focus:border-sky-500 outline-none" />
                            <button onClick={() => removeOption(field.id, option.id)} className="text-gray-400 hover:text-red-500">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                    ))}
                    <button onClick={() => addOption(field.id)} className="text-sm text-sky-600 font-semibold mt-2">+ افزودن گزینه</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FormBuilder;
