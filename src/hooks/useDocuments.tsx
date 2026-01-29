import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { useProfile } from "./useProfile";

export interface Document {
  id: string;
  user_id: string;
  name: string;
  file_type: string;
  file_size: number;
  status: 'pending' | 'certified';
  hash: string;
  transaction_id: string;
  file_url: string | null;
  mime_type: string | null;
  created_at: string;
  certified_at: string | null;
}

export const useDocuments = () => {
  const { user } = useAuth();
  const { incrementStat, updateStats, stats } = useProfile();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDocuments();
    } else {
      setDocuments([]);
      setLoading(false);
    }
  }, [user]);

  const fetchDocuments = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setDocuments(data as Document[]);
    }
    setLoading(false);
  };

  const createDocument = async (
    file: File,
    hash: string,
    transactionId: string,
    fileUrl?: string
  ) => {
    if (!user) return { error: new Error('Not authenticated'), data: null };

    const { data, error } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        name: file.name,
        file_type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
        file_size: file.size,
        status: 'certified',
        hash,
        transaction_id: transactionId,
        file_url: fileUrl || null,
        mime_type: file.type,
        certified_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (!error && data) {
      await fetchDocuments();
      await incrementStat('total_certifications');
      
      // Update storage used
      if (stats) {
        await updateStats({ 
          storage_used: (stats.storage_used || 0) + file.size 
        });
      }

      // Log activity
      await supabase.from('activity_log').insert({
        user_id: user.id,
        action: 'certification',
        document_id: data.id,
        metadata: { document_name: file.name },
      });
    }

    return { error, data: data as Document | null };
  };

  const deleteDocument = async (documentId: string) => {
    if (!user) return { error: new Error('Not authenticated') };

    const doc = documents.find(d => d.id === documentId);

    const { error } = await supabase
      .from('documents')
      .delete()
      .eq('id', documentId)
      .eq('user_id', user.id);

    if (!error) {
      await fetchDocuments();
      
      // Update storage used
      if (stats && doc) {
        await updateStats({ 
          storage_used: Math.max(0, (stats.storage_used || 0) - doc.file_size) 
        });
      }
    }

    return { error };
  };

  const getDocumentByTransactionId = async (transactionId: string) => {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('transaction_id', transactionId)
      .maybeSingle();

    return { data: data as Document | null, error };
  };

  const uploadDocumentFile = async (file: File): Promise<{ url: string | null; error: Error | null }> => {
    if (!user) return { error: new Error('Not authenticated'), url: null };

    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('documents')
      .upload(fileName, file);

    if (uploadError) {
      return { error: uploadError, url: null };
    }

    const { data } = supabase.storage
      .from('documents')
      .getPublicUrl(fileName);

    return { error: null, url: data.publicUrl };
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return {
    documents,
    loading,
    createDocument,
    deleteDocument,
    getDocumentByTransactionId,
    uploadDocumentFile,
    formatFileSize,
    refetch: fetchDocuments,
    certifiedCount: documents.filter(d => d.status === 'certified').length,
    pendingCount: documents.filter(d => d.status === 'pending').length,
  };
};
