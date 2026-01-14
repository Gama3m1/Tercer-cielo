import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Loader2, Tv, Eye } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function ManageLiveStreams() {
  const utils = trpc.useUtils();
  const { data: liveStreams, isLoading } = trpc.liveStreams.listAll.useQuery();
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStream, setEditingStream] = useState<any>(null);
  const [formData, setFormData] = useState({ 
    title: "", 
    streamUrl: "", 
    description: "", 
    thumbnailUrl: "",
    isActive: false,
    scheduledAt: ""
  });

  const createStream = trpc.liveStreams.create.useMutation({
    onSuccess: () => {
      utils.liveStreams.listAll.invalidate();
      utils.liveStreams.getActive.invalidate();
      toast.success("Transmisión creada correctamente");
      setDialogOpen(false);
      resetForm();
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  const updateStream = trpc.liveStreams.update.useMutation({
    onSuccess: () => {
      utils.liveStreams.listAll.invalidate();
      utils.liveStreams.getActive.invalidate();
      toast.success("Transmisión actualizada correctamente");
      setDialogOpen(false);
      setEditingStream(null);
      resetForm();
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  const deleteStream = trpc.liveStreams.delete.useMutation({
    onSuccess: () => {
      utils.liveStreams.listAll.invalidate();
      utils.liveStreams.getActive.invalidate();
      toast.success("Transmisión eliminada correctamente");
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  const resetForm = () => setFormData({ 
    title: "", 
    streamUrl: "", 
    description: "", 
    thumbnailUrl: "",
    isActive: false,
    scheduledAt: ""
  });

  const handleEdit = (stream: any) => {
    setEditingStream(stream);
    setFormData({ 
      title: stream.title, 
      streamUrl: stream.streamUrl, 
      description: stream.description || "", 
      thumbnailUrl: stream.thumbnailUrl || "",
      isActive: stream.isActive,
      scheduledAt: stream.scheduledAt ? format(new Date(stream.scheduledAt), "yyyy-MM-dd'T'HH:mm") : ""
    });
    setDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.streamUrl) {
      toast.error("Por favor completa los campos requeridos");
      return;
    }

    const data = {
      ...formData,
      scheduledAt: formData.scheduledAt ? new Date(formData.scheduledAt) : undefined,
    };

    if (editingStream) {
      updateStream.mutate({ id: editingStream.id, ...data });
    } else {
      createStream.mutate(data);
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Transmisiones en Vivo</h1>
          <p className="text-muted-foreground mt-2">Administra las transmisiones en vivo de la iglesia</p>
        </div>
        <Button onClick={() => { setEditingStream(null); resetForm(); setDialogOpen(true); }}>
          <Plus className="mr-2 h-4 w-4" />Agregar Transmisión
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {liveStreams?.map((stream) => (
          <Card key={stream.id} className={stream.isActive ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tv className="h-5 w-5 text-primary" />
                  <CardTitle>{stream.title}</CardTitle>
                </div>
                {stream.isActive && (
                  <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    En Vivo
                  </span>
                )}
              </div>
              <CardDescription className="break-all">{stream.streamUrl}</CardDescription>
            </CardHeader>
            <CardContent>
              {stream.description && <p className="text-sm text-muted-foreground mb-2">{stream.description}</p>}
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{stream.viewCount || 0} vistas</span>
                </div>
                {stream.scheduledAt && (
                  <span>Programado: {format(new Date(stream.scheduledAt), "PP p", { locale: es })}</span>
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(stream)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => deleteStream.mutate({ id: stream.id })}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingStream ? "Editar" : "Agregar"} Transmisión en Vivo</DialogTitle>
            <DialogDescription>Completa la información de la transmisión</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título *</Label>
              <Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="streamUrl">URL del Stream *</Label>
              <Input id="streamUrl" value={formData.streamUrl} onChange={(e) => setFormData({ ...formData, streamUrl: e.target.value })} placeholder="https://youtube.com/watch?v=..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="thumbnailUrl">URL de Miniatura</Label>
              <Input id="thumbnailUrl" value={formData.thumbnailUrl} onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })} placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="scheduledAt">Fecha y Hora Programada</Label>
              <Input 
                id="scheduledAt" 
                type="datetime-local" 
                value={formData.scheduledAt} 
                onChange={(e) => setFormData({ ...formData, scheduledAt: e.target.value })} 
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="isActive" checked={formData.isActive} onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })} />
              <Label htmlFor="isActive">Activar transmisión (en vivo)</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button onClick={handleSubmit} disabled={createStream.isPending || updateStream.isPending}>
              {(createStream.isPending || updateStream.isPending) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingStream ? "Guardar" : "Crear"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
