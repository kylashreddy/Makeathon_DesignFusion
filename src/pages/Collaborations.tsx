import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { MailPlus, Users, Sparkles, UserPlus, Trash2, Share2, Clock, CheckCircle, XCircle, Settings, Bell } from "lucide-react";

type Collaborator = {
  id: string;
  email: string;
  name: string;
  role: "owner" | "admin" | "member" | "viewer";
  status: "pending" | "accepted" | "declined";
  joinedAt: Date;
  lastActive: Date;
};

type Project = {
  id: string;
  name: string;
  type: "3D Design" | "Circuit";
  collaborators: string[];
  createdAt: Date;
  updatedAt: Date;
};

const Collaborations = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"admin" | "member" | "viewer">("member");
  const [loading, setLoading] = useState(false);
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: "1",
      email: "john.doe@example.com",
      name: "John Doe",
      role: "admin",
      status: "accepted",
      joinedAt: new Date("2024-01-15"),
      lastActive: new Date("2024-01-20")
    },
    {
      id: "2", 
      email: "jane.smith@example.com",
      name: "Jane Smith",
      role: "member",
      status: "pending",
      joinedAt: new Date("2024-01-18"),
      lastActive: new Date("2024-01-18")
    }
  ]);
  
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "Smart Home Circuit",
      type: "Circuit",
      collaborators: ["1", "2"],
      createdAt: new Date("2024-01-10"),
      updatedAt: new Date("2024-01-20")
    },
    {
      id: "2",
      name: "Modern Villa Design",
      type: "3D Design", 
      collaborators: ["1"],
      createdAt: new Date("2024-01-12"),
      updatedAt: new Date("2024-01-19")
    }
  ]);

  const [activeTab, setActiveTab] = useState<"team" | "projects" | "invites">("team");

  const inviteCollaborator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const newCollaborator: Collaborator = {
        id: Date.now().toString(),
        email,
        name,
        role,
        status: "pending",
        joinedAt: new Date(),
        lastActive: new Date()
      };
      
      setCollaborators(prev => [...prev, newCollaborator]);
      setEmail("");
      setName("");
      setRole("member");
      setLoading(false);
      
      // Simulate email notification
      console.log(`Invitation sent to ${email} for ${name} as ${role}`);
    }, 1000);
  };

  const removeCollaborator = (id: string) => {
    setCollaborators(prev => prev.filter(c => c.id !== id));
    setProjects(prev => prev.map(p => ({
      ...p,
      collaborators: p.collaborators.filter(c => c !== id)
    })));
  };

  const updateRole = (id: string, newRole: Collaborator["role"]) => {
    setCollaborators(prev => prev.map(c => 
      c.id === id ? { ...c, role: newRole } : c
    ));
  };

  const shareProject = (projectId: string, collaboratorIds: string[]) => {
    setProjects(prev => prev.map(p => 
      p.id === projectId 
        ? { ...p, collaborators: [...new Set([...p.collaborators, ...collaboratorIds])] }
        : p
    ));
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <CustomCursor />
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary animate-bounce">
            <Users className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Team Collaboration</h1>
          <p className="mt-2 text-muted-foreground">Manage your team, share projects, and collaborate on 3D designs and circuits.</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8 flex justify-center">
          <div className="flex rounded-lg border bg-background/50 p-1">
            <Button
              variant={activeTab === "team" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("team")}
              className="gap-2"
            >
              <Users className="h-4 w-4" />
              Team ({collaborators.length})
            </Button>
            <Button
              variant={activeTab === "projects" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("projects")}
              className="gap-2"
            >
              <Share2 className="h-4 w-4" />
              Projects ({projects.length})
            </Button>
            <Button
              variant={activeTab === "invites" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("invites")}
              className="gap-2"
            >
              <Bell className="h-4 w-4" />
              Invites ({collaborators.filter(c => c.status === "pending").length})
            </Button>
          </div>
        </div>

        {/* Team Management Tab */}
        {activeTab === "team" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-background/95 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-background/80">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <UserPlus className="h-5 w-5 text-primary animate-pulse" />
                  <h2 className="text-lg font-semibold text-foreground">Invite Team Member</h2>
                </div>
                <form onSubmit={inviteCollaborator} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      type="text" 
                      placeholder="John Doe" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="john@example.com" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <select 
                      id="role"
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={role}
                      onChange={(e) => setRole(e.target.value as "admin" | "member" | "viewer")}
                    >
                      <option value="member">Member - Can edit projects</option>
                      <option value="admin">Admin - Can manage team</option>
                      <option value="viewer">Viewer - Read only access</option>
                    </select>
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Sending Invite..." : "Send Invitation"}
                  </Button>
                </form>
              </div>
            </Card>

            <Card className="border-border bg-background/95 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-background/80">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <Users className="h-5 w-5 text-primary animate-pulse" />
                  <h2 className="text-lg font-semibold text-foreground">Team Members</h2>
                </div>
                <div className="space-y-3">
                  {collaborators.map((collaborator) => (
                    <div key={collaborator.id} className="flex items-center justify-between rounded-lg border p-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{collaborator.name}</span>
                          <Badge variant={collaborator.status === "accepted" ? "default" : "secondary"}>
                            {collaborator.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{collaborator.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline">{collaborator.role}</Badge>
                          <span className="text-xs text-muted-foreground">
                            Last active: {collaborator.lastActive.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => updateRole(collaborator.id, collaborator.role === "admin" ? "member" : "admin")}
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeCollaborator(collaborator.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <Card className="border-border bg-background/95 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-background/80">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <Share2 className="h-5 w-5 text-primary animate-pulse" />
                  <h2 className="text-lg font-semibold text-foreground">Shared Projects</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {projects.map((project) => (
                    <div key={project.id} className="rounded-lg border p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium">{project.name}</h3>
                        <Badge variant="outline">{project.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {project.collaborators.length} collaborator(s)
                      </p>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" className="gap-2">
                          <Share2 className="h-4 w-4" />
                          Share
                        </Button>
                        <span className="text-xs text-muted-foreground">
                          Updated {project.updatedAt.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Invites Tab */}
        {activeTab === "invites" && (
          <Card className="border-border bg-background/95 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-5">
                <Bell className="h-5 w-5 text-primary animate-pulse" />
                <h2 className="text-lg font-semibold text-foreground">Pending Invitations</h2>
              </div>
              <div className="space-y-3">
                {collaborators.filter(c => c.status === "pending").map((collaborator) => (
                  <div key={collaborator.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{collaborator.name}</span>
                        <Badge variant="secondary">Pending</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{collaborator.email}</p>
                      <span className="text-xs text-muted-foreground">
                        Invited {collaborator.joinedAt.toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {collaborators.filter(c => c.status === "pending").length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    No pending invitations
                  </p>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Collaborations;


