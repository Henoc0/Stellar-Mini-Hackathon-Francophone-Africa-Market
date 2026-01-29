import { useState } from "react";
import { 
  FileText, 
  Search, 
  Download, 
  Share2, 
  ExternalLink, 
  CheckCircle, 
  Clock,
  MoreHorizontal,
  QrCode,
  Copy,
  Eye,
  Upload as UploadIcon,
  Loader2,
  Trash2
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ShareDialog from "@/components/ShareDialog";
import DocumentPreviewDialog from "@/components/DocumentPreviewDialog";
import { useDocuments, Document } from "@/hooks/useDocuments";
import { CertifiedDocument } from "@/lib/documentStore";

const Documents = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | "pdf" | "word" | "image">("all");
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<Document | null>(null);
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [previewDocument, setPreviewDocument] = useState<CertifiedDocument | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const { toast } = useToast();
  
  const { documents, loading, deleteDocument, formatFileSize, certifiedCount, pendingCount } = useDocuments();

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesType = true;
    if (selectedType === "pdf") {
      matchesType = doc.file_type === "PDF";
    } else if (selectedType === "word") {
      matchesType = ["DOC", "DOCX"].includes(doc.file_type);
    } else if (selectedType === "image") {
      matchesType = ["JPG", "JPEG", "PNG", "GIF"].includes(doc.file_type);
    }

    return matchesSearch && matchesType;
  });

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

  const handleDeleteClick = (doc: Document) => {
    setDocumentToDelete(doc);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!documentToDelete) return;
    
    const { error } = await deleteDocument(documentToDelete.id);
    
    if (error) {
      toast({
        title: "Erreur",
        description: "Impossible de supprimer le document.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Document supprimé",
        description: "Le document a été supprimé avec succès.",
      });
    }
    
    setDeleteDialogOpen(false);
    setDocumentToDelete(null);
  };

  const handleViewDocument = async (doc: Document) => {
    setLoadingPreview(true);
    
    let fileData: string | undefined;
    
    if (doc.file_url) {
      try {
        // Extract the file path from the URL (format: userId/timestamp.ext)
        const url = new URL(doc.file_url);
        const pathParts = url.pathname.split('/object/public/documents/');
        
        if (pathParts.length > 1) {
          const filePath = decodeURIComponent(pathParts[1]);
          console.log('Creating signed URL for:', filePath);
          
          const { data, error } = await supabase.storage
            .from('documents')
            .createSignedUrl(filePath, 3600); // 1 hour expiry
          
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

  if (loading) {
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
        {/* Header with Stats */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Mes documents
            </h1>
            <p className="text-muted-foreground">
              Gérez vos documents certifiés sur la blockchain Stellar
            </p>
          </div>
          
          {/* Quick Stats Cards */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{documents.length}</p>
                <p className="text-xs text-muted-foreground">Documents</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{certifiedCount}</p>
                <p className="text-xs text-muted-foreground">Certifiés</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 animate-fade-in-up">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Rechercher un document..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={selectedType === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("all")}
            >
              Tous
            </Button>
            <Button
              variant={selectedType === "pdf" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("pdf")}
            >
              PDF
            </Button>
            <Button
              variant={selectedType === "word" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("word")}
            >
              Word
            </Button>
            <Button
              variant={selectedType === "image" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("image")}
            >
              Image
            </Button>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          {filteredDocuments.map((doc, index) => (
            <div
              key={doc.id}
              className="bg-card border border-border rounded-xl p-5 hover:shadow-lg hover:border-primary/30 transition-all animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => copyLink(doc.transaction_id)}>
                      <Copy className="w-4 h-4 mr-2" />
                      Copier le lien
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => openShareDialog(doc)}>
                      <QrCode className="w-4 h-4 mr-2" />
                      Partager / QR code
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => handleDeleteClick(doc)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Content */}
              <h3 className="font-semibold text-foreground mb-1 truncate">
                {doc.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {doc.file_type} • {formatFileSize(doc.file_size)} • {new Date(doc.created_at).toLocaleDateString("fr-FR")}
              </p>

              {/* Status */}
              <div className="flex items-center justify-between mb-4">
                {doc.status === "certified" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Certifié
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    En attente
                  </span>
                )}
              </div>

              {/* Direct Action Buttons */}
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleViewDocument(doc)}
                  disabled={loadingPreview}
                >
                  {loadingPreview ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Eye className="w-4 h-4 mr-2" />
                  )}
                  Voir
                </Button>
                {doc.transaction_id && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    asChild
                  >
                    <a
                      href={`https://stellar.expert/explorer/testnet/tx/${doc.transaction_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Stellar
                    </a>
                  </Button>
                )}
                {doc.status === "certified" && (
                  <Button variant="ghost" size="icon" onClick={() => openShareDialog(doc)}>
                    <Share2 className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* Hash preview */}
              {doc.hash && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground truncate font-mono">
                    {doc.hash}
                  </p>
                </div>
              )}

              {/* Blockchain indicator */}
              {doc.transaction_id && (
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span>Enregistré sur Stellar</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Aucun document trouvé</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery ? "Essayez avec d'autres termes de recherche" : "Commencez par certifier votre premier document"}
            </p>
            <Button asChild>
              <a href="/upload">
                <UploadIcon className="w-4 h-4 mr-2" />
                Certifier un document
              </a>
            </Button>
          </div>
        )}

        {/* Blockchain Info Banner */}
        {documents.length > 0 && (
          <div className="mt-8 bg-primary/5 border border-primary/20 rounded-xl p-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">Blockchain Stellar</h3>
                <p className="text-sm text-muted-foreground">
                  Tous vos documents certifiés sont enregistrés de manière immuable sur la blockchain Stellar. 
                  Chaque certification génère un hash SHA256 unique et une transaction vérifiable.
                </p>
              </div>
              <Button variant="outline" asChild>
                <a href="https://stellar.expert/explorer/testnet" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Explorer
                </a>
              </Button>
            </div>
          </div>
        )}

        {/* Share Dialog */}
        {selectedDocument && (
          <ShareDialog
            isOpen={shareDialogOpen}
            onClose={() => setShareDialogOpen(false)}
            documentData={{
              id: selectedDocument.id,
              name: selectedDocument.name,
              transactionId: selectedDocument.transaction_id,
            }}
          />
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer le document ?</AlertDialogTitle>
              <AlertDialogDescription>
                Cette action est irréversible. Le document "{documentToDelete?.name}" sera définitivement supprimé de votre compte.
                Note : La certification sur la blockchain reste permanente.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Supprimer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Document Preview Dialog */}
        <DocumentPreviewDialog
          isOpen={previewDialogOpen}
          onClose={() => setPreviewDialogOpen(false)}
          document={previewDocument}
        />
      </div>
    </DashboardLayout>
  );
};

export default Documents;
