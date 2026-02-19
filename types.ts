export enum IdeaCategory {
  MOBILE_APP = 'Мобильное приложение',
  INTERNET_BANK = 'Интернет-банк',
  ECOSYSTEM = 'Экосистема',
  SECURITY = 'Безопасность',
  INTERNAL_PROCESS = 'Внутренние процессы',
  OTHER = 'Другое'
}

export enum IdeaStatus {
  NEW = 'Новая',
  UNDER_REVIEW = 'На рассмотрении',
  APPROVED = 'Принята',
  REJECTED = 'Отклонена'
}

export interface AIAnalysisResult {
  titleSuggestion: string;
  category: IdeaCategory;
  impactScore: number; // 1-100
  summary: string;
  constructiveFeedback: string;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  author: string;
  createdAt: string;
  category: IdeaCategory;
  votes: number;
  status: IdeaStatus;
  aiAnalysis?: AIAnalysisResult;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}