import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Radio, Video, Tv, Heart, Users, MapPin, Clock } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative w-full h-screen bg-cover bg-center pt-20 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=1200&h=800&fit=crop')",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="container text-center text-white space-y-8 z-10">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold drop-shadow-lg">
              IGLESIA CRISTIANA
            </h1>
            <p className="text-xl md:text-2xl drop-shadow-md max-w-2xl mx-auto">
              Un lugar donde la fe se encuentra con la comunidad
            </p>
          </div>

          {/* Ubicaciones */}
          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base drop-shadow-md">
            <span className="flex items-center gap-1">📍 Chalco</span>
            <span>•</span>
            <span className="flex items-center gap-1">📍 Veracruz</span>
            <span>•</span>
            <span className="flex items-center gap-1">📍 Guadalajara</span>
            <span>•</span>
            <span className="flex items-center gap-1">📍 Querétaro</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center pt-8">
            <Button asChild size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white text-lg px-8">
              <Link href="/en-vivo">
                <Tv className="mr-2 h-5 w-5" />
                En Vivo Ahora
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/20 hover:bg-white/30 text-white border-white text-lg px-8">
              <Link href="/videos">
                <Video className="mr-2 h-5 w-5" />
                Explorar Contenido
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Nuestra Comunidad */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestra Comunidad</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Somos una <span className="font-semibold text-blue-600">iglesia cristiana</span> centrada en <span className="font-semibold">Jesucristo</span> y su palabra. Llevamos a nuestros miembros a compartir el amor de <span className="font-semibold">Jesucristo</span> por la humanidad.
            </p>
          </div>

          {/* Misión y Visión */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                <CardTitle className="text-2xl">Nuestra Misión</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700">
                  Predicar el evangelio de Jesucristo, hacer discípulos y servir a nuestra comunidad con amor, compasión y dedicación a la palabra de Dios.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-t-lg">
                <CardTitle className="text-2xl">Nuestra Visión</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700">
                  Ser una iglesia transformadora que impacte vidas, fortalezca familias y sea luz en la sociedad, reflejando el amor y la gracia de Cristo.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Imagen de comunidad */}
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop"
              alt="Comunidad de iglesia"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestros Servicios</h2>
            <p className="text-lg text-gray-600">Accede a recursos espirituales que fortalecerán tu fe</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Radio */}
            <Card className="hover:shadow-xl transition-all hover:scale-105 border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-t-lg">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
                  <Radio className="h-6 w-6" />
                </div>
                <CardTitle>Radio Online</CardTitle>
                <CardDescription className="text-purple-100">
                  Escucha 24/7
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-600 mb-4">
                  Música cristiana y enseñanzas las 24 horas del día.
                </p>
                <Button asChild className="w-full bg-purple-600 hover:bg-purple-700">
                  <Link href="/radio">Escuchar Ahora</Link>
                </Button>
              </CardContent>
            </Card>

            {/* En Vivo */}
            <Card className="hover:shadow-xl transition-all hover:scale-105 border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-t-lg">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
                  <Tv className="h-6 w-6" />
                </div>
                <CardTitle>Transmisión en Vivo</CardTitle>
                <CardDescription className="text-red-100">
                  Domingos 11:00 AM
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-600 mb-4">
                  Únete a nuestros servicios en tiempo real desde cualquier lugar.
                </p>
                <Button asChild className="w-full bg-red-600 hover:bg-red-700">
                  <Link href="/en-vivo">Ver en Vivo</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Videos */}
            <Card className="hover:shadow-xl transition-all hover:scale-105 border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-t-lg">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
                  <Video className="h-6 w-6" />
                </div>
                <CardTitle>Galería de Videos</CardTitle>
                <CardDescription className="text-blue-100">
                  Contenido bajo demanda
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-600 mb-4">
                  Sermones, alabanzas, testimonios y eventos especiales.
                </p>
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                  <Link href="/videos">Explorar Videos</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Información de Contacto */}
      <section className="py-20 bg-gray-50">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Información de Contacto</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-cyan-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Horarios de Servicio</h3>
                  <p className="text-gray-600">Domingos: 11:00 AM (Hora de México)</p>
                  <p className="text-gray-600">Miércoles: 7:00 PM (Reunión de Oración)</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-cyan-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Ubicaciones</h3>
                  <p className="text-gray-600">Múltiples sedes en:</p>
                  <p className="text-gray-600">Chalco, Veracruz, Guadalajara, Querétaro y más</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex flex-col items-start gap-4">
              <img src="/logo.png" alt="Iglesia Cristiana Logo" className="h-16 w-auto" />
              <p className="text-gray-400">
                Compartiendo el amor de Cristo con el mundo.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Enlaces Rápidos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-cyan-400 transition-colors">Inicio</Link></li>
                <li><Link href="/radio" className="hover:text-cyan-400 transition-colors">Radio</Link></li>
                <li><Link href="/en-vivo" className="hover:text-cyan-400 transition-colors">En Vivo</Link></li>
                <li><Link href="/videos" className="hover:text-cyan-400 transition-colors">Videos</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Síguenos</h3>
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Facebook
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  YouTube
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  TikTok
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Iglesia Cristiana. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
