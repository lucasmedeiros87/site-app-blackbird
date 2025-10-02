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
            <div>
              <p className="text-muted-foreground mb-4">Última atualização 05/09/2025</p>
              <p className="mb-2">
                <strong>Responsável pelo Tratamento:</strong> 61.835.888/0001-77
              </p>
              <p>
                <strong>E-mail para contato:</strong> dpo@escudopro.com.br
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">1. INTRODUÇÃO</h3>
              <p className="leading-relaxed">
                Esta Política de Privacidade tem como objetivo informar de forma clara e transparente como o aplicativo
                Escudo Pro ("Aplicativo"), mantido pela YOU.COM TELECOM Ltda., a coleta, utilização, armazenamento,
                compartilhamento e proteção dos dados pessoais dos usuários, em conformidade com a Lei Geral de Proteção
                de Dados Pessoais (LGPD - Lei 13.709/2018).
              </p>
              <p className="leading-relaxed mt-2">
                Ao utilizar o aplicativo, você declara estar ciente e concordar com o tratamento dos seus dados pessoais
                conforme descrito nesta Política.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">2. QUAIS DADOS COLETAMOS E POR QUÊ</h3>
              <p className="leading-relaxed mb-3">
                Coletamos determinadas informações de forma automática, estritamente necessárias para o funcionamento
                adequado e seguro do app:
              </p>

              <div className="space-y-4">
                <div>
                  <p className="font-semibold">a) Dados de dispositivos e aplicativos instalados:</p>
                  <p className="leading-relaxed">
                    A fim de calcular o score de privacidade do usuário e identificar os apps suspeitos, coletamos o
                    nome do aplicativo instalado, nome do pacote, a indicação se é um app de sistema e as permissões
                    declaradas pelo app, de modo que nenhuma dessas informações é transmitida a servidores externo e
                    todo o processamento ocorre localmente no seu dispositivo.
                  </p>
                </div>

                <div>
                  <p className="font-semibold">b) Dados de mensagens SMS:</p>
                  <p className="leading-relaxed">
                    A fim de detectar tentativas de golpe (phishing), coletamos os dados de remetente da mensagem SMS, a
                    prévia do conteúdo do SMS e os links detectados no SMS, de modo que esses dados são armazenados
                    diretamente no dispositivo com a classificação do risco da mensagem. É importante ressaltar que
                    somente as mensagens recebidas após a ativação do recurso são analisadas. Não há leitura de
                    mensagens anteriores. Os dados são salvos localmente com a classificação de risco atribuída pelo
                    app.
                  </p>
                </div>

                <div>
                  <p className="font-semibold">c) Notificações (Android 13+):</p>
                  <p className="leading-relaxed">
                    A fim de permitir alertas e notificações de segurança diretamente ao usuário, coletamos a Permissão
                    POST_NOTIFICATIONS.
                  </p>
                </div>

                <div>
                  <p className="font-semibold">d) Conectividade:</p>
                  <p className="leading-relaxed">
                    A fim de garantir o funcionamento correto do app, como atualização de classificações e envio de
                    alertas locais, coletamos o estado da rede do dispositivo do usuário (online/offline).
                  </p>
                </div>

                <div>
                  <p className="font-semibold">e) Bloqueio de Chamadas (Call Screening):</p>
                  <p className="leading-relaxed">
                    A fim de garantir o bloqueio de chamadas indesejadas, coletamos os dados de número do chamador
                    (quando disponível), status da chamada (restrita, privada, desconhecida), horário e direção da
                    chamada (recebida, efetuada), e processamos o resultado da análise, como "permitida", "silenciada"
                    ou "bloqueada", de modo que todo o processamento ocorre localmente no dispositivo. Não acessamos
                    áudio das chamadas, histórico de ligações nem os contatos do usuário. Por padrão, os dados não são
                    enviados a nenhum servidor. Um histórico local pode ser mantido apenas para exibição no app. O
                    usuário pode apagar esse histórico a qualquer momento. Listas de números permitidos ou bloqueados
                    também são armazenadas exclusivamente no dispositivo.
                  </p>
                </div>
              </div>

              <p className="leading-relaxed mt-4">
                Assim, os dados são tratados para as seguintes finalidades principais: Identificar riscos de segurança
                relacionados a aplicativos e mensagens SMS; Informar o usuário de possíveis vulnerabilidades; Oferecer
                recomendações e alertas de segurança com base na análise local; Permitir a operação básica e segura do
                app.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">3. BASE LEGAL DO TRATAMENTO DE DADOS</h3>
              <p className="leading-relaxed">
                As atividades de tratamento realizadas pela Escudo Pro se baseiam nas seguintes hipóteses legais da
                LGPD:
              </p>
              <p className="leading-relaxed mt-2">
                Consentimento do usuário, para o acesso a permissões sensíveis (ex: SMS, notificações), e o Legítimo
                interesse, quando necessário à prevenção à fraude, proteção do usuário e melhoria da experiência de
                segurança.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">4. ARMAZENAMENTO E RETENÇÃO</h3>
              <p className="leading-relaxed">
                Todos os dados são armazenados localmente no dispositivo do usuário, utilizando banco de dados
                criptografado e seguro (ex: Room Database). Não há envio automático de informações aos servidores da
                empresa.
              </p>
              <p className="leading-relaxed mt-2">
                Você pode a qualquer momento: Apagar os dados dentro da interface do app; Desinstalar o aplicativo
                (remoção total dos dados); Revogar as permissões nas configurações do Android.
              </p>
              <p className="leading-relaxed mt-2">
                A opção de "envio de relatório" ao suporte permanece desativada por padrão. Caso ativada voluntariamente
                pelo usuário, os dados enviados serão tratados apenas para fins de suporte técnico e correção de
                problemas.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">5. COMPARTILHAMENTO DE DADOS</h3>
              <p className="leading-relaxed">
                A Escudo Pro não compartilha, vende, aluga ou divulga os dados pessoais dos usuários a terceiros, salvo
                quando: Houver obrigação legal ou regulatória; For necessário para resguardar direitos da Escudo Pro
                Ltda. em disputas judiciais ou administrativas; O usuário optar expressamente pelo compartilhamento,
                como no envio manual de relatórios.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">6. SEGURANÇA DOS DADOS</h3>
              <p className="leading-relaxed">
                Empregamos medidas técnicas e administrativas adequadas para proteger os dados contra acesso não
                autorizado, destruição, perda, alteração ou qualquer forma de tratamento inadequado ou ilícito.
              </p>
              <p className="leading-relaxed mt-2">
                Isso inclui, mas não se limita à: Processamento local dos dados; Armazenamento seguro; Permissões
                granulares (solicitadas apenas quando necessárias); Transparência no tratamento.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">7. CONTROLE PELO USUÁRIO</h3>
              <p className="leading-relaxed">
                Todas as permissões são opcionais e solicitadas de forma transparente. O usuário tem total controle
                sobre quais funcionalidades deseja ativar e pode revogar permissões a qualquer momento através das
                configurações do Android.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">8. DIREITOS DO TITULAR</h3>
              <p className="leading-relaxed">
                Conforme a LGPD, você tem direito a: Confirmação da existência de tratamento; Acesso aos dados; Correção
                de dados incompletos, inexatos ou desatualizados; Anonimização, bloqueio ou eliminação de dados
                desnecessários; Portabilidade dos dados; Eliminação dos dados tratados com consentimento; Informação
                sobre compartilhamento; Revogação do consentimento.
              </p>
              <p className="leading-relaxed mt-2">
                Para exercer seus direitos, entre em contato através do e-mail: dpo@escudopro.com.br
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">9. ALTERAÇÕES NESTA POLÍTICA</h3>
              <p className="leading-relaxed">
                Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos que você a revise
                regularmente. A data da última atualização está indicada no início deste documento.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">10. CONTATO</h3>
              <p className="leading-relaxed">
                Em caso de dúvidas sobre esta Política de Privacidade ou sobre o tratamento de seus dados pessoais,
                entre em contato conosco:
              </p>
              <p className="mt-2">
                <strong>E-mail:</strong> dpo@escudopro.com.br
                <br />
                <strong>Endereço:</strong> AVENIDA ENG LUIZ CARLOS BERRINI, 1748 - CIDADE MONCOES - 04571-000 - SAO
                PAULO - SP BRAZIL
              </p>
            </div>
          </div>
        
        </div>
      </div>
    </div>
  )
}
