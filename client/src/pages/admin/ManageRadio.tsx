import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Loader2, Radio } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function ManageRadio() {
  const utils = trpc.useUtils();
  const { data: radioConfigs, isLoading } = trpc.radio.listAll.useQuery();
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingConfig, setEditingConfig] = useState<any>(null);
  const [formData, setFormData] = useState({ title: "", streamUrl: "", description: "", isActive: false });

  const createConfig = trpc.radio.create.useMutation({
    onSuccess: () => {
      utils.radio.listAll.invalidate();
      utils.radio.getActive.invalidate();
      toast.success("Configuración creada correctamente");
      setDialogOpen(false);
      resetForm();
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  const updateConfig = trpc.radio.update.useMutation({
    onSuccess: () => {
      utils.radio.listAll.invalidate();
      utils.radio.getActive.invalidate();
      toast.success("Configuración actualizada correctamente");
      setDialogOpen(false);
      setEditingConfig(null);
      resetForm();
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  const deleteConfig = trpc.radio.delete.useMutation({
    onSuccess: () => {
      utils.radio.listAll.invalidate();
      utils.radio.getActive.invalidate();
      toast.success("Configuración eliminada correctamente");
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  const resetForm = () => setFormData({ title: "", streamUrl: "", description: "", isActive: false });

  const handleEdit = (config: any) => {
    setEditingConfig(config);
    setFormData({ title: config.title, streamUrl: config.streamUrl, description: config.description || "", isActive: config.isActive });
    setDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.streamUrl) {
      toast.error("Por favor completa los campos requeridos");
      return;
    }

    if (editingConfig) {
      updateConfig.mutate({ id: editingConfig.id, ...formData });
    } else {
      createConfig.mutate(formData);
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Radio</h1>
          <p className="text-muted-foreground mt-2">Configura el streaming de radio online</p>
        </div>
        <Button onClick={() => { setEditingConfig(null); resetForm(); setDialogOpen(true); }}>
          <Plus className="mr-2 h-4 w-4" />Agregar Configuración
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {radioConfigs?.map((config) => (
          <Card key={config.id} className={config.isActive ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Radio className="h-5 w-5 text-primary" />
                  <CardTitle>{config.title}</CardTitle>
                </div>
                {config.isActive && <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Activo</span>}
              </div>
              <CardDescription className="break-all">{config.streamUrl}</CardDescription>
            </CardHeader>
            <CardContent>
              {config.description && <p className="text-sm text-muted-foreground mb-4">{config.description}</p>}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(config)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => deleteConfig.mutate({ id: config.id })}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingConfig ? "Editar" : "Agregar"} Configuración de Radio</DialogTitle>
            <DialogDescription>Completa la información de la radio</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título *</Label>
              <Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="streamUrl">URL del Stream *</Label>
              <Input id="streamUrl" value={formData.streamUrl} onChange={(e) => setFormData({ ...formData, streamUrl: e.target.value })} placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="isActive" checked={formData.isActive} onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })} />
              <Label htmlFor="isActive">Activar esta configuración</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button onClick={handleSubmit} disabled={createConfig.isPending || updateConfig.isPending}>
              {(createConfig.isPending || updateConfig.isPending) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingConfig ? "Guardar" : "Crear"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
