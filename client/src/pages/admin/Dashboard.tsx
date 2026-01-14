import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, Radio, Tv, FolderOpen } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const { data: videos } = trpc.videos.listAll.useQuery();
  const { data: categories } = trpc.categories.list.useQuery();
  const { data: radioConfigs } = trpc.radio.listAll.useQuery();
  const { data: liveStreams } = trpc.liveStreams.listAll.useQuery();

  const stats = [
    {
      title: "Videos Totales",
      value: videos?.length || 0,
      icon: Video,
      href: "/admin/videos",
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Categorías",
      value: categories?.length || 0,
      icon: FolderOpen,
      href: "/admin/categories",
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
    },
    {
      title: "Configuraciones de Radio",
      value: radioConfigs?.length || 0,
      icon: Radio,
      href: "/admin/radio",
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
    {
      title: "Transmisiones",
      value: liveStreams?.length || 0,
      icon: Tv,
      href: "/admin/live-streams",
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-900/20",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <p className="text-muted-foreground mt-2">
          Gestiona el contenido multimedia de la iglesia
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <Button asChild variant="link" className="px-0 mt-2">
                  <Link href={stat.href}>Ver detalles →</Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Videos Recientes</CardTitle>
            <CardDescription>Últimos videos agregados a la plataforma</CardDescription>
          </CardHeader>
          <CardContent>
            {videos && videos.length > 0 ? (
              <div className="space-y-4">
                {videos.slice(0, 5).map((video) => (
                  <div key={video.id} className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{video.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {video.viewCount || 0} visualizaciones
                      </p>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/admin/videos/${video.id}`}>Editar</Link>
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                No hay videos disponibles
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>Gestiona el contenido de la plataforma</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href="/admin/videos/new">
                <Video className="mr-2 h-4 w-4" />
                Agregar Nuevo Video
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href="/admin/categories">
                <FolderOpen className="mr-2 h-4 w-4" />
                Gestionar Categorías
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href="/admin/radio">
                <Radio className="mr-2 h-4 w-4" />
                Configurar Radio
              </Link>
            </Button>
            <Button asChild className="w-full justify-start" variant="outline">
              <Link href="/admin/live-streams">
                <Tv className="mr-2 h-4 w-4" />
                Gestionar Transmisiones
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
