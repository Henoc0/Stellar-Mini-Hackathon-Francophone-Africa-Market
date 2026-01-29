// Store for certified documents using localStorage

export interface CertifiedDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
  status: "certified" | "pending";
  hash: string;
  transactionId: string;
  fileData?: string; // Base64 encoded file data for preview
  mimeType?: string;
}

const STORAGE_KEY = "educred_documents";

export const getDocuments = (): CertifiedDocument[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    // Return default documents if none stored
    return [
      {
        id: "1",
        name: "Diplôme Licence Informatique",
        type: "PDF",
        size: "2.4 MB",
        date: "2024-01-05",
        status: "certified",
        hash: "sha256:8a7b3c9d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b",
        transactionId: "TX8A7B3C9D4E5F6A7B",
      },
      {
        id: "2",
        name: "Certificat Formation React",
        type: "PDF",
        size: "1.8 MB",
        date: "2024-01-03",
        status: "certified",
        hash: "sha256:4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f",
        transactionId: "TX4E5F6A7B8C9D0E1F",
      },
    ];
  }
  return JSON.parse(stored);
};

export const saveDocument = (doc: CertifiedDocument): void => {
  const documents = getDocuments();
  documents.unshift(doc);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
};

export const getDocumentById = (id: string): CertifiedDocument | undefined => {
  const documents = getDocuments();
  return documents.find((d) => d.id === id || d.transactionId === id);
};

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};
