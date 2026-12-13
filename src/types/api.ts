export interface ApiError {
  kind: 'http' | 'network' | 'timeout' | 'response' | 'unexpected';
  message: string;
  status?: number;
}
