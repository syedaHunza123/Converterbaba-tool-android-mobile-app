export interface Tool {
  id: string;
  name: string;
  description: string;
  category: 'pdf' | 'excel' | 'image' | 'audio-video' | 'utility' | 'data';
  inputFormat: string;
  outputFormat: string;
  icon: string;
  popular?: boolean;
}

export const TOOLS: Tool[] = [
  // PDF Conversion Tools
  {
    id: 'txt-to-pdf',
    name: 'TXT to PDF',
    description: 'Convert TXT files to PDF',
    category: 'pdf',
    inputFormat: 'TXT',
    outputFormat: 'PDF',
    icon: 'doc.text',
  },
  {
    id: 'pdf-to-txt',
    name: 'PDF to TXT',
    description: 'Extract text from PDF into TXT',
    category: 'pdf',
    inputFormat: 'PDF',
    outputFormat: 'TXT',
    icon: 'doc.text',
  },
  {
    id: 'docx-to-pdf',
    name: 'DOCX to PDF',
    description: 'Convert Microsoft Word (DOCX) to PDF',
    category: 'pdf',
    inputFormat: 'DOCX',
    outputFormat: 'PDF',
    icon: 'doc.fill',
    popular: true,
  },
  {
    id: 'pdf-to-docx',
    name: 'PDF to DOCX',
    description: 'Convert PDF files to editable DOCX format',
    category: 'pdf',
    inputFormat: 'PDF',
    outputFormat: 'DOCX',
    icon: 'doc.fill',
    popular: true,
  },
  {
    id: 'html-to-pdf',
    name: 'HTML to PDF',
    description: 'Convert HTML pages or files to PDF',
    category: 'pdf',
    inputFormat: 'HTML',
    outputFormat: 'PDF',
    icon: 'globe',
  },
  {
    id: 'pdf-compress',
    name: 'PDF Compress',
    description: 'Reduce PDF file size',
    category: 'utility',
    inputFormat: 'PDF',
    outputFormat: 'PDF',
    icon: 'doc.zipper',
  },
  {
    id: 'pdf-protect',
    name: 'PDF Protect',
    description: 'Add password protection to PDF',
    category: 'utility',
    inputFormat: 'PDF',
    outputFormat: 'PDF',
    icon: 'lock.fill',
  },
  {
    id: 'pdf-unlock',
    name: 'PDF Unlock',
    description: 'Remove password from PDF',
    category: 'utility',
    inputFormat: 'PDF',
    outputFormat: 'PDF',
    icon: 'lock.open.fill',
  },
  // Image Tools
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description: 'Convert JPG images to PDF',
    category: 'image',
    inputFormat: 'JPG',
    outputFormat: 'PDF',
    icon: 'photo.fill',
    popular: true,
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Convert PDF pages to JPG images',
    category: 'image',
    inputFormat: 'PDF',
    outputFormat: 'JPG',
    icon: 'photo.fill',
    popular: true,
  },
  {
    id: 'pdf-to-png',
    name: 'PDF to PNG',
    description: 'Convert PDF pages to PNG images',
    category: 'image',
    inputFormat: 'PDF',
    outputFormat: 'PNG',
    icon: 'photo.fill',
  },
  // Excel Tools
  {
    id: 'csv-to-excel',
    name: 'CSV to Excel',
    description: 'Convert CSV files to Excel XLSX format',
    category: 'excel',
    inputFormat: 'CSV',
    outputFormat: 'XLSX',
    icon: 'tablecells.fill',
    popular: true,
  },
  {
    id: 'excel-to-csv',
    name: 'Excel to CSV',
    description: 'Convert Excel XLS/XLSX sheets to CSV format',
    category: 'excel',
    inputFormat: 'XLSX',
    outputFormat: 'CSV',
    icon: 'tablecells.fill',
    popular: true,
  },
  {
    id: 'pdf-to-csv',
    name: 'PDF to CSV',
    description: 'Extract tables from PDF into CSV',
    category: 'excel',
    inputFormat: 'PDF',
    outputFormat: 'CSV',
    icon: 'tablecells.fill',
  },
  // Data Tools
  {
    id: 'xml-to-json',
    name: 'XML to JSON',
    description: 'Convert XML data to JSON format',
    category: 'data',
    inputFormat: 'XML',
    outputFormat: 'JSON',
    icon: 'curlybraces',
  },
  {
    id: 'json-to-xml',
    name: 'JSON to XML',
    description: 'Convert JSON data to XML structure',
    category: 'data',
    inputFormat: 'JSON',
    outputFormat: 'XML',
    icon: 'curlybraces',
  },
  // Audio/Video Tools
  {
    id: 'mp4-to-gif',
    name: 'MP4 to GIF',
    description: 'Convert MP4 video to GIF animation',
    category: 'audio-video',
    inputFormat: 'MP4',
    outputFormat: 'GIF',
    icon: 'film.fill',
  },
  {
    id: 'mp3-to-wav',
    name: 'MP3 to WAV',
    description: 'Convert MP3 audio to WAV format',
    category: 'audio-video',
    inputFormat: 'MP3',
    outputFormat: 'WAV',
    icon: 'waveform.circle.fill',
  },
  {
    id: 'wav-to-mp3',
    name: 'WAV to MP3',
    description: 'Convert WAV audio to MP3 format',
    category: 'audio-video',
    inputFormat: 'WAV',
    outputFormat: 'MP3',
    icon: 'waveform.circle.fill',
  },
  {
    id: 'video-to-audio',
    name: 'Video to Audio',
    description: 'Extract audio from video file (MP3)',
    category: 'audio-video',
    inputFormat: 'MP4',
    outputFormat: 'MP3',
    icon: 'film.fill',
  },
];

export const CATEGORIES = [
  { id: 'all', name: 'All', count: TOOLS.length },
  { id: 'pdf', name: 'PDF', count: TOOLS.filter(t => t.category === 'pdf').length },
  { id: 'excel', name: 'Excel', count: TOOLS.filter(t => t.category === 'excel').length },
  { id: 'image', name: 'Images', count: TOOLS.filter(t => t.category === 'image').length },
  { id: 'audio-video', name: 'Audio/Video', count: TOOLS.filter(t => t.category === 'audio-video').length },
  { id: 'utility', name: 'Utilities', count: TOOLS.filter(t => t.category === 'utility').length },
  { id: 'data', name: 'Data', count: TOOLS.filter(t => t.category === 'data').length },
];

export function getToolsByCategory(category: string): Tool[] {
  if (category === 'all') return TOOLS;
  return TOOLS.filter(tool => tool.category === category);
}

export function searchTools(query: string): Tool[] {
  const lowerQuery = query.toLowerCase();
  return TOOLS.filter(tool =>
    tool.name.toLowerCase().includes(lowerQuery) ||
    tool.description.toLowerCase().includes(lowerQuery) ||
    tool.inputFormat.toLowerCase().includes(lowerQuery) ||
    tool.outputFormat.toLowerCase().includes(lowerQuery)
  );
}

export function getToolById(id: string): Tool | undefined {
  return TOOLS.find(tool => tool.id === id);
}

export function getPopularTools(): Tool[] {
  return TOOLS.filter(tool => tool.popular);
}
