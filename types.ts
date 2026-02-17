
export enum ProjectType {
  EBOOK = 'EBOOK',
  PRESENTATION = 'PRESENTATION',
  STUDY_NOTEBOOK = 'STUDY_NOTEBOOK',
  DOCUMENT = 'DOCUMENT'
}

export enum CreationMode {
  PRESERVE = 'PRESERVE',
  GENERATE_NEW = 'GENERATE_NEW'
}

export enum ImageSource {
  AI = 'AI',
  INTERNET = 'INTERNET',
  HYBRID = 'HYBRID',
  NONE = 'NONE'
}

export enum Typography {
  CLASSIC_SERIF = 'CLASSIC_SERIF',
  MODERN_SANS = 'MODERN_SANS',
  TEXTBOOK = 'TEXTBOOK',
  SCIENTIFIC = 'SCIENTIFIC'
}

export enum Palette {
  ACADEMIC_BLUE = 'ACADEMIC_BLUE',
  SCIENTIFIC_GREEN = 'SCIENTIFIC_GREEN',
  MINIMAL_BW = 'MINIMAL_BW',
  INSTITUTIONAL_WINE = 'INSTITUTIONAL_WINE'
}

export interface ContentPage {
  pageNumber: number;
  title: string;
  content: string;
  isTheory?: boolean;
  hasNotesArea?: boolean;
  reviewQuestions?: string[];
  visualAidPrompt?: string;
  imageUrl?: string;
}

export interface AcademicProject {
  id: string;
  type: ProjectType;
  title: string;
  author: string;
  abstract: string;
  pages: ContentPage[];
  references: string[];
  coverImageUrl?: string;
  typography: Typography;
  palette: Palette;
}

export interface UserPreferences {
  type: ProjectType;
  mode: CreationMode;
  imageSource: ImageSource;
  inputText: string;
  pageCount: number;
  typography: Typography;
  palette: Palette;
}
