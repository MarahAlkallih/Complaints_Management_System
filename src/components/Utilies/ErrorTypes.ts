export interface NetworkError {
  title: string;
  message: string;
  errorType: "network";
  timestamp: string;
}

export interface ServerError {
  title: string;
  message: string;
  errorType: "server" | "notFound" | "unauthorized" | "forbidden" | "badRequest";
  status: number;
  url?: string;
  method?: string;
  timestamp: string;
}

export interface UnknownError {
  title: string;
  message: string;
  errorType: "unknown";
  timestamp: string;
}

// نوع عام يجمع كل الأنواع
export type AppError = NetworkError | ServerError | UnknownError;
