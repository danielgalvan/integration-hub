export interface ApiFieldError {
  field: string;
  message: string;
}

export interface ApiErrorResponse {
  timestamp?: string;
  status: number;
  error: string;
  message: string;
  path?: string;
  code?: string;
  codeProvided?: boolean;
  fieldErrors?: ApiFieldError[];
}