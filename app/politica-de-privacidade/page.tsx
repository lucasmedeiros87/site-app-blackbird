import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function PoliticaDePrivacidadePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10 hover:text-[#d4a24a] transition-colors mb-6 sm:mb-8"
            asChild
          >
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
          </Button>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8">
            Política de Privacidade
          </h1>

          <div className="prose prose-invert prose-sm sm:prose-base lg:prose-lg max-w-none space-y-6 text-gray-300">
            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">1. Introdução</h2>
              <p className="leading-relaxed">
                O EscudoPro é um aplicativo de segurança e privacidade desenvolvido para proteger seus dispositivos
                Android contra aplicativos maliciosos e invasivos. Esta Política de Privacidade descreve como coletamos,
                usamos e protegemos suas informações.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">
                2. Informações que Coletamos
              </h2>
              <p className="leading-relaxed mb-3">
                O EscudoPro foi projetado com privacidade em mente. Coletamos apenas as informações necessárias para
                fornecer nossos serviços:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Lista de aplicativos instalados no seu dispositivo</li>
                <li>Permissões solicitadas por cada aplicativo</li>
                <li>Dados de uso anônimos para melhorar nosso sistema de IA</li>
                <li>Informações técnicas do dispositivo (modelo, versão do Android)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">
                3. Como Usamos suas Informações
              </h2>
              <p className="leading-relaxed mb-3">Utilizamos as informações coletadas para:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Analisar e avaliar riscos de privacidade dos aplicativos instalados</li>
                <li>Fornecer recomendações personalizadas de segurança</li>
                <li>Melhorar nosso sistema de inteligência artificial</li>
                <li>Detectar e bloquear sites maliciosos</li>
                <li>Aprimorar a experiência do usuário</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">
                4. Processamento Local
              </h2>
              <p className="leading-relaxed">
                Todos os dados são processados localmente no seu dispositivo. Não enviamos informações pessoais ou
                sensíveis para servidores externos sem seu consentimento explícito. Sua privacidade é nossa prioridade.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">
                5. Compartilhamento de Dados
              </h2>
              <p className="leading-relaxed">
                Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing.
                Podemos compartilhar dados anônimos e agregados para fins de pesquisa e melhoria de segurança.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">
                6. Segurança dos Dados
              </h2>
              <p className="leading-relaxed">
                Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações contra
                acesso não autorizado, alteração, divulgação ou destruição.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">
                7. Seus Direitos
              </h2>
              <p className="leading-relaxed mb-3">Você tem o direito de:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Acessar suas informações pessoais</li>
                <li>Solicitar correção de dados incorretos</li>
                <li>Solicitar exclusão de suas informações</li>
                <li>Revogar consentimentos a qualquer momento</li>
                <li>Exportar seus dados em formato legível</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">
                8. Alterações nesta Política
              </h2>
              <p className="leading-relaxed">
                Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre mudanças
                significativas através do aplicativo ou por e-mail.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4">9. Contato</h2>
              <p className="leading-relaxed">
                Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados, entre em
                contato conosco através do e-mail: privacidade@escudopro.com
              </p>
            </section>

            <section className="pt-6 border-t border-gray-700">
              <p className="text-sm text-gray-400">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
