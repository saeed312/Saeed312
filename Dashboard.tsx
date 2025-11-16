import React from 'react';
import { trainingPlans, employees, trainingNeeds, competencies } from '../constants';
import { TrainingStatus, CompetencyCategory } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard: React.FC = () => {
    const statusCounts = trainingPlans.reduce((acc, plan) => {
        acc[plan.status] = (acc[plan.status] || 0) + 1;
        return acc;
    }, {} as Record<TrainingStatus, number>);

    const statusChartData = Object.entries(statusCounts).map(([name, value]) => ({ name, 'تعداد': value }));

    const totalCost = trainingPlans.reduce((sum, plan) => sum + plan.cost, 0);
    const totalBudget = 100000000; // Mock budget

    const competencyGaps = trainingNeeds
        .filter(n => n.status === 'باز')
        .map(need => {
            const competency = competencies.find(c => c.id === need.competencyId);
            return competency ? competency.category : null;
        })
        .reduce((acc, category) => {
            if (category) {
                acc[category] = (acc[category] || 0) + 1;
            }
            return acc;
        }, {} as Record<CompetencyCategory, number>);
    
    const gapChartData = Object.entries(competencyGaps).map(([name, value]) => ({ name, value }));
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];


    const StatCard: React.FC<{ title: string; value: string | number; description: string; icon: React.ReactNode }> = ({ title, value, description, icon }) => (
        <div className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4">
            <div className="bg-sky-100 text-sky-600 p-3 rounded-lg">
                {icon}
            </div>
            <div>
                <h3 className="text-lg font-semibold text-gray-500">{title}</h3>
                <p className="text-3xl font-bold text-slate-800 my-1">{value}</p>
                <p className="text-sm text-gray-400">{description}</p>
            </div>
        </div>
    );

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-700">داشبورد مدیریتی</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="دوره‌های فعال" value={trainingPlans.filter(p => p.status === TrainingStatus.IN_PROGRESS).length} description="دوره‌های در حال اجرا" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
                <StatCard title="نیازهای آموزشی باز" value={trainingNeeds.filter(n => n.status === 'باز').length} description="شناسایی شده و در انتظار برنامه" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>} />
                <StatCard title="هزینه کل" value={`${(totalCost / 1000000).toLocaleString('fa-IR')}`} description={`از بودجه ${(totalBudget / 1000000).toLocaleString('fa-IR')} میلیون تومانی`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} />
                <StatCard title="کارکنان تحت آموزش" value={employees.length} description="تعداد کل پرسنل ثبت شده" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-xl font-bold mb-4 text-slate-700">وضعیت دوره‌های آموزشی</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={statusChartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fontFamily: 'Vazirmatn' }} />
                            <YAxis allowDecimals={false} />
                            <Tooltip wrapperClassName="rounded-md border-gray-200 shadow-sm" contentStyle={{fontFamily: 'Vazirmatn'}} />
                            <Legend formatter={(value) => <span className="text-gray-600">{value}</span>}/>
                            <Bar dataKey="تعداد" fill="#0284c7" name="تعداد دوره‌ها" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-xl font-bold mb-4 text-slate-700">شکاف شایستگی بر اساس دسته‌بندی</h3>
                     <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={gapChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {gapChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                             <Tooltip wrapperClassName="rounded-md border-gray-200 shadow-sm" contentStyle={{fontFamily: 'Vazirmatn'}} />
                            <Legend formatter={(value) => <span className="text-gray-600">{value}</span>}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;