/**
 * Custom types for Delta Sigma Careers
 */

export interface JobCard {
  id: string;
  title: string;
  conductingBody: string;
  category: 'ssc' | 'bank' | 'railway' | 'defence' | 'upsc' | 'teaching' | 'engineering' | 'others';
  categoryLabel: string;
  lastDate: string;
  qualification: string;
  shortDesc: string;
  salary?: string;
  state?: string;
  fullDesc?: string;
  importantDates?: {
    appStart?: string;
    lastDateToApply?: string;
    feePaymentLastDate?: string;
    examDate?: string;
    admitCardRelease?: string;
  };
  applicationFee?: {
    generalObcEws?: string;
    scStPh?: string;
    allCategoryFemale?: string;
    paymentMode?: string;
  };
  ageLimit?: {
    asOfDate?: string;
    minAge?: string;
    maxAge?: string;
    relaxationNote?: string;
  };
  vacancies?: {
    postName: string;
    totalPosts: string;
    eligibility: string;
  }[];
  howToApply?: string[];
  applyLink?: string;
  notificationLink?: string;
  officialWebsite?: string;
  postedDate?: string; // Date when job alert was posted (e.g., '2026-06-15')
  year?: number;       // Year of recruitment (e.g., 2026, 2025, 2024)
  physicalEligibility?: {
    maleLift?: string;
    maleRun?: string;
    femaleLift?: string;
    femaleRun?: string;
  };
  importantLinks?: {
    title: string;
    linkUrl: string;
  }[];
}

export interface AdmitCard {
  id: string;
  title: string;
  organization: string;
  releaseDate: string;
  examDate: string;
  downloadLink: string;
  category: string;
}

export interface ExamResult {
  id: string;
  title: string;
  organization: string;
  declareDate: string;
  cutOffInfo: string;
  downloadResultLink: string;
  category: string;
}

export interface MySQLStatus {
  isConnected: boolean;
  databaseName: string;
  tableName: string;
  documentsCount: number;
}
