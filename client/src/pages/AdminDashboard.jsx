import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { Loader2, LogOut, Plus, Pencil, Trash2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!localStorage.getItem("admin_auth")) setLocation("/admin/login");
  }, [setLocation]);

  const { data: contacts, isLoading: loadingContacts } = useQuery({ queryKey: ["/api/admin/contacts"] });
  const { data: solutions, isLoading: loadingSolutions } = useQuery({ queryKey: ["/api/solutions"] });
  const { data: projects, isLoading: loadingProjects } = useQuery({ queryKey: ["/api/projects"] });
  const { data: leadership, isLoading: loadingLeadership } = useQuery({ queryKey: ["/api/leadership"] });

  const deleteMutation = useMutation({
    mutationFn: async ({ type, id }) => apiRequest("DELETE", `/api/admin/${type}/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries();
      toast({ title: "Deleted successfully" });
    }
  });

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    setLocation("/admin/login");
  };

  if (loadingContacts || loadingSolutions || loadingProjects || loadingLeadership) {
    return <div className="flex items-center justify-center min-h-screen"><Loader2 className="animate-spin" /></div>;
  }

  return (
    <div className="min-h-screen bg-muted/50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <Button variant="outline" onClick={handleLogout} className="gap-2"><LogOut className="w-4 h-4" /> Logout</Button>
        </div>

        <Tabs defaultValue="contacts">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="contacts">Submissions</TabsTrigger>
            <TabsTrigger value="solutions">Solutions</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="leadership">Leadership</TabsTrigger>
          </TabsList>

          <TabsContent value="contacts">
            {/* ... contacts content ... */}
          </TabsContent>

          <TabsContent value="solutions">
            {/* ... solutions content ... */}
          </TabsContent>

          <TabsContent value="projects">
            {/* ... projects content ... */}
          </TabsContent>

          <TabsContent value="leadership">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Manage Leadership</CardTitle>
                <LeaderDialog />
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leadership?.map((l) => (
                      <TableRow key={l._id}>
                        <TableCell className="font-bold">{l.name}</TableCell>
                        <TableCell>{l.role}</TableCell>
                        <TableCell className="text-right space-x-2">
                          <LeaderDialog leader={l} />
                          <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate({ type: 'leadership', id: l._id })}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function LeaderDialog({ leader }) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data) => {
      if (leader) return apiRequest("PATCH", `/api/admin/leadership/${leader._id}`, data);
      return apiRequest("POST", "/api/admin/leadership", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      setOpen(false);
      toast({ title: "Saved successfully" });
    }
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={leader ? "ghost" : "default"} size={leader ? "icon" : "default"}>
          {leader ? <Pencil className="w-4 h-4" /> : <><Plus className="w-4 h-4 mr-2" /> Add Leader</>}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>{leader ? "Edit" : "Add"} Leader</DialogTitle></DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(Object.fromEntries(new FormData(e.target))); }} className="space-y-4">
          <Input name="name" placeholder="Name" defaultValue={leader?.name} required />
          <Input name="role" placeholder="Role" defaultValue={leader?.role} required />
          <Textarea name="bio" placeholder="Bio" defaultValue={leader?.bio} required />
          <Button type="submit" className="w-full" disabled={mutation.isPending}>Save</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SolutionDialog({ solution }) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data) => {
      if (solution) return apiRequest("PATCH", `/api/admin/solutions/${solution._id}`, data);
      return apiRequest("POST", "/api/admin/solutions", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      setOpen(false);
      toast({ title: "Saved successfully" });
    }
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={solution ? "ghost" : "default"} size={solution ? "icon" : "default"}>
          {solution ? <Pencil className="w-4 h-4" /> : <><Plus className="w-4 h-4 mr-2" /> Add Solution</>}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>{solution ? "Edit" : "Add"} Solution</DialogTitle></DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(Object.fromEntries(new FormData(e.target))); }} className="space-y-4">
          <Input name="title" placeholder="Title" defaultValue={solution?.title} required />
          <Textarea name="description" placeholder="Description" defaultValue={solution?.description} required />
          <Button type="submit" className="w-full" disabled={mutation.isPending}>Save</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ProjectDialog({ project }) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data) => {
      if (project) return apiRequest("PATCH", `/api/admin/projects/${project._id}`, data);
      return apiRequest("POST", "/api/admin/projects", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      setOpen(false);
      toast({ title: "Saved successfully" });
    }
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={project ? "ghost" : "default"} size={project ? "icon" : "default"}>
          {project ? <Pencil className="w-4 h-4" /> : <><Plus className="w-4 h-4 mr-2" /> Add Project</>}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>{project ? "Edit" : "Add"} Project</DialogTitle></DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(Object.fromEntries(new FormData(e.target))); }} className="space-y-4">
          <Input name="title" placeholder="Project Title" defaultValue={project?.title} required />
          <Input name="projectType" placeholder="Type (e.g. Plastic Recycling)" defaultValue={project?.projectType} required />
          <Input name="location" placeholder="Location" defaultValue={project?.location} required />
          <Input name="client" placeholder="Client" defaultValue={project?.client} required />
          <Button type="submit" className="w-full" disabled={mutation.isPending}>Save</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
