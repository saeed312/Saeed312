import React from 'react';
import { IconDashboard, IconAnalysis, IconCalendar, IconEvaluation, IconRecords, IconEmployees } from '../constants';

type Page = 'dashboard' | 'needs' | 'plans' | 'evaluations' | 'records' | 'employees';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'dashboard', label: 'داشبورد', icon: <IconDashboard /> },
    { id: 'employees', label: 'کارکنان', icon: <IconEmployees /> },
    { id: 'needs', label: 'نیازسنجی', icon: <IconAnalysis /> },
    { id: 'plans', label: 'برنامه‌های آموزشی', icon: <IconCalendar /> },
    { id: 'evaluations', label: 'ارزشیابی', icon: <IconEvaluation /> },
    { id: 'records', label: 'سوابق آموزشی', icon: <IconRecords /> },
  ];

  return (
    <aside className="w-64 bg-slate-800 text-white flex flex-col shadow-lg">
      <div className="p-6 text-center border-b border-slate-700">
        <h2 className="text-2xl font-bold">واحد آموزش</h2>
        <p className="text-xs text-slate-400 mt-1">مجموعه معدنی زرین</p>
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentPage(item.id as Page)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-colors duration-200 text-right ${
                  currentPage === item.id
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-semibold">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-slate-700 text-center text-xs text-slate-400">
        <p>نسخه ۱.۱.۰</p>
        <p>منطبق بر ایزو ۱۰۰۱۵:۲۰۱۹</p>
      </div>
    </aside>
  );
};

export default Sidebar;