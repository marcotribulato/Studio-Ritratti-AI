export interface StyleOption {
  id: string;
  label: string;
  description: string;
  promptSnippet: string;
  icon: string;
  color: string;
}

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
  originalImage: string | null;
  generatedImage: string | null;
}

export enum AppStep {
  UPLOAD = 'UPLOAD',
  CONFIGURE = 'CONFIGURE',
  RESULT = 'RESULT',
}