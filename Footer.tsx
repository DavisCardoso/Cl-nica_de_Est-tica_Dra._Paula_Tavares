import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scheduleItems = [
    { day: "Segunda à Sexta", hours: "09:00 - 18:00" },
    { day: "Sábados", hours: "09:00 - 14:00" },
    { day: "Domingos", hours: "Fechado" },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-rose-400 mb-4">
              Clínica de Estética Avançada Dra. Paula Tavares
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Especializada em tratamentos estéticos corporais e
              faciais, oferecemos tecnologia de ponta e
              atendimento personalizado para realçar sua beleza
              natural e elevar sua autoestima.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/dra.paulatavaresbio/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700/50 p-3 rounded-full hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 hover:scale-110 transition-all duration-300 backdrop-blur-sm"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gray-700/50 p-3 rounded-full hover:bg-blue-600 hover:scale-110 transition-all duration-300 backdrop-blur-sm"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-rose-400 mb-4">
              Contato
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">
                    Belém - Pará
                    <br />
                    CEP: 66087-680
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  (91) 98439-5665
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  paulatavaresbiomed@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div>
            <h4 className="font-semibold text-rose-400 mb-4">
              <Clock className="w-5 h-5 inline-block mr-2" />
              Horário de Funcionamento
            </h4>
            <div className="space-y-2">
              {scheduleItems.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between text-sm"
                >
                  <span className="text-gray-300">
                    {item.day}:
                  </span>
                  <span className="text-gray-300 font-medium">
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-rose-600/10 rounded-lg border border-rose-600/20">
              <p className="text-sm text-rose-300">
                <strong>Atendimento por agendamento</strong>
                <br />
                Entre em contato para marcar sua consulta
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <a
              href="#inicio"
              className="text-gray-300 hover:text-rose-400 transition-colors text-sm"
            >
              Início
            </a>
            <a
              href="#corporais"
              className="text-gray-300 hover:text-rose-400 transition-colors text-sm"
            >
              Tratamentos Corporais
            </a>
            <a
              href="#faciais"
              className="text-gray-300 hover:text-rose-400 transition-colors text-sm"
            >
              Tratamentos Faciais
            </a>
            <a
              href="#bem-estar"
              className="text-gray-300 hover:text-rose-400 transition-colors text-sm"
            >
              Bem-Estar
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Clínica de Estética Avançada Dra.
            Paula Tavares. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Desenvolvido com cuidado para realçar sua beleza
            natural.
          </p>
        </div>
      </div>
    </footer>
  );
}