import React from 'react';
import { trainingRecords, employees, trainingPlans } from '../constants';
import type { TrainingRecord } from '../types';

const Records: React.FC = () => {
    const getEmployeeName = (id: string) => employees.find(e => e.id === id)?.name || 'نامشخص';
    const getTrainingTitle = (id: string) => trainingPlans.find(tp => tp.id === id)?.title || 'نامشخص';

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h2 className="text-3xl font-bold text-slate-700">سوابق آموزشی کارکنان</h2>
                <div className="w-full md:w-auto flex items-center gap-2">
                    <input type="text" placeholder="جستجوی کارمند یا دوره..." className="w-full md:w-64 px-4 py-2 border rounded-lg focus:ring-sky-500 focus:border-sky-500"/>
                    <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors whitespace-nowrap">
                        خروجی اکسل
                    </button>
                </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-right">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-sm">
                            <tr>
                                <th className="p-4">نام کارمند</th>
                                <th className="p-4">عنوان دوره</th>
                                <th className="p-4">تاریخ تکمیل</th>
                                <th className="p-4">نمره نهایی</th>
                                <th className="p-4">گواهینامه</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trainingRecords.map((record: TrainingRecord) => (
                                <tr key={record.id} className="border-b hover:bg-gray-50">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src={employees.find(e => e.id === record.employeeId)?.avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
                                            <span className="font-bold text-slate-800">{getEmployeeName(record.employeeId)}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-gray-700">{getTrainingTitle(record.trainingPlanId)}</td>
                                    <td className="p-4">{new Date(record.completionDate).toLocaleDateString('fa-IR')}</td>
                                    <td className="p-4 font-mono font-semibold text-center">{record.finalScore || '-'}</td>
                                    <td className="p-4">
                                        {record.certificateUrl ? (
                                             <a href={record.certificateUrl} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-800 font-semibold">مشاهده</a>
                                        ) : (
                                            <span className="text-gray-400">-</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Records;