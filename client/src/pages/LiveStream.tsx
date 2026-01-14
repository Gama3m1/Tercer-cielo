import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tv, Loader2, Calendar, Eye } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function LiveStream() {
  const { data: liveStream, isLoading } = trpc.liveStreams.getActive.useQuery();
  const incrementViews = trpc.liveStreams.incrementViews.useMutation();

  useEffect(() => {
    if (liveStream?.id) {
      incrementViews.mutate({ id: liveStream.id });
    }
  }, [liveStream?.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!liveStream) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-background">
        <div className="container max-w-2xl text-center space-y-6">
          <Tv className="h-24 w-24 mx-auto text-muted-foreground" />
          <h1 className="text-4xl font-bold">Sin Transmisión Activa</h1>
          <p className="text-xl text-muted-foreground">
            No hay transmisiones en vivo en este momento. Por favor, vuelve más tarde o explora nuestro contenido grabado.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/videos">Ver Videos</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Volver al Inicio</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Extract video ID from YouTube URL if applicable
  const getYouTubeEmbedUrl = (url: string) => {
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(youtubeRegex);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
    }
    return url;
  };

  const embedUrl = getYouTubeEmbedUrl(liveStream.streamUrl);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10">
      <div className="container py-8 md:py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-600 dark:text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-semibold">EN VIVO</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">{liveStream.title}</h1>
            {liveStream.description && (
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                {liveStream.description}
              </p>
            )}
          </div>

          {/* Video Player */}
          <Card className="overflow-hidden shadow-2xl">
            <CardContent className="p-0">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  src={embedUrl}
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={liveStream.title}
                />
              </div>
            </CardContent>
          </Card>

          {/* Stream Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Información del Evento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {liveStream.scheduledAt && (
                  <div>
                    <p className="text-sm text-muted-foreground">Programado para</p>
                    <p className="font-medium">
                      {format(new Date(liveStream.scheduledAt), "PPP 'a las' p", { locale: es })}
                    </p>
                  </div>
                )}
                {liveStream.startedAt && (
                  <div>
                    <p className="text-sm text-muted-foreground">Inicio de transmisión</p>
                    <p className="font-medium">
                      {format(new Date(liveStream.startedAt), "PPP 'a las' p", { locale: es })}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-primary" />
                  Estadísticas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Visualizaciones</p>
                  <p className="text-2xl font-bold">{liveStream.viewCount || 0}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estado</p>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="font-medium text-green-600 dark:text-green-400">
                      Transmitiendo en vivo
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/videos">Explorar Videos Grabados</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/">Volver al Inicio</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
