import React, { useState } from 'react';
import { employees, competencies, trainingNeeds } from '../constants';
import type { Employee } from '../types';
// FIX: Correctly import Modal component from its file
import Modal from './Modal';

const CompetencyGapBar: React.FC<{ current: number, required: number }> = ({ current, required }) => {
    const percentage = required > 0 ? (current / required) * 100 : 100;
    const gap = required - current;

    return (
        <div className="w-full bg-gray-200 rounded-full h-6 relative" title={`سطح فعلی: ${current}, سطح مورد نیاز: ${required}`}>
            <div 
                className={`h-6 rounded-full text-center text-white text-xs leading-6 ${gap > 0 ? 'bg-amber-500' : 'bg-green-500'}`}
                style={{ width: `${percentage}%` }}
            >
                {current}/{required}
            </div>
            {gap > 0 && <div className="absolute top-0 right-0 text-red-600 font-bold text-xs p-1" style={{left: `${percentage + 2}%`}}>شکاف: {gap}</div>}
        </div>
    );
}

const NeedsList: React.FC = () => {
    const getCompetencyName = (id: string) => competencies.find(c => c.id === id)?.name || 'نامشخص';
    const getEmployeeName = (id: string) => employees.find(e => e.id === id)?.name || 'نامشخص';
    
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-right">
                <thead className="bg-gray-50 text-gray-600">
                    <tr>
                        <th className="p-3">نام کارمند</th>
                        <th className="p-3">شایستگی مورد نیاز</th>
                        <th className="p-3">میزان شکاف</th>
                        <th className="p-3">اولویت</th>
                        <th className="p-3">وضعیت</th>
                        <th className="p-3">تاریخ شناسایی</th>
                    </tr>
                </thead>
                <tbody>
                    {trainingNeeds.map(need => (
                        <tr key={need.id} className="border-b hover:bg-gray-50">
                            <td className="p-3 font-semibold">{getEmployeeName(need.employeeId)}</td>
                            <td className="p-3">{getCompetencyName(need.competencyId)}</td>
                            <td className="p-3 font-mono text-center">{need.gap}</td>
                            <td className="p-3">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    need.priority === 'بالا' ? 'bg-red-100 text-red-700' :
                                    need.priority === 'متوسط' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-green-100 text-green-700'
                                }`}>{need.priority}</span>
                            </td>
                             <td className="p-3">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    need.status === 'باز' ? 'bg-blue-100 text-blue-700' :
                                    need.status === 'در برنامه' ? 'bg-purple-100 text-purple-700' :
                                    'bg-gray-200 text-gray-700'
                                }`}>{need.status}</span>
                            </td>
                            <td className="p-3">{new Date(need.identifiedDate).toLocaleDateString('fa-IR')}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const CompetencyMatrix: React.FC = () => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-2 border text-right font-semibold text-gray-700">کارمند</th>
                        {competencies.map(c => <th key={c.id} className="p-2 border font-semibold text-gray-600 w-32" title={c.description}>{c.name}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id} className="hover:bg-gray-50">
                            <td className="p-2 border font-bold text-slate-800">{emp.name}</td>
                            {competencies.map(comp => {
                                const empComp = emp.competencies.find(ec => ec.competencyId === comp.id);
                                if (!empComp) return <td key={comp.id} className="p-2 border text-center bg-gray-50">-</td>;
                                
                                const gap = empComp.requiredLevel - empComp.currentLevel;
                                let colorClass = 'bg-green-100 text-green-800';
                                if (gap > 0) colorClass = 'bg-red-100 text-red-800';
                                if (gap > 1) colorClass = 'bg-red-200 text-red-900';

                                return (
                                    <td key={comp.id} className={`p-2 border text-center font-mono font-semibold ${colorClass}`}>
                                        {empComp.currentLevel}/{empComp.requiredLevel}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


const NeedsAnalysis: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'list' | 'matrix'>('list');
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-3xl font-bold text-slate-700">تحلیل و نیازسنجی آموزشی</h2>
                <button onClick={() => setIsModalOpen(true)} className="bg-sky-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-700 transition-colors">
                    + شناسایی نیاز جدید
                </button>
            </div>
            
             <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="شناسایی نیاز آموزشی جدید">
                <p>فرم شناسایی نیاز آموزشی در اینجا قرار می‌گیرد...</p>
                 <div className="flex justify-end mt-6">
                    <button onClick={() => setIsModalOpen(false)} className="ml-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">انصراف</button>
                    <button onClick={() => setIsModalOpen(false)} className="bg-sky-600 text-white px-4 py-2 rounded-lg">ذخیره</button>
                </div>
            </Modal>

            <div className="bg-white p-6 rounded-xl shadow-md">
                 <div className="border-b border-gray-200 mb-4">
                    <nav className="-mb-px flex gap-6" aria-label="Tabs">
                        <button onClick={() => setActiveTab('list')} className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'list' ? 'border-sky-500 text-sky-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            لیست نیازها
                        </button>
                        <button onClick={() => setActiveTab('matrix')} className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'matrix' ? 'border-sky-500 text-sky-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            ماتریس شایستگی
                        </button>
                    </nav>
                </div>

                {activeTab === 'list' ? <NeedsList /> : <CompetencyMatrix />}
            </div>
        </div>
    );
};

export default NeedsAnalysis;