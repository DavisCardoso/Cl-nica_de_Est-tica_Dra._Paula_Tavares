import { ImageWithFallback } from './figma/ImageWithFallback'

export function HeroSection() {
  return (
    <section id="inicio" className="pt-20 relative">
      {/* Hero Background */}
      <div className="relative h-screen flex items-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1736580602029-78afd910cbf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcGElMjBhZXN0aGV0aWMlMjBjbGluaWMlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTY3NzAyMjh8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Clínica de Estética Avançada Dra. Paula Tavares"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up [animation-delay:200ms]">
              Clínica de Estética<br />
              <span className="text-rose-400 animate-shimmer bg-gradient-to-r from-rose-400 via-pink-300 to-rose-400 bg-[length:200%_100%] bg-clip-text text-transparent">Dra. Paula Tavares</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto animate-fade-in-up [animation-delay:400ms] opacity-90">
              Cuidando da sua beleza, renovando sua autoestima.
            </p>
            <a
              href="#bem-vindas"
              className="inline-block bg-rose-600 text-white px-8 py-4 rounded-lg hover:bg-rose-700 hover:scale-105 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl animate-fade-in-up [animation-delay:600ms] hover:shadow-rose-600/25"
            >
              Conheça Nossos Tratamentos
            </a>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div id="bem-vindas" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Bem-vindo(a) à sua nova jornada de beleza
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Na Clínica de Estética Dra. Paula Tavares, acreditamos que cada pessoa é única e merece um atendimento personalizado. 
              Nossa filosofia está baseada no compromisso com resultados excepcionais, utilizando tecnologia de ponta e priorizando 
              sempre o bem-estar de cada cliente. Realizamos uma avaliação individual cuidadosa para criar um plano de tratamento 
              exclusivo, desenvolvido especialmente para você. Aqui, sua beleza e autoestima são nossa prioridade máxima.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}