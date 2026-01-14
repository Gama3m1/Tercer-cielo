import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, Volume2, VolumeX, Radio as RadioIcon, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";

export default function Radio() {
  const { data: radioConfig, isLoading } = trpc.radio.getActive.useQuery();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current || !radioConfig) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setIsBuffering(true);
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setIsBuffering(false);
      }).catch(error => {
        console.error("Error playing audio:", error);
        setIsBuffering(false);
      });
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] || 0);
    if (isMuted && value[0] && value[0] > 0) {
      setIsMuted(false);
      if (audioRef.current) audioRef.current.muted = false;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!radioConfig) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-background">
        <div className="container max-w-2xl text-center space-y-6">
          <RadioIcon className="h-24 w-24 mx-auto text-muted-foreground" />
          <h1 className="text-4xl font-bold">Radio No Disponible</h1>
          <p className="text-xl text-muted-foreground">
            La transmisión de radio no está activa en este momento. Por favor, vuelve más tarde.
          </p>
          <Button asChild size="lg">
            <Link href="/">Volver al Inicio</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10">
      <div className="container py-12 md:py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
              <RadioIcon className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">Radio Online</h1>
            <p className="text-xl text-muted-foreground">
              Escucha nuestra programación cristiana en vivo
            </p>
          </div>

          {/* Player Card */}
          <Card className="shadow-2xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-3xl">{radioConfig.title}</CardTitle>
              {radioConfig.description && (
                <CardDescription className="text-base mt-2">
                  {radioConfig.description}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-8 pb-8">
              {/* Visualizer Effect */}
              <div className="flex items-center justify-center gap-1 h-32">
                {[...Array(40)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1 bg-primary rounded-full transition-all duration-300 ${
                      isPlaying && !isBuffering
                        ? "animate-pulse"
                        : "h-2"
                    }`}
                    style={{
                      height: isPlaying && !isBuffering ? `${Math.random() * 100 + 20}%` : "8px",
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                ))}
              </div>

              {/* Play/Pause Button */}
              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={togglePlay}
                  disabled={isBuffering}
                  className="w-24 h-24 rounded-full text-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  {isBuffering ? (
                    <Loader2 className="h-10 w-10 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="h-10 w-10" />
                  ) : (
                    <Play className="h-10 w-10 ml-1" />
                  )}
                </Button>
              </div>

              {/* Volume Control */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleMute}
                    className="shrink-0"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-5 w-5" />
                    ) : (
                      <Volume2 className="h-5 w-5" />
                    )}
                  </Button>
                  <Slider
                    value={[isMuted ? 0 : volume]}
                    onValueChange={handleVolumeChange}
                    max={100}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm text-muted-foreground w-12 text-right">
                    {isMuted ? 0 : volume}%
                  </span>
                </div>
              </div>

              {/* Status */}
              <div className="text-center">
                {isPlaying && !isBuffering && (
                  <div className="inline-flex items-center gap-2 text-sm text-primary">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    En vivo
                  </div>
                )}
                {isBuffering && (
                  <div className="text-sm text-muted-foreground">
                    Conectando...
                  </div>
                )}
                {!isPlaying && !isBuffering && (
                  <div className="text-sm text-muted-foreground">
                    Presiona play para comenzar
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Audio Element */}
          <audio
            ref={audioRef}
            src={radioConfig.streamUrl}
            preload="none"
          />

          {/* Back Button */}
          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/">Volver al Inicio</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
