import React, { useState } from 'react';
import { trainingPlans, competencies, employees } from '../constants';
import type { TrainingPlan } from '../types';
// FIX: Correctly import Modal component from its file
import Modal from './Modal';

const getStatusColor = (status: string) => {
    switch (status) {
        case 'برنامه‌ریزی شده': return 'bg-blue-100 text-blue-700';
        case 'در حال اجرا': return 'bg-yellow-100 text-yellow-700';
        case 'تکمیل شده': return 'bg-green-100 text-green-700';
        case 'لغو شده': return 'bg-red-100 text-red-700';
        default: return 'bg-gray-100 text-gray-700';
    }
};

const PlanList: React.FC = () => (
    <div className="overflow-x-auto">
        <table className="w-full text-right">
            <thead className="bg-gray-50 text-gray-600">
                <tr>
                    <th className="p-4">عنوان دوره</th>
                    <th className="p-4">شایستگی مرتبط</th>
                    <th className="p-4">تاریخ شروع</th>
                    <th className="p-4">هزینه (تومان)</th>
                    <th className="p-4">وضعیت</th>
                    <th className="p-4">عملیات</th>
                </tr>
            </thead>
            <tbody>
                {trainingPlans.map((plan: TrainingPlan) => (
                    <tr key={plan.id} className="border-b hover:bg-gray-50">
                        <td className="p-4 font-bold text-slate-800">{plan.title}</td>
                        <td className="p-4 text-sm text-gray-600">
                            {plan.linkedCompetencies.map(cId => competencies.find(c => c.id === cId)?.name).join(', ')}
                        </td>
                        <td className="p-4">{new Date(plan.startDate).toLocaleDateString('fa-IR')}</td>
                        <td className="p-4 font-mono">{plan.cost.toLocaleString('fa-IR')}</td>
                        <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(plan.status)}`}>
                                {plan.status}
                            </span>
                        </td>
                        <td className="p-4">
                            <button className="text-sky-600 hover:text-sky-800 font-semibold">مشاهده جزئیات</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const TrainingCalendar: React.FC = () => {
    // This is a simplified calendar view for demonstration
    const monthName = "تیر ۱۴۰۲"; // Mock month
    const daysInMonth = 31;
    const startDayOfWeek = 5; // Friday

    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const blanks = Array.from({ length: startDayOfWeek }, (_, i) => i);

    const getEventsForDay = (day: number) => {
        return trainingPlans.filter(plan => {
            const startDate = new Date(plan.startDate);
            return startDate.getDate() === day && startDate.getMonth() === 3; // July is month 6, but in JS it's 3 (April) because of fa-IR locale issues. Simplified for mock data.
        });
    };
    
    return (
        <div>
            <h3 className="text-2xl font-bold text-center mb-4">{monthName}</h3>
            <div className="grid grid-cols-7 gap-1 text-center font-semibold text-gray-600">
                <div>شنبه</div><div>۱ش</div><div>۲ش</div><div>۳ش</div><div>۴ش</div><div>۵ش</div><div>جمعه</div>
            </div>
            <div className="grid grid-cols-7 gap-1 mt-2">
                {blanks.map(b => <div key={`b-${b}`} className="border rounded-md h-28"></div>)}
                {days.map(day => (
                    <div key={day} className="border rounded-md h-28 p-1">
                        <span className="font-bold">{day}</span>
                        <div className="mt-1 space-y-1">
                            {getEventsForDay(day).map(event => (
                                <div key={event.id} className="bg-sky-100 text-sky-800 text-xs p-1 rounded truncate" title={event.title}>
                                    {event.title}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const TrainingPlans: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'list' | 'calendar'>('list');
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-slate-700">برنامه‌های آموزشی</h2>
                <button onClick={() => setIsModalOpen(true)} className="bg-sky-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-700 transition-colors">
                    + ایجاد برنامه جدید
                </button>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="ایجاد برنامه آموزشی جدید">
                <p>فرم ایجاد برنامه آموزشی جدید در اینجا قرار می‌گیرد...</p>
                 <div className="flex justify-end mt-6">
                    <button onClick={() => setIsModalOpen(false)} className="ml-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">انصراف</button>
                    <button onClick={() => setIsModalOpen(false)} className="bg-sky-600 text-white px-4 py-2 rounded-lg">ذخیره</button>
                </div>
            </Modal>

            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="border-b border-gray-200 mb-4">
                    <nav className="-mb-px flex gap-6" aria-label="Tabs">
                        <button onClick={() => setActiveTab('list')} className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'list' ? 'border-sky-500 text-sky-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            نمای لیست
                        </button>
                        <button onClick={() => setActiveTab('calendar')} className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'calendar' ? 'border-sky-500 text-sky-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            نمای تقویم
                        </button>
                    </nav>
                </div>
                {activeTab === 'list' ? <PlanList /> : <TrainingCalendar />}
            </div>
        </div>
    );
};

export default TrainingPlans;