// types/developer.ts

export interface CodeTab {
  id: string;
  label: string;
  language: string;
  content: CodeLine[];
}

export interface CodeLine {
  lineNumber: number;
  content: string;
  type?: "comment" | "keyword" | "function" | "variable" | "string" | "normal";
}
