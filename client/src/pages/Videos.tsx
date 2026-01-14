import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Video, Loader2, Eye, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function Videos() {
  const [, setLocation] = useLocation();
  const { data: videos, isLoading: videosLoading } = trpc.videos.listPublished.useQuery();
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const [selectedCategory, setSelectedCategory] = useState<number | "all">("all");

  const filteredVideos = useMemo(() => {
    if (!videos) return [];
    if (selectedCategory === "all") return videos;
    return videos.filter(video => video.categoryId === selectedCategory);
  }, [videos, selectedCategory]);

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return "N/A";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const getYouTubeThumbnail = (url: string) => {
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(youtubeRegex);
    if (match && match[1]) {
      return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`;
    }
    return null;
  };

  if (videosLoading || categoriesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10">
      <div className="container py-12 md:py-20">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Video className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">Galería de Videos</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explora sermones, alabanzas, testimonios y eventos especiales de nuestra comunidad.
            </p>
          </div>

          {/* Category Tabs */}
          <Tabs value={selectedCategory.toString()} onValueChange={(value) => setSelectedCategory(value === "all" ? "all" : parseInt(value))}>
            <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2">
              <TabsTrigger value="all">Todos</TabsTrigger>
              {categories?.map(category => (
                <TabsTrigger key={category.id} value={category.id.toString()}>
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={selectedCategory.toString()} className="mt-8">
              {filteredVideos.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <Video className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-xl text-muted-foreground">
                      No hay videos disponibles en esta categoría.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVideos.map(video => {
                    const thumbnail = video.thumbnailUrl || getYouTubeThumbnail(video.videoUrl);
                    const category = categories?.find(c => c.id === video.categoryId);

                    return (
                      <Card key={video.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                        <div className="relative aspect-video overflow-hidden bg-muted">
                          {thumbnail ? (
                            <img
                              src={thumbnail}
                              alt={video.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Video className="h-12 w-12 text-muted-foreground" />
                            </div>
                          )}
                          {video.duration && (
                            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                              {formatDuration(video.duration)}
                            </div>
                          )}
                        </div>
                        <CardHeader>
                          <CardTitle className="line-clamp-2">{video.title}</CardTitle>
                          {video.description && (
                            <CardDescription className="line-clamp-2">
                              {video.description}
                            </CardDescription>
                          )}
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {category && (
                            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                              {category.name}
                            </div>
                          )}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              <span>{video.viewCount || 0}</span>
                            </div>
                            {video.publishedAt && (
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>{format(new Date(video.publishedAt), "PP", { locale: es })}</span>
                              </div>
                            )}
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button
                            className="w-full"
                            onClick={() => setLocation(`/videos/${video.id}`)}
                          >
                            Ver Video
                          </Button>
                        </CardFooter>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Back Button */}
          <div className="text-center pt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/">Volver al Inicio</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
