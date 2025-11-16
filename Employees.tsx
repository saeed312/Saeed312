import React, { useState } from 'react';
import { employees, trainingRecords, trainingPlans, competencies } from '../constants';
import type { Employee } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const IndividualProfile: React.FC<{ employee: Employee, onBack: () => void }> = ({ employee, onBack }) => {
    const employeeRecords = trainingRecords.filter(r => r.employeeId === employee.id);
    
    const competencyData = employee.competencies.map(ec => {
        const competency = competencies.find(c => c.id === ec.competencyId);
        return {
            subject: competency?.name || 'نامشخص',
            A: ec.currentLevel,
            B: ec.requiredLevel,
            fullMark: 5
        };
    });

    return (
        <div>
            <button onClick={onBack} className="flex items-center gap-2 text-sky-600 font-semibold mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                بازگشت به لیست کارکنان
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-md text-center">
                        <img src={employee.avatar} alt={employee.name} className="w-32 h-32 rounded-full mx-auto mb-4 ring-4 ring-sky-200" />
                        <h2 className="text-2xl font-bold text-slate-800">{employee.name}</h2>
                        <p className="text-gray-500">{employee.jobTitle}</p>
                        <p className="text-sm text-gray-400 mt-1">{employee.department}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="font-bold text-lg mb-4 border-b pb-2">اطلاعات پرسنلی</h3>
                        <div className="space-y-3 text-sm">
                           <p><strong className="text-gray-600">تاریخ استخدام:</strong> {new Date(employee.hireDate).toLocaleDateString('fa-IR')}</p>
                           <p><strong className="text-gray-600">مدیر مستقیم:</strong> {employee.manager || '-'}</p>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2 space-y-6">
                     <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="font-bold text-lg mb-4">نمودار شایستگی‌ها</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={competencyData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" tick={{ fontFamily: 'Vazirmatn' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 5]} />
                                <Radar name="سطح مورد نیاز" dataKey="B" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                                <Radar name="سطح فعلی" dataKey="A" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                                <Legend formatter={(value) => <span className="text-gray-600">{value}</span>}/>
                                <Tooltip contentStyle={{fontFamily: 'Vazirmatn'}} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="font-bold text-lg mb-4">تاریخچه آموزش</h3>
                        <ul className="space-y-3">
                            {employeeRecords.map(rec => {
                                const plan = trainingPlans.find(p => p.id === rec.trainingPlanId);
                                return (
                                    <li key={rec.id} className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold text-slate-800">{plan?.title}</p>
                                            <p className="text-sm text-gray-500">تاریخ تکمیل: {new Date(rec.completionDate).toLocaleDateString('fa-IR')}</p>
                                        </div>
                                        <span className="font-mono font-semibold text-sky-700">نمره: {rec.finalScore || '-'}</span>
                                    </li>
                                )
                            })}
                             {employeeRecords.length === 0 && <p className="text-gray-500 text-center py-4">سابقه‌ای یافت نشد.</p>}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}


const EmployeesPage: React.FC = () => {
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

    if (selectedEmployee) {
        return <IndividualProfile employee={selectedEmployee} onBack={() => setSelectedEmployee(null)} />;
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-700">لیست کارکنان</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {employees.map(employee => (
                    <div key={employee.id} className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-pointer" onClick={() => setSelectedEmployee(employee)}>
                        <div className="flex items-center gap-4">
                            <img src={employee.avatar} alt={employee.name} className="w-16 h-16 rounded-full" />
                            <div>
                                <h3 className="font-bold text-lg text-slate-800">{employee.name}</h3>
                                <p className="text-gray-500">{employee.jobTitle}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EmployeesPage;