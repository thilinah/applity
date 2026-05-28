import api from './client';

export type LanguageId = 'python' | 'php' | 'javascript' | 'rust';

export interface LanguageInfo {
  id: LanguageId;
  label: string;
  enabled: boolean;
}

export const configApi = {
  languages: () => api.get<{ languages: LanguageInfo[] }>('/config'),
};
