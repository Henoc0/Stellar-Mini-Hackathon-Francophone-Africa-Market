import { useState, useRef } from "react";
import { User, Mail, Building, Camera, Save, Loader2, Bell, Shield, Palette, Moon, Sun, Trash2, Key, Award, Zap, Wallet, ExternalLink, LogOut, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ImageCropDialog from "@/components/ImageCropDialog";
import VerificationBadge from "@/components/VerificationBadge";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";

const Settings = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  
  const { signOut, user } = useAuth();
  const { profile, stats, updateProfile, uploadAvatar, getInitials, loading } = useProfile();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: profile?.first_name || '',
    lastName: profile?.last_name || '',
    institution: profile?.institution || '',
  });
  
  const [notifications, setNotifications] = useState({
    email: true,
    certifications: true,
    verifications: false,
    marketing: false,
  });
  
  // Image crop states
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [cropDialogOpen, setCropDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { toast } = useToast();

  // Update form data when profile loads
  useState(() => {
    if (profile) {
      setFormData({
        firstName: profile.first_name || '',
        lastName: profile.last_name || '',
        institution: profile.institution || '',
      });
    }
  });

  // Handle dark mode toggle
  const toggleDarkMode = (enabled: boolean) => {
    setDarkMode(enabled);
    if (enabled) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Format invalide",
        description: "Veuillez sélectionner une image (JPG, PNG)",
        variant: "destructive",
      });
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "Fichier trop volumineux",
        description: "L'image ne doit pas dépasser 2 MB",
        variant: "destructive",
      });
      return;
    }
    
    const reader = new FileReader();
    reader.onload = () => {
      setImageToCrop(reader.result as string);
      setCropDialogOpen(true);
    };
    reader.readAsDataURL(file);
    
    // Reset input
    e.target.value = '';
  };

  const handleCropComplete = async (croppedImage: string) => {
    // Convert base64 to blob
    const response = await fetch(croppedImage);
    const blob = await response.blob();
    const file = new File([blob], 'avatar.jpg', { type: 'image/jpeg' });
    
    const { error } = await uploadAvatar(file);
    
    if (error) {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour la photo de profil.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Photo mise à jour",
        description: "Votre photo de profil a été mise à jour.",
      });
    }
  };

  const handleRemoveAvatar = async () => {
    const { error } = await updateProfile({ avatar_url: null });
    
    if (error) {
      toast({
        title: "Erreur",
        description: "Impossible de supprimer la photo de profil.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Photo supprimée",
        description: "Votre photo de profil a été supprimée.",
      });
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    
    const { error } = await updateProfile({
      first_name: formData.firstName,
      last_name: formData.lastName,
      institution: formData.institution,
    });
    
    setIsLoading(false);
    
    if (error) {
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder les modifications.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Paramètres sauvegardés",
        description: "Vos modifications ont été enregistrées.",
      });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
    toast({
      title: "Déconnexion réussie",
      description: "À bientôt sur EduCred !",
    });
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
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Paramètres
          </h1>
          <p className="text-muted-foreground">
            Gérez votre profil et vos préférences
          </p>
        </div>

        {/* Profile Section */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Profil</h2>
            {profile?.verified_badge && <VerificationBadge type="verified" size="sm" />}
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative group">
                {profile?.avatar_url ? (
                  <img 
                    src={profile.avatar_url} 
                    alt="Photo de profil"
                    className="w-24 h-24 rounded-full object-cover border-2 border-border"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold border-2 border-border">
                    {getInitials()}
                  </div>
                )}
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-muted-foreground">JPG, PNG max 2MB</p>
                {profile?.avatar_url && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleRemoveAvatar}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Supprimer
                  </Button>
                )}
              </div>
            </div>

            {/* Form */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="pl-9 bg-muted"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="institution">Établissement</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="institution"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    className="pl-9"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Account Stats */}
          <div className="mt-6 pt-6 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{stats?.total_certifications || 0}</p>
              <p className="text-sm text-muted-foreground">Certifications</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{stats?.total_verifications || 0}</p>
              <p className="text-sm text-muted-foreground">Vérifications</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{stats?.total_shares || 0}</p>
              <p className="text-sm text-muted-foreground">Partages</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary capitalize">{stats?.plan_type || 'free'}</p>
              <p className="text-sm text-muted-foreground">Plan actuel</p>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Notifications email</p>
                <p className="text-sm text-muted-foreground">Recevoir les notifications par email</p>
              </div>
              <Switch
                checked={notifications.email}
                onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
              />
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Certifications</p>
                <p className="text-sm text-muted-foreground">Alertes lors de nouvelles certifications</p>
              </div>
              <Switch
                checked={notifications.certifications}
                onCheckedChange={(checked) => setNotifications({ ...notifications, certifications: checked })}
              />
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Vérifications</p>
                <p className="text-sm text-muted-foreground">Alertes quand vos documents sont vérifiés</p>
              </div>
              <Switch
                checked={notifications.verifications}
                onCheckedChange={(checked) => setNotifications({ ...notifications, verifications: checked })}
              />
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Marketing</p>
                <p className="text-sm text-muted-foreground">Recevoir les actualités et offres</p>
              </div>
              <Switch
                checked={notifications.marketing}
                onCheckedChange={(checked) => setNotifications({ ...notifications, marketing: checked })}
              />
            </div>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 mb-6">
            <Palette className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Apparence</h2>
          </div>

          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
              <div>
                <p className="font-medium text-foreground">Mode sombre</p>
                <p className="text-sm text-muted-foreground">Activer le thème sombre</p>
              </div>
            </div>
            <Switch
              checked={darkMode}
              onCheckedChange={toggleDarkMode}
            />
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Sécurité</h2>
          </div>

          <div className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              <Key className="w-4 h-4 mr-2" />
              Changer le mot de passe
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Se déconnecter
            </Button>
            <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Supprimer mon compte
            </Button>
          </div>
        </div>

        {/* Blockchain Wallet Section */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="flex items-center gap-3 mb-6">
            <Wallet className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Wallet Stellar</h2>
          </div>

          <div className="bg-muted rounded-xl p-4 mb-4">
            <p className="text-xs text-muted-foreground mb-1">Adresse du wallet intégré</p>
            <p className="font-mono text-sm text-foreground truncate">GCED...4X7H</p>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-muted-foreground">Réseau Testnet</span>
            </div>
            <a 
              href="https://stellar.expert/explorer/testnet" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline flex items-center gap-1"
            >
              Explorer
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Button onClick={handleSave} disabled={isLoading} size="lg">
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" />
                Sauvegarder les modifications
              </>
            )}
          </Button>
        </div>

        {/* Image Crop Dialog */}
        {imageToCrop && (
          <ImageCropDialog
            isOpen={cropDialogOpen}
            onClose={() => {
              setCropDialogOpen(false);
              setImageToCrop(null);
            }}
            imageSrc={imageToCrop}
            onCropComplete={handleCropComplete}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default Settings;
