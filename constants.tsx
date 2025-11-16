import type { Employee, Competency, TrainingPlan, Evaluation, TrainingNeed, TrainingRecord } from './types';
import { TrainingStatus, CompetencyCategory } from './types';

export const competencies: Competency[] = [
  { id: 'comp1', name: 'ایمنی در معادن', description: 'دانش و رعایت پروتکل‌های ایمنی در محیط معدن.', category: CompetencyCategory.SAFETY },
  { id: 'comp2', name: 'کار با ماشین‌آلات سنگین', description: 'مهارت در استفاده از تجهیزات مانند لودر و بولدوزر.', category: CompetencyCategory.TECHNICAL },
  { id: 'comp3', name: 'تحلیل داده‌های زمین‌شناسی', description: 'توانایی تفسیر داده‌های حاصل از نمونه‌برداری.', category: CompetencyCategory.TECHNICAL },
  { id: 'comp4', name: 'مدیریت پروژه', description: 'برنامه‌ریزی و اجرای پروژه‌های استخراج.', category: CompetencyCategory.MANAGERIAL },
  { id: 'comp5', name: 'کمک‌های اولیه', description: 'اقدامات اولیه در مواجهه با حوادث.', category: CompetencyCategory.SAFETY },
  { id: 'comp6', name: 'ارتباطات موثر', description: 'مهارت‌های ارتباطی و گزارش‌دهی.', category: CompetencyCategory.SOFT_SKILLS },
];

export const employees: Employee[] = [
  {
    id: 'emp1',
    name: 'علی رضایی',
    jobTitle: 'اپراتور ماشین‌آلات سنگین',
    department: 'استخراج',
    avatar: 'https://i.pravatar.cc/150?u=emp1',
    hireDate: '2020-02-15',
    manager: 'محمد حسینی',
    competencies: [
      { competencyId: 'comp1', requiredLevel: 5, currentLevel: 4 },
      { competencyId: 'comp2', requiredLevel: 5, currentLevel: 5 },
      { competencyId: 'comp5', requiredLevel: 3, currentLevel: 2 },
      { competencyId: 'comp6', requiredLevel: 3, currentLevel: 3 },
    ],
  },
  {
    id: 'emp2',
    name: 'زهرا احمدی',
    jobTitle: 'مهندس معدن',
    department: 'فنی و مهندسی',
    avatar: 'https://i.pravatar.cc/150?u=emp2',
    hireDate: '2021-08-01',
    manager: 'رضا کریمی',
    competencies: [
      { competencyId: 'comp1', requiredLevel: 4, currentLevel: 4 },
      { competencyId: 'comp3', requiredLevel: 5, currentLevel: 3 },
      { competencyId: 'comp4', requiredLevel: 4, currentLevel: 4 },
      { competencyId: 'comp6', requiredLevel: 4, currentLevel: 3 },
    ],
  },
  {
    id: 'emp3',
    name: 'محمد حسینی',
    jobTitle: 'سرپرست ایمنی',
    department: 'HSE',
    avatar: 'https://i.pravatar.cc/150?u=emp3',
    hireDate: '2018-11-20',
    manager: 'رضا کریمی',
    competencies: [
      { competencyId: 'comp1', requiredLevel: 5, currentLevel: 5 },
      { competencyId: 'comp4', requiredLevel: 3, currentLevel: 3 },
      { competencyId: 'comp5', requiredLevel: 5, currentLevel: 4 },
      { competencyId: 'comp6', requiredLevel: 5, currentLevel: 5 },
    ],
  },
];

export const trainingNeeds: TrainingNeed[] = [
    {id: 'need1', employeeId: 'emp1', competencyId: 'comp1', gap: 1, identifiedDate: '2023-05-10', priority: 'بالا', status: 'در برنامه'},
    {id: 'need2', employeeId: 'emp2', competencyId: 'comp3', gap: 2, identifiedDate: '2023-05-15', priority: 'بالا', status: 'در برنامه'},
    {id: 'need3', employeeId: 'emp1', competencyId: 'comp5', gap: 1, identifiedDate: '2023-06-01', priority: 'متوسط', status: 'در برنامه'},
    {id: 'need4', employeeId: 'emp3', competencyId: 'comp5', gap: 1, identifiedDate: '2023-06-02', priority: 'متوسط', status: 'در برنامه'},
    {id: 'need5', employeeId: 'emp2', competencyId: 'comp6', gap: 1, identifiedDate: '2023-08-01', priority: 'پایین', status: 'باز'},
];

export const trainingPlans: TrainingPlan[] = [
  {
    id: 'plan1',
    title: 'دوره پیشرفته ایمنی در معادن',
    linkedCompetencies: ['comp1'],
    targetAudienceIds: ['emp1'],
    trainer: 'مهندس اکبری',
    provider: 'شرکت ایمن‌گران صنعت',
    method: 'ترکیبی',
    location: 'سایت معدن و آنلاین',
    startDate: '2023-07-01',
    endDate: '2023-07-05',
    durationHours: 24,
    cost: 15000000,
    budgetCode: 'HSE-2023-01',
    status: TrainingStatus.PLANNED,
  },
  {
    id: 'plan2',
    title: 'تحلیل داده‌های زمین‌شناسی با GeoPro',
    linkedCompetencies: ['comp3'],
    targetAudienceIds: ['emp2'],
    trainer: 'دکتر کریمی',
    provider: 'دانشگاه صنعتی شریف',
    method: 'آنلاین',
    location: 'پلتفرم اسکای‌روم',
    startDate: '2023-07-10',
    endDate: '2023-07-20',
    durationHours: 40,
    cost: 25000000,
    budgetCode: 'TECH-2023-05',
    status: TrainingStatus.IN_PROGRESS,
  },
  {
    id: 'plan3',
    title: 'دوره کمک‌های اولیه و واکنش اضطراری',
    linkedCompetencies: ['comp5'],
    targetAudienceIds: ['emp1', 'emp3'],
    trainer: 'تیم پزشکی هلال احمر',
    provider: 'هلال احمر',
    method: 'کلاسی',
    location: 'مرکز آموزش شرکت',
    startDate: '2023-06-15',
    endDate: '2023-06-17',
    durationHours: 16,
    cost: 8000000,
    budgetCode: 'HSE-2023-02',
    status: TrainingStatus.COMPLETED,
    // FIX: Renamed 'certificateUrl' to 'materialsUrl' to match the TrainingPlan type definition.
    materialsUrl: '#',
  },
];

export const evaluations: Evaluation[] = [
  {
    id: 'eval1',
    trainingPlanId: 'plan3',
    employeeId: 'emp3',
    reactionScore: 5,
    reactionFeedback: 'کلاس بسیار مفید و کاربردی بود. مدرس عالی بود.',
    preTestScore: 65,
    postTestScore: 92,
    behaviorChangeNotes: 'در مانور اخیر، با سرعت و دقت بیشتری عمل کرد و تیم را به خوبی هدایت نمود.',
    observer: 'محمد حسینی',
    observationDate: '2023-08-15',
    impactOnKpi: 'کاهش زمان واکنش به حوادث جزئی به میزان ۱۵٪.',
    businessImpactNotes: 'افزایش آمادگی کلی تیم HSE در مواجهه با شرایط اضطراری مشهود است.',
  },
];

export const trainingRecords: TrainingRecord[] = [
    { id: 'rec1', employeeId: 'emp3', trainingPlanId: 'plan3', completionDate: '2023-06-17', finalScore: 92, certificateUrl: '#' },
    { id: 'rec2', employeeId: 'emp1', trainingPlanId: 'plan3', completionDate: '2023-06-17', finalScore: 88, certificateUrl: '#' },
];


export const IconDashboard = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>;
export const IconAnalysis = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
export const IconCalendar = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
export const IconEvaluation = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
export const IconRecords = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>;
export const IconEmployees = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.975 5.975 0 006 15z" /></svg>;