export type FormFieldType = 'TEXT' | 'TEXTAREA' | 'EMAIL' | 'NUMBER' | 'CHECKBOX' | 'RADIO' | 'SELECT';

export interface FormFieldOption {
  id: string;
  value: string;
}

export interface FormField {
  id:string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: FormFieldOption[];
}

export interface Form {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
  createdAt: string;
}

export interface FormSubmission {
  id: string;
  formId: string;
  submittedAt: string;
  data: Record<string, string | string[]>; // Field ID -> Answer
}

// FIX: Add missing types for training management
export enum CompetencyCategory {
  SAFETY = 'ایمنی',
  TECHNICAL = 'فنی',
  MANAGERIAL = 'مدیریتی',
  SOFT_SKILLS = 'مهارت‌های نرم',
}

export enum TrainingStatus {
  PLANNED = 'برنامه‌ریزی شده',
  IN_PROGRESS = 'در حال اجرا',
  COMPLETED = 'تکمیل شده',
  CANCELLED = 'لغو شده',
}

export interface Competency {
  id: string;
  name: string;
  description: string;
  category: CompetencyCategory;
}

export interface EmployeeCompetency {
  competencyId: string;
  requiredLevel: number;
  currentLevel: number;
}

export interface Employee {
  id: string;
  name: string;
  jobTitle: string;
  department: string;
  avatar: string;
  hireDate: string;
  manager: string;
  competencies: EmployeeCompetency[];
}

export interface TrainingNeed {
  id: string;
  employeeId: string;
  competencyId: string;
  gap: number;
  identifiedDate: string;
  priority: 'بالا' | 'متوسط' | 'پایین';
  status: 'باز' | 'در برنامه';
}

export interface TrainingPlan {
  id: string;
  title: string;
  linkedCompetencies: string[];
  targetAudienceIds: string[];
  trainer: string;
  provider: string;
  method: string;
  location: string;
  startDate: string;
  endDate: string;
  durationHours: number;
  cost: number;
  budgetCode: string;
  status: TrainingStatus;
  materialsUrl?: string;
}

export interface Evaluation {
  id: string;
  trainingPlanId: string;
  employeeId: string;
  reactionScore: number;
  reactionFeedback: string;
  preTestScore: number;
  postTestScore: number;
  behaviorChangeNotes: string;
  observer: string;
  observationDate: string;
  impactOnKpi: string;
  businessImpactNotes: string;
}

export interface TrainingRecord {
  id: string;
  employeeId: string;
  trainingPlanId: string;
  completionDate: string;
  finalScore: number;
  certificateUrl: string;
}
