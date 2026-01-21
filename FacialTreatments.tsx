import { Gem, Sparkles, Star, Zap, Leaf } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function FacialTreatments() {
  const treatments = [
    {
      icon: <Gem className="w-8 h-8 text-rose-600" />,
      name: "Peeling de Diamante",
      description: "Promova uma esfoliação profunda, renove as células da pele e melhore a textura, brilho e viço do seu rosto."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-rose-600" />,
      name: "Limpeza de Pele a Vácuo",
      description: "Uma limpeza de pele moderna e confortável que extrai cravos e impurezas sem dor, deixando sua pele purificada e revitalizada."
    },
    {
      icon: <Star className="w-8 h-8 text-rose-600" />,
      name: "Enzima Coreana (Peeling Enzimático)",
      description: "Experimente a inovação coreana com nosso peeling enzimático que remove células mortas, clareia manchas e promove uma pele luminosa."
    },
    {
      icon: <Zap className="w-8 h-8 text-rose-600" />,
      name: "Microagulhamento",
      description: "Estimule a produção de colágeno, trate cicatrizes de acne, linhas finas e melhore a firmeza geral da pele com esta técnica avançada."
    },
    {
      icon: <Leaf className="w-8 h-8 text-rose-600" />,
      name: "Aplicação de Colágeno para Flacidez Facial",
      description: "Rejuvenesça e combata a flacidez. Protocolo exclusivo para estimular e repor o colágeno, devolvendo o tônus e a sustentação da sua pele."
    }
  ]

  return (
    <section id="faciais" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cuidado Facial Personalizado
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Revele uma pele radiante e saudável
            </p>
            <p className="text-gray-700 leading-relaxed">
              Nossos tratamentos faciais são desenvolvidos com tecnologia avançada e produtos de alta qualidade, 
              proporcionando resultados visíveis e duradouros para todos os tipos de pele.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl animate-fade-in-up [animation-delay:200ms] hover:scale-105 transition-transform duration-300">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1643685276743-1b52832c58d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBza2luY2FyZSUyMHRyZWF0bWVudCUyMHNwYXxlbnwxfHx8fDE3NTY2NTI0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Tratamentos Faciais"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => (
            <Card key={index} className="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ease-in-out bg-white group">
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

        {/* Benefits Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Benefícios dos Nossos Tratamentos Faciais
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-rose-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Renovação Celular</h4>
              <p className="text-gray-600">Estimulamos a renovação natural da pele para um aspecto mais jovem</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gem className="w-8 h-8 text-rose-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Hidratação Profunda</h4>
              <p className="text-gray-600">Restauramos os níveis ideais de hidratação da sua pele</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-rose-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Firmeza e Elasticidade</h4>
              <p className="text-gray-600">Combatemos os sinais de envelhecimento e flacidez</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}