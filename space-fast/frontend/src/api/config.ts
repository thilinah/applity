import { run } from './client';

export type LanguageId = 'python' | 'php' | 'javascript' | 'rust';

export interface LanguageInfo {
  id: LanguageId;
  label: string;
  enabled: boolean;
}

const LABELS: Record<LanguageId, string> = { python: 'Python', javascript: 'JavaScript', php: 'PHP', rust: 'Rust' };

export const configApi = {
  /** The server answers { python: true, ... }; the runner wants a list. */
  languages: async (): Promise<{ data: { languages: LanguageInfo[] } }> => {
    const { data } = await run<{ languages: Record<string, boolean> }>('config');
    const ids = Object.keys(LABELS) as LanguageId[];
    return { data: { languages: ids.map((id) => ({ id, label: LABELS[id], enabled: data.languages[id] === true })) } };
  },
};
