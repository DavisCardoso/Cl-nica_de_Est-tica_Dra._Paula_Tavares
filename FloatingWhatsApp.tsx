import { MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'

export function FloatingWhatsApp() {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleWhatsAppClick = () => {
    const phoneNumber = "5591984395665" // Número do WhatsApp fornecido
    const message = "Olá! Gostaria de agendar uma avaliação na Clínica de Estética Dra. Paula Tavares"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {isExpanded && (
          <div className="mb-4 bg-white rounded-lg shadow-xl p-4 max-w-xs border border-gray-200 animate-in slide-in-from-bottom-2">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900">Dra. Paula Tavares</h4>
                  <p className="text-xs text-green-600">Online agora</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="w-6 h-6 p-0 hover:bg-gray-100"
                onClick={() => setIsExpanded(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Olá! Como posso ajudar você hoje? Agende sua avaliação!
            </p>
            <Button
              onClick={handleWhatsAppClick}
              className="w-full bg-green-500 hover:bg-green-600 text-white text-sm"
              size="sm"
            >
              Iniciar Conversa
            </Button>
          </div>
        )}

        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 animate-float hover:scale-110"
          size="icon"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </>
  )
}