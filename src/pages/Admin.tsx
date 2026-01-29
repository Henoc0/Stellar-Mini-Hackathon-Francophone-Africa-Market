import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  FileText,
  Activity,
  TrendingUp,
  BarChart3,
  Settings,
  LogOut,
  Search,
  Filter,
  Download,
  Eye,
  MoreHorizontal,
  CheckCircle,
  Clock,
  AlertCircle,
  Ticket,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/logo.png";

// Mock data
const stats = [
  { label: "Utilisateurs totaux", value: "1,234", change: "+12%", icon: Users },
  { label: "Documents certifiés", value: "5,678", change: "+8%", icon: FileText },
  { label: "Vérifications aujourd'hui", value: "234", change: "+23%", icon: Activity },
  { label: "Revenus ce mois", value: "450,000 FCFA", change: "+15%", icon: TrendingUp },
];

const recentUsers = [
  { id: "1", name: "Marie Kouassi", email: "marie@email.com", docs: 5, date: "2024-01-05" },
  { id: "2", name: "Paul Mensah", email: "paul@email.com", docs: 3, date: "2024-01-04" },
  { id: "3", name: "Amina Diallo", email: "amina@email.com", docs: 8, date: "2024-01-03" },
  { id: "4", name: "Kofi Asante", email: "kofi@email.com", docs: 2, date: "2024-01-02" },
];

const recentTickets = [
  { id: "T001", user: "Marie Kouassi", subject: "Problème de certification", status: "open", date: "2024-01-05" },
  { id: "T002", user: "Paul Mensah", subject: "Question sur les tarifs", status: "resolved", date: "2024-01-04" },
  { id: "T003", user: "Amina Diallo", subject: "Document non reconnu", status: "pending", date: "2024-01-03" },
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "users" | "transactions" | "support">("dashboard");

  const navItems = [
    { id: "dashboard", label: "Tableau de bord", icon: BarChart3 },
    { id: "users", label: "Utilisateurs", icon: Users },
    { id: "transactions", label: "Transactions", icon: Activity },
    { id: "support", label: "Support", icon: Ticket },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden lg:block">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center gap-2 px-6 border-b border-border">
            <img src={logo} alt="EduCred" className="w-10 h-10 rounded-lg" />
            <div>
              <span className="text-lg font-bold text-foreground">EduCred</span>
              <span className="block text-xs text-primary font-medium">Admin</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-6 px-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Bottom */}
          <div className="p-4 border-t border-border space-y-2">
            <Link to="/settings">
              <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
                <Settings className="w-5 h-5" />
                Paramètres
              </Button>
            </Link>
            <Link to="/">
              <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
                <LogOut className="w-5 h-5" />
                Déconnexion
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {navItems.find((item) => item.id === activeTab)?.label}
            </h1>
            <p className="text-muted-foreground">
              Gérez la plateforme EduCred
            </p>
          </div>

          {activeTab === "dashboard" && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="bg-card border border-border rounded-xl p-6 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <stat.icon className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium text-success">{stat.change}</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent Users */}
              <div className="bg-card border border-border rounded-xl mb-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <h2 className="text-lg font-semibold text-foreground">Utilisateurs récents</h2>
                  <Button variant="ghost" size="sm">Voir tout</Button>
                </div>
                <div className="divide-y divide-border">
                  {recentUsers.map((user) => (
                    <div key={user.id} className="p-4 flex items-center gap-4 hover:bg-accent/50 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                        {user.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground">{user.name}</h4>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">{user.docs} docs</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(user.date).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Log */}
              <div className="bg-card border border-border rounded-xl animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <h2 className="text-lg font-semibold text-foreground">Activité récente</h2>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Exporter
                  </Button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">Nouveau document certifié par <strong>Marie Kouassi</strong></p>
                      <p className="text-xs text-muted-foreground">Il y a 5 minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">Nouvel utilisateur inscrit : <strong>Paul Mensah</strong></p>
                      <p className="text-xs text-muted-foreground">Il y a 15 minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                      <Eye className="w-4 h-4 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">Vérification effectuée sur document #TX8A7B3C</p>
                      <p className="text-xs text-muted-foreground">Il y a 30 minutes</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "support" && (
            <div className="bg-card border border-border rounded-xl animate-fade-in-up">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-lg font-semibold text-foreground">Tickets de support</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtrer
                  </Button>
                </div>
              </div>
              <div className="divide-y divide-border">
                {recentTickets.map((ticket) => (
                  <div key={ticket.id} className="p-4 flex items-center gap-4 hover:bg-accent/50 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-muted-foreground">#{ticket.id}</span>
                        <h4 className="font-medium text-foreground">{ticket.subject}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{ticket.user}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {ticket.status === "open" && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
                          <Clock className="w-3 h-3" />
                          Ouvert
                        </span>
                      )}
                      {ticket.status === "resolved" && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                          <CheckCircle className="w-3 h-3" />
                          Résolu
                        </span>
                      )}
                      {ticket.status === "pending" && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          <AlertCircle className="w-3 h-3" />
                          En attente
                        </span>
                      )}
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === "users" || activeTab === "transactions") && (
            <div className="bg-card border border-border rounded-xl p-16 text-center animate-fade-in">
              <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Section en développement</h3>
              <p className="text-muted-foreground">
                Cette fonctionnalité sera disponible prochainement.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
