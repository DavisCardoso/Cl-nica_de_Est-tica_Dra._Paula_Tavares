import { Waves, Heart, Leaf } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function WellnessSection() {
  const treatments = [
    {
      icon: <Waves className="w-12 h-12 text-rose-600" />,
      name: "Drenagem Linfática",
      description: "Reduza o inchaço, elimine toxinas e melhore a circulação. Essencial para o pós-operatório e para a sensação de leveza no corpo.",
      benefits: ["Redução do inchaço", "Eliminação de toxinas", "Melhora da circulação", "Ideal pós-operatório"]
    },
    {
      icon: <Heart className="w-12 h-12 text-rose-600" />,
      name: "Massagem Relaxante",
      description: "Desconecte-se da rotina. Uma massagem com movimentos suaves para aliviar a tensão muscular, reduzir o estresse e promover um profundo estado de relaxamento.",
      benefits: ["Alívio do estresse", "Relaxamento muscular", "Bem-estar mental", "Qualidade do sono"]
    }
  ]

  return (
    <section id="bem-estar" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Momento de Relaxar e Cuidar de Você
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nossos tratamentos de bem-estar são pensados para aliviar o estresse do dia a dia 
            e cuidar da sua saúde de dentro para fora.
          </p>
        </div>

        {/* Main Image */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1648638810954-281a6439675b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2R5JTIwd2VsbG5lc3MlMjBtYXNzYWdlJTIwdGhlcmFweXxlbnwxfHx8fDE3NTY3Njk0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Bem-estar e Relaxamento"
              className="w-full h-80 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Leaf className="w-16 h-16 mx-auto mb-4" />
                <p className="text-xl font-semibold">Seu momento de paz e renovação</p>
              </div>
            </div>
          </div>
        </div>

        {/* Treatments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {treatments.map((treatment, index) => (
            <Card key={index} className="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ease-in-out group">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0 p-2 bg-rose-50 rounded-full group-hover:bg-rose-100 transition-colors duration-300">
                    {treatment.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {treatment.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {treatment.description}
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Benefícios:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {treatment.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-2 hover:translate-x-1 transition-transform duration-200">
                        <div className="w-2 h-2 bg-rose-600 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-600">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-rose-50 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Reserve Seu Momento de Relaxamento
          </h3>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Permita-se uma pausa na correria do dia a dia. Nossos tratamentos de bem-estar 
            são o investimento perfeito na sua saúde física e mental.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <Heart className="w-5 h-5 text-rose-600" />
              <span>Ambiente acolhedor</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Waves className="w-5 h-5 text-rose-600" />
              <span>Técnicas especializadas</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Leaf className="w-5 h-5 text-rose-600" />
              <span>Produtos naturais</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}