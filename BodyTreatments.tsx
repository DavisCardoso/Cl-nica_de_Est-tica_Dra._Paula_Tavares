import { Sparkles, Target, Droplets, Waves, Volume2, Zap, Heart } from 'lucide-react'
import { Card, CardContent } from './ui/card'

export function BodyTreatments() {
  const treatments = [
    {
      icon: <Waves className="w-8 h-8 text-rose-600" />,
      name: "Lipocavitação",
      description: "Reduza medidas e combata a gordura localizada de forma eficaz e indolor com nossa tecnologia de ultrassom."
    },
    {
      icon: <Zap className="w-8 h-8 text-rose-600" />,
      name: "Radiofrequência Corporal",
      description: "Firmeza para a sua pele. Estimule o colágeno, trate a flacidez e melhore o contorno corporal."
    },
    {
      icon: <Droplets className="w-8 h-8 text-rose-600" />,
      name: "Manta Detox",
      description: "Um poderoso tratamento detox que auxilia na eliminação de toxinas, redução de inchaço e melhora da circulação."
    },
    {
      icon: <Target className="w-8 h-8 text-rose-600" />,
      name: "Vácuo Endermo",
      description: "Atue diretamente na celulite e na gordura localizada com esta técnica de sucção que promove a remodelagem corporal."
    },
    {
      icon: <Volume2 className="w-8 h-8 text-rose-600" />,
      name: "Sonoforese (Ultrassom Estético)",
      description: "Potencialize a permeação de ativos na pele para tratamentos mais eficazes contra gordura localizada e celulite."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-rose-600" />,
      name: "Corrente Russa",
      description: "Tonifique seus músculos, combata a flacidez e melhore o contorno corporal sem esforço."
    },
    {
      icon: <Heart className="w-8 h-8 text-rose-600" />,
      name: "Pump Up",
      description: "Conquiste o bumbum dos sonhos! Técnica que levanta e modela os glúteos de forma rápida e segura."
    }
  ]

  const enzymeAreas = [
    "Abdômen",
    "Flancos", 
    "Culote",
    "Interno de Coxas",
    "Braços"
  ]

  return (
    <section id="corporais" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tratamentos Corporais Avançados
          </h2>
          <p className="text-xl text-gray-600">
            Remodele seu corpo e elimine a gordura localizada
          </p>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {treatments.map((treatment, index) => (
            <Card key={index} className="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ease-in-out group">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-rose-50 rounded-full group-hover:bg-rose-100 transition-colors duration-300">
                    {treatment.icon}
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  {treatment.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {treatment.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enzyme Section */}
        <div className="bg-rose-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Lipo Enzimática: A solução para gordura teimosa
            </h3>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Com a aplicação de enzimas específicas, quebramos as células de gordura em áreas difíceis de eliminar. 
              Tratamento minimamente invasivo para resultados visíveis.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <h4 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              Áreas de Aplicação:
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {enzymeAreas.map((area, index) => (
                <div key={index} className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="w-8 h-8 bg-rose-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium text-gray-900">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}