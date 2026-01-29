import { useState, useEffect } from "react";
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  Clock, 
  Eye,
  Share2,
  MoreHorizontal,
  Shield,
  ShoppingBag,
  Zap,
  Copy,
  QrCode
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DashboardLayout from "@/components/layout/DashboardLayout";
import NetworkStatus from "@/components/NetworkStatus";
import QuickStats from "@/components/QuickStats";
import ShareDialog from "@/components/ShareDialog";
import DocumentPreviewDialog from "@/components/DocumentPreviewDialog";

import VerificationBadge from "@/components/VerificationBadge";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";
import { useDocuments, Document } from "@/hooks/useDocuments";
import { CertifiedDocument } from "@/lib/documentStore";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight } from "react-bootstrap-icons";
import { Loader2 } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const { profile, stats, loading: profileLoading, getInitials } = useProfile();
  const { documents, loading: documentsLoading, certifiedCount, formatFileSize } = useDocuments();
  const { toast } = useToast();

  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [previewDocument, setPreviewDocument] = useState<CertifiedDocument | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);

  const recentDocuments = documents.slice(0, 5);

  const copyLink = (transactionId: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/verify/${transactionId}`);
    toast({
      title: "Lien copié",
      description: "Le lien de vérification a été copié dans le presse-papier.",
    });
  };

  const openShareDialog = (doc: Document) => {
    setSelectedDocument(doc);
    setShareDialogOpen(true);
  };

  const handleViewDocument = async (doc: Document) => {
    setLoadingPreview(true);
    
    let fileData: string | undefined;
    
    if (doc.file_url) {
      try {
        const url = new URL(doc.file_url);
        const pathParts = url.pathname.split('/object/public/documents/');
        
        if (pathParts.length > 1) {
          const filePath = decodeURIComponent(pathParts[1]);
          
          const { data, error } = await supabase.storage
            .from('documents')
            .createSignedUrl(filePath, 3600);
          
          if (error) {
            console.error('Signed URL error:', error);
          } else if (data?.signedUrl) {
            fileData = data.signedUrl;
          }
        }
      } catch (error) {
        console.error('Error getting signed URL:', error);
      }
    }
    
    const certifiedDoc: CertifiedDocument = {
      id: doc.id,
      name: doc.name,
      type: doc.file_type,
      size: formatFileSize(doc.file_size),
      date: doc.created_at,
      status: doc.status,
      hash: doc.hash,
      transactionId: doc.transaction_id,
      fileData,
      mimeType: doc.mime_type || undefined,
    };
    
    setPreviewDocument(certifiedDoc);
    setPreviewDialogOpen(true);
    setLoadingPreview(false);
  };

  const quickStats = [
    { 
      label: "Documents Total", 
      value: documents.length, 
      icon: FileText, 
      color: "text-primary"
    },
    { 
      label: "Sécurisés sur Stellar", 
      value: certifiedCount, 
      icon: Shield, 
      color: "text-success"
    },
    { 
      label: "Vérifications Reçues", 
      value: stats?.total_verifications || 0, 
      icon: Eye, 
      color: "text-warning"
    },
    { 
      label: "Marketplace", 
      value: "Bientôt", 
      icon: ShoppingBag, 
      color: "text-accent" 
    },
  ];

  if (profileLoading || documentsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header with Profile */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 animate-fade-in">
          <div className="flex items-center gap-4">
            {profile?.avatar_url ? (
              <img 
                src={profile.avatar_url} 
                alt="Profile"
                className="w-14 h-14 rounded-full object-cover border-2 border-border"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold border-2 border-border">
                {getInitials()}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">
                  Bonjour, {profile?.first_name || 'Utilisateur'} !
                </h1>
                {profile?.verified_badge && <VerificationBadge type="verified" size="sm" />}
              </div>
              <p className="text-muted-foreground">
                Voici un résumé de votre activité
              </p>
            </div>
          </div>
          <NetworkStatus compact />
        </div>

        {/* Stats Grid */}
        <div className="mb-8">
          <QuickStats stats={quickStats} />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            <Link to="/upload" className="group">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-6 transition-all hover:shadow-lg hover:border-primary/40 h-full animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                    <Upload className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      Certifier un document
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Uploadez et certifiez un nouveau document
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          </div>

          {/* Network Status */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <NetworkStatus />
          </div>
        </div>

        {/* Documents Row */}
        <div className="grid grid-cols-1 gap-6">
          {/* Recent Documents */}
          <div className="bg-card border border-border rounded-xl animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-foreground">Documents récents</h2>
              </div>
              <Link to="/documents">
                <Button variant="ghost" size="sm">
                  Voir tout
                </Button>
              </Link>
            </div>
            <div className="divide-y divide-border">
              {recentDocuments.length === 0 ? (
                <div className="p-8 text-center">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">Aucun document</p>
                  <Link to="/upload">
                    <Button variant="link" size="sm">
                      Certifier votre premier document
                    </Button>
                  </Link>
                </div>
              ) : (
                recentDocuments.map((doc) => (
                  <div key={doc.id} className="p-4 flex items-center gap-4 border-b border-border last:border-0">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground truncate">{doc.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {doc.file_type} • {new Date(doc.created_at).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {doc.status === "certified" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                          <CheckCircle className="w-3 h-3" />
                          Certifié
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
                          <Clock className="w-3 h-3" />
                          En attente
                        </span>
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDocument(doc)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Voir
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openShareDialog(doc)}>
                            <QrCode className="w-4 h-4 mr-2" />
                            Partager
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => copyLink(doc.transaction_id)}>
                            <Copy className="w-4 h-4 mr-2" />
                            Copier le lien
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        {/* Dialogs */}
        <ShareDialog 
          isOpen={shareDialogOpen} 
          onClose={() => setShareDialogOpen(false)}
          documentData={selectedDocument ? {
            id: selectedDocument.id,
            name: selectedDocument.name,
            transactionId: selectedDocument.transaction_id
          } : { id: "", name: "" }}
        />
        <DocumentPreviewDialog
          isOpen={previewDialogOpen}
          onClose={() => setPreviewDialogOpen(false)}
          document={previewDocument}
        />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
