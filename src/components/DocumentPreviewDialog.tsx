import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { CertifiedDocument } from "@/lib/documentStore";

interface DocumentPreviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  document: CertifiedDocument | null;
}

const DocumentPreviewDialog = ({ isOpen, onClose, document }: DocumentPreviewDialogProps) => {
  if (!document) return null;

  const canPreview = document.fileData && (
    document.mimeType?.startsWith("image/") || 
    document.mimeType === "application/pdf"
  );

  const handleDownload = () => {
    if (document.fileData) {
      // Open in new tab for cross-origin compatibility
      window.open(document.fileData, '_blank');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              {document.name}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-auto min-h-0">
          {canPreview ? (
            <div className="w-full h-full min-h-[400px] bg-muted rounded-lg overflow-hidden">
              {document.mimeType?.startsWith("image/") ? (
                <img
                  src={document.fileData}
                  alt={document.name}
                  className="w-full h-full object-contain"
                />
              ) : document.mimeType === "application/pdf" ? (
                <iframe
                  src={document.fileData}
                  className="w-full h-full min-h-[500px]"
                  title={document.name}
                />
              ) : null}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <FileText className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Aperçu non disponible
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Ce type de fichier ne peut pas être prévisualisé directement.
                <br />
                Téléchargez-le pour le consulter.
              </p>
            </div>
          )}
        </div>

        {/* Document Info */}
        <div className="flex-shrink-0 border-t border-border pt-4 mt-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
            <div>
              <p className="text-muted-foreground">Type</p>
              <p className="font-medium text-foreground">{document.type}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Taille</p>
              <p className="font-medium text-foreground">{document.size}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Date</p>
              <p className="font-medium text-foreground">
                {new Date(document.date).toLocaleDateString("fr-FR")}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Statut</p>
              <p className="font-medium text-success">
                {document.status === "certified" ? "Certifié" : "En attente"}
              </p>
            </div>
          </div>

          {document.hash && (
            <div className="p-3 bg-muted rounded-lg mb-4">
              <p className="text-xs text-muted-foreground mb-1">Hash SHA256</p>
              <p className="text-xs font-mono text-foreground break-all">
                {document.hash}
              </p>
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={handleDownload} disabled={!document.fileData} className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              {document.fileData ? "Télécharger" : "Fichier non disponible"}
            </Button>
            {document.transactionId && (
              <Button variant="outline" asChild className="flex-1">
                <a
                  href={`https://stellar.expert/explorer/testnet/tx/${document.transactionId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Voir sur Stellar
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DocumentPreviewDialog;
