export interface ValidationResult {
  isValid: boolean;
  error: string | null;
  
  
  cleanName?: string;
  cleanEmail?: string;
  cleanCPF?: string;
  cleanPhone?: string;
  cleanDate?: string;
}