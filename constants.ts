import { StyleOption } from './types';

export const STYLE_PRESETS: StyleOption[] = [
  {
    id: 'corporate',
    label: 'Business & LinkedIn',
    description: 'Perfetto per CV e LinkedIn. Sfondo professionale e look curato.',
    promptSnippet: 'Transform this person into a professional corporate headshot suitable for a LinkedIn profile. Use a clean, neutral studio backdrop. Ensure they are wearing professional business attire.',
    icon: '🏢',
    color: 'bg-slate-100 border-slate-300 text-slate-700',
  },
  {
    id: 'tech',
    label: 'Tech Moderno',
    description: 'Ambiente ufficio luminoso, stile smart casual.',
    promptSnippet: 'Edit this photo to look like a modern tech industry headshot. Background should be a blurred modern open-plan office. Clothing should be smart casual.',
    icon: '💻',
    color: 'bg-blue-50 border-blue-200 text-blue-700',
  },
  {
    id: 'outdoor',
    label: 'Luce Naturale',
    description: 'All\'aperto, luce morbida, sfondo naturale sfocato.',
    promptSnippet: 'Change the background to a blurred outdoor park scene with soft, natural lighting. Keep the person looking approachable and professional.',
    icon: '🌳',
    color: 'bg-green-50 border-green-200 text-green-700',
  },
  {
    id: 'creative',
    label: 'Creativo',
    description: 'Colori vivaci, sfondo artistico, stile audace.',
    promptSnippet: 'Transform this into a creative portrait with a colorful, artistic background. Give it a high-fashion editorial vibe.',
    icon: '🎨',
    color: 'bg-purple-50 border-purple-200 text-purple-700',
  },
];

export const DEFAULT_SYSTEM_INSTRUCTION = `You are an expert professional photographer AI. 
Your goal is to edit user-uploaded selfies to look like high-quality professional headshots or follow specific creative editing instructions.
Maintain the identity and facial features of the person strictly. 
Improve lighting, sharpness, and color grading to match professional standards.`;