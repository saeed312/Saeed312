import React, { useState } from 'react';
import { evaluations, trainingPlans, employees } from '../constants';
import type { Evaluation } from '../types';
// FIX: Correctly import Modal component from its file
import Modal from './Modal';


const Evaluations: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const getTrainingTitle = (id: string) => trainingPlans.find(tp => tp.id === id)?.title || 'نامشخص';
    const getEmployeeName = (id: string) => employees.find(e => e.id === id)?.name || 'نامشخص';

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-slate-700">ارزشیابی اثربخشی آموزش</h2>
                 <button onClick={() => setIsModalOpen(true)} className="bg-sky-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-700 transition-colors">
                    + ثبت ارزشیابی جدید
                </button>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="ثبت ارزشیابی جدید">
                <p>فرم ثبت ارزشیابی اثربخشی آموزش در اینجا قرار می‌گیرد...</p>
                 <div className="flex justify-end mt-6">
                    <button onClick={() => setIsModalOpen(false)} className="ml-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">انصراف</button>
                    <button onClick={() => setIsModalOpen(false)} className="bg-sky-600 text-white px-4 py-2 rounded-lg">ذخیره</button>
                </div>
            </Modal>
            
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-right">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="p-3">دوره آموزشی</th>
                                <th className="p-3">کارمند</th>
                                <th className="p-3 text-center">سطح ۱: واکنش</th>
                                <th className="p-3 text-center">سطح ۲: یادگیری</th>
                                <th className="p-3">سطح ۳: رفتار</th>
                                <th className="p-3">سطح ۴: نتایج</th>
                            </tr>
                        </thead>
                        <tbody>
                            {evaluations.map((ev: Evaluation) => (
                                <tr key={ev.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-bold text-slate-800">{getTrainingTitle(ev.trainingPlanId)}</td>
                                    <td className="p-3">{getEmployeeName(ev.employeeId)}</td>
                                    <td className="p-3 text-center font-mono font-semibold">{ev.reactionScore}/5</td>
                                    <td className="p-3 text-center font-mono font-semibold">{ev.postTestScore}%</td>
                                    <td className="p-3 text-sm text-gray-600 truncate max-w-xs" title={ev.behaviorChangeNotes}>{ev.behaviorChangeNotes}</td>
                                    <td className="p-3 text-sm text-gray-600 truncate max-w-xs" title={ev.impactOnKpi}>{ev.impactOnKpi}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {evaluations.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">هیچ ارزشیابی ثبت نشده است.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Evaluations;