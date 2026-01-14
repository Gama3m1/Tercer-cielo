import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Eye, Calendar, ArrowLeft } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useRoute, Link } from "wouter";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function VideoDetail() {
  const [match, params] = useRoute("/videos/:id");
  const videoId = params?.id ? parseInt(params.id) : null;

  const { data: video, isLoading } = trpc.videos.getById.useQuery(
    { id: videoId! },
    { enabled: !!videoId }
  );
  const { data: category } = trpc.categories.list.useQuery();
  const incrementViews = trpc.videos.incrementViews.useMutation();

  useEffect(() => {
    if (video?.id) {
      incrementViews.mutate({ id: video.id });
    }
  }, [video?.id]);

  const getYouTubeEmbedUrl = (url: string) => {
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(youtubeRegex);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url;
  };

  if (!match || !videoId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Video no encontrado</h1>
          <Button asChild>
            <Link href="/videos">Volver a Videos</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Video no encontrado</h1>
          <Button asChild>
            <Link href="/videos">Volver a Videos</Link>
          </Button>
        </div>
      </div>
    );
  }

  const embedUrl = getYouTubeEmbedUrl(video.videoUrl);
  const videoCategory = category?.find(c => c.id === video.categoryId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10">
      <div className="container py-8 md:py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Back Button */}
          <Button asChild variant="ghost" size="sm">
            <Link href="/videos">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Videos
            </Link>
          </Button>

          {/* Video Player */}
          <Card className="overflow-hidden shadow-2xl">
            <CardContent className="p-0">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  src={embedUrl}
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={video.title}
                />
              </div>
            </CardContent>
          </Card>

          {/* Video Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{video.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                {videoCategory && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {videoCategory.name}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{video.viewCount || 0} visualizaciones</span>
                </div>
                {video.publishedAt && (
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{format(new Date(video.publishedAt), "PPP", { locale: es })}</span>
                  </div>
                )}
              </div>

              {video.description && (
                <Card>
                  <CardHeader>
                    <CardTitle>Descripción</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      {video.description}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 justify-center pt-8">
            <Button asChild size="lg" variant="outline">
              <Link href="/videos">Ver Más Videos</Link>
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
