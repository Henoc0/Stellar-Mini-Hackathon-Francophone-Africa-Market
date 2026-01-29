import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Copy, Check, Link2, QrCode, Download, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  documentData: {
    id: string;
    name: string;
    transactionId?: string;
  };
}

const ShareDialog = ({ isOpen, onClose, documentData }: ShareDialogProps) => {
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(true);
  const { toast } = useToast();

  const shareUrl = `${window.location.origin}/verify/${documentData.transactionId || documentData.id}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({
        title: "Lien copié !",
        description: "Le lien de vérification a été copié dans le presse-papier.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Erreur",
        description: "Impossible de copier le lien.",
        variant: "destructive",
      });
    }
  };

  const downloadQRCode = () => {
    const svg = document.querySelector("#qr-code-svg") as SVGElement;
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.download = `qr-${documentData.name.replace(/\s+/g, "-")}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();

      toast({
        title: "QR code téléchargé",
        description: "Le QR code a été enregistré dans vos téléchargements.",
      });
    };

    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-primary" />
            Partager le document
          </DialogTitle>
          <DialogDescription>
            Partagez "{documentData.name}" via un lien ou un QR code
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="link" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="link" className="flex items-center gap-2">
              <Link2 className="w-4 h-4" />
              Lien
            </TabsTrigger>
            <TabsTrigger value="qrcode" className="flex items-center gap-2">
              <QrCode className="w-4 h-4" />
              QR Code
            </TabsTrigger>
          </TabsList>

          <TabsContent value="link" className="space-y-4 mt-4">
            {/* Privacy Toggle */}
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                {isPublic ? (
                  <Globe className="w-5 h-5 text-primary" />
                ) : (
                  <Lock className="w-5 h-5 text-muted-foreground" />
                )}
                <div>
                  <Label htmlFor="public-toggle" className="font-medium">
                    {isPublic ? "Public" : "Privé"}
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    {isPublic
                      ? "Tout le monde peut vérifier ce document"
                      : "Seuls les utilisateurs avec le lien peuvent vérifier"}
                  </p>
                </div>
              </div>
              <Switch
                id="public-toggle"
                checked={isPublic}
                onCheckedChange={setIsPublic}
              />
            </div>

            {/* Link Input */}
            <div className="space-y-2">
              <Label>Lien de vérification</Label>
              <div className="flex gap-2">
                <Input
                  value={shareUrl}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button onClick={copyLink} variant="outline" size="icon">
                  {copied ? (
                    <Check className="w-4 h-4 text-success" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            <Button onClick={copyLink} className="w-full">
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copié !
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copier le lien
                </>
              )}
            </Button>
          </TabsContent>

          <TabsContent value="qrcode" className="space-y-4 mt-4">
            {/* QR Code Display */}
            <div className="flex flex-col items-center gap-4 p-6 bg-background border border-border rounded-xl">
              <QRCodeSVG
                id="qr-code-svg"
                value={shareUrl}
                size={200}
                level="H"
                includeMargin
                className="rounded-lg"
              />
              <p className="text-sm text-muted-foreground text-center">
                Scannez ce QR code pour vérifier l'authenticité du document
              </p>
            </div>

            {/* Download Button */}
            <Button onClick={downloadQRCode} className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Télécharger le QR code
            </Button>

            {/* Copy Link Button */}
            <Button onClick={copyLink} variant="outline" className="w-full">
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Lien copié !
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copier le lien aussi
                </>
              )}
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default ShareDialog;
