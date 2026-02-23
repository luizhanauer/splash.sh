export interface InfoItem { 
  k: string; 
  v: string; 
}

export interface MotdComponent {
  id: string;
  type: 'info' | 'paragraph' | 'table' | 'image';
  
  // Cores Granulares
  textColor?: string;
  borderColor?: string;
  keyColor?: string;
  valueColor?: string;
  titleColor?: string;
  
  // Conteúdos
  content?: string;
  title?: string;
  items?: InfoItem[];
  headers?: string[];
  rows?: string[][];
  
  // Imagem ASCII
  originalImage?: string;
  imageScale?: number;
  bashContent?: string;
  htmlContent?: string;
}

export interface GenerationOutput {
  bash: string;
  html: string;
}