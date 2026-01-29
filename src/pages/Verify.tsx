import { useState, useCallback, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import { 
  Upload, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Hash, 
  Loader2, 
  ExternalLink,
  Shield,
  Search,
  Download,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CertifiedDocument, formatFileSize } from "@/lib/documentStore";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

type VerificationResult = "success" | "failed" | null;

// Component for displaying a shared document
const SharedDocumentView = ({ document }: { document: CertifiedDocument }) => {
  const canPreview = document.fileData && (
    document.mimeType?.startsWith("image/") || 
    document.mimeType === "application/pdf"
  );

  const handleDownload = () => {
    if (document.fileData) {
      const link = window.document.createElement("a");
      link.href = document.fileData;
      link.download = document.name;
      link.click();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Retour à l'accueil
            </Link>

            {/* Success Badge */}
            <div className="text-center mb-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/20 text-success text-sm font-medium mb-4">
                <CheckCircle className="w-4 h-4" />
                Document certifié sur blockchain
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {document.name}
              </h1>
              <p className="text-muted-foreground">
                Ce document a été authentifié via EduCred
              </p>
            </div>

            {/* Document Preview Card */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden animate-fade-in-up">
              {/* Preview Area */}
              <div className="bg-muted min-h-[400px] flex items-center justify-center">
                {canPreview ? (
                  document.mimeType?.startsWith("image/") ? (
                    <img
                      src={document.fileData}
                      alt={document.name}
                      className="max-w-full max-h-[500px] object-contain"
                    />
                  ) : document.mimeType === "application/pdf" ? (
                    <iframe
                      src={document.fileData}
                      className="w-full h-[500px]"
                      title={document.name}
                    />
                  ) : null
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center px-4">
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
              <div className="p-6 border-t border-border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-6">
                  <div>
                    <p className="text-muted-foreground">Type</p>
                    <p className="font-medium text-foreground">{document.type}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Taille</p>
                    <p className="font-medium text-foreground">{document.size}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date de certification</p>
                    <p className="font-medium text-foreground">
                      {new Date(document.date).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Statut</p>
                    <p className="font-medium text-success">Certifié ✓</p>
                  </div>
                </div>

                {/* Hash */}
                {document.hash && (
                  <div className="p-4 bg-muted rounded-lg mb-6">
                    <p className="text-xs text-muted-foreground mb-1">Empreinte SHA256</p>
                    <p className="text-xs font-mono text-foreground break-all">
                      {document.hash}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {document.fileData && (
                    <Button onClick={handleDownload} className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Télécharger le document
                    </Button>
                  )}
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
            </div>

            {/* Security Info */}
            <div className="mt-6 p-4 bg-card border border-border rounded-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Document authentifié</h4>
                  <p className="text-sm text-muted-foreground">
                    L'intégrité de ce document a été vérifiée via la blockchain Stellar. 
                    Toute modification du fichier original serait détectée.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

// Component for document not found
const DocumentNotFound = ({ transactionId }: { transactionId: string }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Retour à l'accueil
            </Link>

            <div className="bg-card border border-border rounded-2xl p-8 animate-fade-in">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-destructive/10 flex items-center justify-center">
                <XCircle className="w-10 h-10 text-destructive" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Document non trouvé
              </h1>
              <p className="text-muted-foreground mb-6">
                Le document avec l'identifiant <span className="font-mono text-sm">{transactionId}</span> n'a pas été trouvé dans notre registre.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Cela peut signifier que le lien est invalide ou que le document n'a jamais été certifié via EduCred.
              </p>
              <Button asChild>
                <Link to="/verify">
                  Vérifier un autre document
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const Verify = () => {
  const { transactionId: urlTransactionId } = useParams<{ transactionId: string }>();
  const [sharedDocument, setSharedDocument] = useState<CertifiedDocument | null>(null);
  const [isLoadingShared, setIsLoadingShared] = useState(!!urlTransactionId);
  const [sharedNotFound, setSharedNotFound] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [transactionId, setTransactionId] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult>(null);
  const [verificationData, setVerificationData] = useState<{
    hash: string;
    date: string;
    issuer: string;
    documentName: string;
    stellarTx: string;
  } | null>(null);

  // Load shared document from URL parameter
  useEffect(() => {
    const loadSharedDocument = async () => {
      if (!urlTransactionId) {
        setIsLoadingShared(false);
        return;
      }

      setIsLoadingShared(true);
      setSharedNotFound(false);
      setSharedDocument(null);
      
      try {
        // Search in Supabase by transaction_id first
        const { data: docByTxId, error: txError } = await supabase
          .from('documents')
          .select('*')
          .eq('transaction_id', urlTransactionId)
          .maybeSingle();
        
        let doc = docByTxId;
        
        // If not found by transaction_id, try by document id
        if (txError || !doc) {
          const { data: docById, error: idError } = await supabase
            .from('documents')
            .select('*')
            .eq('id', urlTransactionId)
            .maybeSingle();
          
          if (idError || !docById) {
            setSharedNotFound(true);
            setIsLoadingShared(false);
            return;
          }
          
          doc = docById;
        }
        
        // Convert Supabase document to CertifiedDocument
        let fileData: string | undefined;
        
        if (doc.file_url) {
          try {
            const url = new URL(doc.file_url);
            const pathParts = url.pathname.split('/object/public/documents/');
            
            if (pathParts.length > 1) {
              const filePath = decodeURIComponent(pathParts[1]);
              
              const { data: signedUrlData, error: signedError } = await supabase.storage
                .from('documents')
                .createSignedUrl(filePath, 3600);
              
              if (!signedError && signedUrlData?.signedUrl) {
                fileData = signedUrlData.signedUrl;
              }
            }
          } catch (storageError) {
            console.error('Error getting signed URL:', storageError);
          }
        }
        
        const certifiedDoc: CertifiedDocument = {
          id: doc.id,
          name: doc.name,
          type: doc.file_type,
          size: formatFileSize(doc.file_size),
          date: doc.created_at,
          status: doc.status as "pending" | "certified",
          hash: doc.hash,
          transactionId: doc.transaction_id,
          fileData,
          mimeType: doc.mime_type || undefined,
        };
        
        setSharedDocument(certifiedDoc);
      } catch (err) {
        console.error('Error loading document:', err);
        setSharedNotFound(true);
      } finally {
        setIsLoadingShared(false);
      }
    };

    loadSharedDocument();
  }, [urlTransactionId]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setResult(null);
      setVerificationData(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    maxFiles: 1,
  });

  const handleVerify = async () => {
    if (!file && !transactionId) return;

    setIsVerifying(true);
    setResult(null);

    // Simulate verification
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock result - 70% chance of success for demo
    const success = Math.random() > 0.3;

    if (success) {
      setResult("success");
      setVerificationData({
        hash: `sha256:${Math.random().toString(36).substr(2, 64)}`,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        issuer: "Université de Paris",
        documentName: file?.name || "Document certifié",
        stellarTx: `TX${Math.random().toString(36).substr(2, 16).toUpperCase()}`,
      });
    } else {
      setResult("failed");
      setVerificationData(null);
    }

    setIsVerifying(false);
  };

  const resetVerification = () => {
    setFile(null);
    setTransactionId("");
    setResult(null);
    setVerificationData(null);
  };

  // Show loading state for shared document
  if (isLoadingShared) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Chargement du document...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Show shared document view if found
  if (sharedDocument) {
    return <SharedDocumentView document={sharedDocument} />;
  }

  // Show not found page if shared document doesn't exist
  if (sharedNotFound && urlTransactionId) {
    return <DocumentNotFound transactionId={urlTransactionId} />;
  }

  // Default verification page
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                Vérification publique
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Vérifier un document
              </h1>
              <p className="text-muted-foreground text-lg">
                Uploadez un document ou entrez un ID de transaction pour 
                vérifier son authenticité sur la blockchain.
              </p>
            </div>

            {/* Verification Card */}
            <div className="bg-card border border-border rounded-2xl p-8 animate-fade-in-up">
              {result === null ? (
                <>
                  {/* Dropzone */}
                  <div
                    {...getRootProps()}
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer mb-6 ${
                      isDragActive
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50 hover:bg-accent/50"
                    }`}
                  >
                    <input {...getInputProps()} />
                    {file ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileText className="w-8 h-8 text-primary" />
                        <div className="text-left">
                          <p className="font-medium text-foreground">{file.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <Upload className={`w-10 h-10 ${isDragActive ? "text-primary" : "text-muted-foreground"}`} />
                        <div>
                          <p className="font-medium text-foreground">
                            Glissez votre document ici
                          </p>
                          <p className="text-sm text-muted-foreground">
                            ou cliquez pour sélectionner
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-sm text-muted-foreground">ou</span>
                    <div className="flex-1 h-px bg-border" />
                  </div>

                  {/* Transaction ID Input */}
                  <div className="mb-6">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        placeholder="Entrez l'ID de transaction Stellar"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Verify Button */}
                  <Button
                    onClick={handleVerify}
                    disabled={!file && !transactionId}
                    className="w-full"
                    size="lg"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Vérification en cours...
                      </>
                    ) : (
                      <>
                        <Shield className="w-5 h-5" />
                        Vérifier l'authenticité
                      </>
                    )}
                  </Button>
                </>
              ) : result === "success" ? (
                <div className="text-center animate-scale-in">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-success" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Document certifié ✓
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Ce document a été vérifié et authentifié sur la blockchain Stellar.
                  </p>

                  {verificationData && (
                    <div className="bg-muted rounded-xl p-6 text-left space-y-4 mb-6">
                      <div>
                        <p className="text-sm text-muted-foreground">Document</p>
                        <p className="font-medium text-foreground">{verificationData.documentName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Hash SHA256</p>
                        <p className="font-mono text-xs text-foreground break-all">{verificationData.hash}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date de certification</p>
                        <p className="font-medium text-foreground">
                          {new Date(verificationData.date).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Émetteur</p>
                        <p className="font-medium text-foreground">{verificationData.issuer}</p>
                      </div>
                      <a
                        href={`https://stellar.expert/explorer/testnet/tx/${verificationData.stellarTx}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
                      >
                        Voir sur Stellar Explorer
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}

                  <Button onClick={resetVerification} variant="outline" className="w-full">
                    Vérifier un autre document
                  </Button>
                </div>
              ) : (
                <div className="text-center animate-scale-in">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-destructive/10 flex items-center justify-center">
                    <XCircle className="w-10 h-10 text-destructive" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Document non reconnu
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Ce document n'a pas été trouvé dans notre registre blockchain. 
                    Il n'a peut-être jamais été certifié via EduCred.
                  </p>

                  <Button onClick={resetVerification} variant="outline" className="w-full">
                    Essayer avec un autre document
                  </Button>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-xl p-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <Hash className="w-6 h-6 text-primary mb-3" />
                <h4 className="font-medium text-foreground mb-1">Empreinte unique</h4>
                <p className="text-sm text-muted-foreground">
                  Nous comparons le hash SHA256 de votre document avec celui stocké sur Stellar
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                <Shield className="w-6 h-6 text-primary mb-3" />
                <h4 className="font-medium text-foreground mb-1">100% confidentiel</h4>
                <p className="text-sm text-muted-foreground">
                  Votre document n'est jamais stocké - seul le hash est comparé
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <CheckCircle className="w-6 h-6 text-primary mb-3" />
                <h4 className="font-medium text-foreground mb-1">Instantané</h4>
                <p className="text-sm text-muted-foreground">
                  La vérification est effectuée en quelques secondes
                </p>
              </div>
            </div>

            {/* Trust Stats */}
            <div className="mt-8 bg-primary/5 border border-primary/20 rounded-xl p-6 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-foreground">1,247</p>
                  <p className="text-xs text-muted-foreground">Documents vérifiés</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">99.9%</p>
                  <p className="text-xs text-muted-foreground">Taux de succès</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">&lt;2s</p>
                  <p className="text-xs text-muted-foreground">Temps moyen</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Verify;