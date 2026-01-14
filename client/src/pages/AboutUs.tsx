import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Target, Users, Lightbulb } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative w-full h-96 bg-cover bg-center pt-20 flex items-center justify-center overflow-hidden mt-16"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=800&fit=crop')",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="container text-center text-white space-y-4 z-10">
          <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg">
            Quiénes Somos
          </h1>
          <p className="text-xl md:text-2xl drop-shadow-md max-w-2xl mx-auto">
            Conoce nuestra historia, misión y visión
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-20">
        {/* Nuestra Historia */}
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <div className="container max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestra Historia</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Somos una iglesia cristiana centrada en <span className="font-semibold text-blue-600">Jesucristo y su palabra</span>. Llevamos a nuestros miembros a compartir el amor de <span className="font-semibold">Jesucristo</span> por la humanidad. Contamos con múltiples sedes en diferentes ciudades, compartiendo el mensaje de esperanza y fe.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-600">Fundación y Crecimiento</h3>
                <p className="text-gray-700">
                  Nuestra iglesia fue fundada con el propósito de ser un lugar donde la fe se encuentra con la comunidad. A lo largo de los años, hemos crecido y expandido nuestro ministerio a múltiples ciudades, siempre manteniendo nuestro compromiso con la palabra de Dios y el servicio a la comunidad.
                </p>
                <p className="text-gray-700">
                  Hoy contamos con sedes en Chalco, Veracruz, Guadalajara, Querétaro, Pachuca, Cabo San Lucas, Tilcuautla y Mineral del Chico, alcanzando a miles de familias con el mensaje del evangelio.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop"
                  alt="Comunidad de iglesia"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Misión y Visión */}
        <section className="py-16 bg-white">
          <div className="container max-w-5xl">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Misión */}
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="h-8 w-8" />
                    <CardTitle className="text-2xl">Nuestra Misión</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-700 leading-relaxed">
                    Predicar el evangelio de Jesucristo, hacer discípulos y servir a nuestra comunidad con amor, compasión y dedicación a la palabra de Dios. Buscamos transformar vidas a través del mensaje de salvación y fortalecer la fe de nuestros miembros.
                  </p>
                </CardContent>
              </Card>

              {/* Visión */}
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-t-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Lightbulb className="h-8 w-8" />
                    <CardTitle className="text-2xl">Nuestra Visión</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-gray-700 leading-relaxed">
                    Ser una iglesia transformadora que impacte vidas, fortalezca familias y sea luz en la sociedad, reflejando el amor y la gracia de Cristo. Aspiramos a ser un referente de fe, esperanza y servicio en cada comunidad donde estamos presentes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="py-16 bg-gray-50">
          <div className="container max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Nuestros Valores</h2>
              <p className="text-lg text-gray-600">Principios que guían nuestro ministerio y comunidad</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Amor",
                  description: "Amamos a Dios y al prójimo como a nosotros mismos, demostrando compasión en cada acción."
                },
                {
                  icon: Users,
                  title: "Comunidad",
                  description: "Creemos en el poder de la comunidad y el trabajo conjunto para fortalecer la fe."
                },
                {
                  icon: Lightbulb,
                  title: "Integridad",
                  description: "Actuamos con honestidad y transparencia, viviendo según los principios de la palabra de Dios."
                }
              ].map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                    <CardHeader className="text-center">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <CardTitle className="text-xl">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 text-center">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ubicaciones */}
        <section className="py-16 bg-white">
          <div className="container max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Nuestras Sedes</h2>
              <p className="text-lg text-gray-600">Nos encontramos en múltiples ciudades para servirte</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Chalco",
                "Veracruz",
                "Guadalajara",
                "Querétaro",
                "Pachuca",
                "Cabo San Lucas",
                "Tilcuautla",
                "Mineral del Chico"
              ].map((ciudad, index) => (
                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <span className="text-white font-bold">📍</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800">{ciudad}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <div className="container max-w-3xl text-center space-y-6">
            <h2 className="text-4xl font-bold">¿Quieres Conocernos Mejor?</h2>
            <p className="text-lg opacity-90">
              Te invitamos a visitarnos en cualquiera de nuestras sedes o conectarte con nosotros en línea.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Link href="/en-vivo">Ver Transmisión en Vivo</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                <Link href="/radio">Escuchar Radio</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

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
