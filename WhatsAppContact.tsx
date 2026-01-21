import { MessageCircle, Phone, Star, Clock, MapPin } from 'lucide-react'
import { Button } from './ui/button'

export function WhatsAppContact() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "5591984395665" // Número do WhatsApp fornecido
    const message = "Olá! Gostaria de agendar uma avaliação gratuita na Clínica de Estética Dra. Paula Tavares."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const features = [
    {
      icon: <Star className="w-6 h-6 text-yellow-500" />,
      title: "Avaliação Gratuita",
      description: "Consulta inicial sem custo para conhecer suas necessidades"
    },
    {
      icon: <Clock className="w-6 h-6 text-rose-600" />,
      title: "Agendamento Rápido",
      description: "Resposta em até 2 horas em horário comercial"
    },
    {
      icon: <MapPin className="w-6 h-6 text-rose-600" />,
      title: "Localização Privilegiada",
      description: "Fácil acesso e estacionamento disponível"
    }
  ]

  return (
    <section id="contato" className="py-20 bg-gradient-to-r from-rose-600 to-pink-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fale com a Especialista!
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Tem alguma dúvida ou deseja agendar sua avaliação gratuita? 
            Clique no botão abaixo e fale diretamente com a Dra. Paula pelo WhatsApp. 
            Estou pronta para te ajudar a encontrar o melhor tratamento para você!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center text-white">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm opacity-90">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={handleWhatsAppClick}
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <MessageCircle className="w-6 h-6 mr-3" />
            AGENDAR AVALIAÇÃO PELO WHATSAPP
          </Button>
          <p className="text-white/80 mt-4 text-sm">
            Clique e inicie uma conversa agora mesmo!
          </p>
        </div>

        {/* Testimonial Section */}
        <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center text-white">
          <div className="flex justify-center mb-4">
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <blockquote className="text-lg italic mb-4">
            "Paula é uma profissional excepcional! Os resultados superaram minhas expectativas. 
            Recomendo de olhos fechados para quem busca qualidade e excelência."
          </blockquote>
          <p className="font-semibold">Rebeca </p>
          <p className="text-sm opacity-80">Cliente satisfeita há 2 anos</p>
        </div>

        {/* Contact Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-center text-white">
          <div>
            <Phone className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Telefone</h3>
            <p className="opacity-90">(91) 98439-5665</p>
          </div>
          <div>
            <MessageCircle className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold mb-1">WhatsApp</h3>
            <p className="opacity-90">Atendimento personalizado</p>
          </div>
        </div>
      </div>
    </section>
  )
}