export const PrivacyPoliCard = () => {
    return (
        <div className="min-h-screen bg-black py-8 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-xl border border-ice/20 shadow-2xl overflow-hidden">
                {/* Header com tema preto/ice */}
                <div className="bg-black border-b border-ice/10 px-8 py-6">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-white">
                                🔒 POLÍTICA DE PRIVACIDADE
                            </h1>
                            <p className="text-ice/60 text-sm mt-1">
                                HORCVS CLIPES — Protegendo seus dados e respeitando sua privacidade
                            </p>
                        </div>
                        <div className="bg-white/5 border border-ice/10 px-4 py-2 rounded-lg">
                            <span className="text-ice/80 text-sm font-medium">
                                Última atualização: 31/08/2026
                            </span>
                        </div>
                    </div>
                </div>

                {/* Conteúdo com scroll */}
                <div className="p-8 max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-ice/30 scrollbar-track-ice/5 hover:scrollbar-thumb-ice/50">
                    <div className="space-y-6 text-black leading-relaxed">
                        {/* Introdução */}
                        <div className="bg-ice/5 border-l-4 border-ice/40 p-4 rounded-r-lg">
                            <p className="text-sm text-black/80">
                                A presente Política de Privacidade explica como o <strong>HORCVS CLIPES</strong> coleta, utiliza, 
                                armazena e protege dados pessoais de seus Usuários.
                            </p>
                            <p className="text-sm text-black/70 mt-2">
                                Nosso objetivo é proporcionar transparência sobre o tratamento de informações pessoais e 
                                apresentar os direitos dos titulares previstos na legislação aplicável, especialmente na 
                                <strong> Lei Geral de Proteção de Dados Pessoais — LGPD (Lei nº 13.709/2018)</strong>.
                            </p>
                            <p className="text-sm text-black/60 mt-2 italic">
                                Ao utilizar o HORCVS CLIPES, o Usuário declara estar ciente desta Política.
                            </p>
                        </div>

                        {/* Seções */}
                        <div className="space-y-4">
                            {/* 1. QUAIS DADOS PODEMOS COLETAR */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">📊</span> 1. QUAIS DADOS PODEMOS COLETAR
                                </h2>
                                <p className="text-sm text-black/60 mt-2">
                                    Dependendo da forma de utilização da plataforma, poderemos coletar:
                                </p>
                                
                                <div className="mt-3 space-y-3">
                                    <div className="bg-white rounded-md p-3 border border-ice/10">
                                        <h3 className="font-semibold text-sm text-black/80">📝 Dados de cadastro</h3>
                                        <ul className="list-disc list-inside text-sm mt-1 text-black/60">
                                            <li>nome ou nome de usuário;</li>
                                            <li>endereço de e-mail;</li>
                                            <li>senha armazenada de forma protegida;</li>
                                            <li>informações necessárias para autenticação.</li>
                                        </ul>
                                    </div>
                                    
                                    <div className="bg-white rounded-md p-3 border border-ice/10">
                                        <h3 className="font-semibold text-sm text-black/80">📈 Dados de utilização</h3>
                                        <p className="text-sm text-black/60 mt-1">
                                            Podemos registrar informações relacionadas à utilização da plataforma, como:
                                        </p>
                                        <ul className="list-disc list-inside text-sm mt-1 text-black/60">
                                            <li>vídeos processados;</li>
                                            <li>histórico de processamentos;</li>
                                            <li>quantidade de créditos utilizados;</li>
                                            <li>funcionalidades utilizadas;</li>
                                            <li>informações técnicas de acesso;</li>
                                            <li>endereço IP;</li>
                                            <li>navegador;</li>
                                            <li>sistema operacional;</li>
                                            <li>registros de segurança;</li>
                                            <li>data e horário de acessos.</li>
                                        </ul>
                                    </div>
                                    
                                    <div className="bg-white rounded-md p-3 border border-ice/10">
                                        <h3 className="font-semibold text-sm text-black/80">💳 Dados relacionados a pagamentos</h3>
                                        <ul className="list-disc list-inside text-sm mt-1 text-black/60">
                                            <li>Quando houver contratação de serviços pagos, poderão ser tratados dados necessários para identificação e processamento da transação.</li>
                                            <li>Os dados completos de cartão de crédito ou débito poderão ser processados diretamente por provedores ou intermediadores de pagamento.</li>
                                            <li>Sempre que possível, o HORCVS CLIPES não armazenará dados completos de cartões de pagamento.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* 2. COMO UTILIZAMOS OS DADOS */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">🎯</span> 2. COMO UTILIZAMOS OS DADOS
                                </h2>
                                <p className="text-sm text-black/60 mt-2">
                                    Os dados poderão ser utilizados para:
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                                    {[
                                        "criar e administrar contas",
                                        "autenticar Usuários",
                                        "processar vídeos",
                                        "fornecer funcionalidades",
                                        "controlar créditos",
                                        "processar pagamentos",
                                        "disponibilizar histórico",
                                        "prestar suporte",
                                        "detectar fraudes",
                                        "proteger a plataforma",
                                        "melhorar os serviços",
                                        "solucionar problemas",
                                        "cumprir obrigações legais",
                                        "enviar comunicações do serviço",
                                        "enviar comunicações promocionais"
                                    ].map((item, index) => (
                                        <div key={index} className="bg-white rounded-md p-2 text-center border border-ice/10">
                                            <span className="text-xs text-black/70">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm text-black/60 mt-3 italic">
                                    O HORCVS CLIPES não utilizará dados pessoais para finalidades incompatíveis com aquelas informadas ao titular.
                                </p>
                            </div>

                            {/* 3. BASES LEGAIS */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">⚖️</span> 3. BASES LEGAIS
                                </h2>
                                <p className="text-sm text-black/60 mt-2">
                                    O tratamento de dados pessoais poderá ocorrer com fundamento nas hipóteses previstas na LGPD, incluindo:
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                                    {[
                                        "execução de contrato",
                                        "cumprimento de obrigação legal",
                                        "exercício regular de direitos",
                                        "consentimento",
                                        "legítimo interesse",
                                        "proteção do crédito"
                                    ].map((item, index) => (
                                        <div key={index} className="bg-white rounded-md p-2 text-center border border-ice/10">
                                            <span className="text-xs text-black/70">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm text-black/60 mt-3">
                                    A LGPD estabelece diferentes bases legais para o tratamento de dados pessoais, 
                                    não sendo necessário que todo tratamento dependa exclusivamente de consentimento.
                                </p>
                            </div>

                            {/* 4. COOKIES */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">🍪</span> 4. COOKIES E TECNOLOGIAS SEMELHANTES
                                </h2>
                                <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-black/60">
                                    <li>manter sessões autenticadas;</li>
                                    <li>armazenar preferências;</li>
                                    <li>melhorar a experiência;</li>
                                    <li>realizar análises técnicas;</li>
                                    <li>reforçar a segurança;</li>
                                    <li>compreender o funcionamento da plataforma.</li>
                                </ul>
                                <p className="text-sm text-black/60 mt-2">
                                    O Usuário poderá controlar determinados cookies por meio das configurações disponíveis no 
                                    navegador ou na própria plataforma, quando disponibilizadas.
                                </p>
                            </div>

                            {/* 5. COMPARTILHAMENTO */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">🔄</span> 5. COMPARTILHAMENTO DE DADOS
                                </h2>
                                <p className="text-sm text-black/60 mt-2">
                                    O HORCVS CLIPES poderá compartilhar dados pessoais estritamente necessários com prestadores de serviços:
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                                    {[
                                        "provedores de hospedagem",
                                        "serviços de armazenamento",
                                        "intermediadores de pagamento",
                                        "serviços de autenticação",
                                        "provedores de e-mail",
                                        "processamento audiovisual",
                                        "monitoramento e segurança"
                                    ].map((item, index) => (
                                        <div key={index} className="bg-white rounded-md p-2 text-center border border-ice/10">
                                            <span className="text-xs text-black/70">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm text-black/60 mt-3">
                                    Esses terceiros deverão tratar os dados de acordo com suas respectivas responsabilidades e com a legislação aplicável.
                                </p>
                                <p className="text-sm font-medium text-black/80 mt-2">
                                    O HORCVS CLIPES não comercializa dados pessoais dos Usuários como produto.
                                </p>
                            </div>

                            {/* 6-7 em grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">🌍</span> 6. TRANSFERÊNCIA INTERNACIONAL
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Fornecedores podem estar fora do Brasil.</li>
                                        <li>Tratamento conforme requisitos da legislação.</li>
                                        <li>Mecanismos previstos na LGPD.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">🔐</span> 7. SEGURANÇA
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Autenticação e controle de acesso.</li>
                                        <li>Criptografia quando aplicável.</li>
                                        <li>Armazenamento protegido de credenciais.</li>
                                        <li>Monitoramento e restrição de acesso.</li>
                                    </ul>
                                    <p className="text-xs text-black/50 mt-2 italic">
                                        Nenhum sistema conectado à internet pode garantir segurança absoluta.
                                    </p>
                                </div>
                            </div>

                            {/* 8. ARMAZENAMENTO */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">💾</span> 8. ARMAZENAMENTO E EXCLUSÃO DE DADOS
                                </h2>
                                <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-black/60">
                                    <li>Dados armazenados pelo período necessário para cumprir as finalidades.</li>
                                    <li>Podem ser mantidos para cumprimento de obrigação legal;</li>
                                    <li>exercício regular de direitos;</li>
                                    <li>prevenção a fraudes;</li>
                                    <li>cumprimento de obrigações contratuais;</li>
                                    <li>resolução de disputas;</li>
                                    <li>manutenção de registros necessários à operação.</li>
                                </ul>
                                <p className="text-sm text-black/60 mt-2">
                                    Arquivos de vídeo e resultados de processamento poderão possuir períodos específicos de retenção definidos pela plataforma.
                                </p>
                            </div>

                            {/* 9. DADOS DOS VÍDEOS */}
                            <div className="bg-amber-50/30 border-l-4 border-amber-400/60 p-4 rounded-r-lg">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-amber-600">🎬</span> 9. DADOS DOS VÍDEOS
                                </h2>
                                <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-black/70">
                                    <li>O Usuário é responsável pelo conteúdo que envia ao HORCVS CLIPES.</li>
                                    <li>Os arquivos enviados poderão ser processados automaticamente.</li>
                                    <li>O HORCVS CLIPES poderá armazenar temporariamente para processamento, geração de Clipes, legendas, exportação e histórico.</li>
                                    <li>Os arquivos poderão ser eliminados automaticamente após o período de retenção definido.</li>
                                </ul>
                            </div>

                            {/* 10. DIREITOS DO TITULAR */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">👤</span> 10. DIREITOS DO TITULAR — LGPD
                                </h2>
                                <p className="text-sm text-black/60 mt-2">
                                    Nos termos da LGPD, o titular possui direitos relacionados ao tratamento de seus dados pessoais.
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                                    {[
                                        "confirmação de tratamento",
                                        "acesso aos dados",
                                        "correção de dados",
                                        "anonimização/bloqueio",
                                        "portabilidade",
                                        "eliminação com consentimento",
                                        "informação sobre compartilhamento",
                                        "revogação do consentimento",
                                        "oposição ao tratamento"
                                    ].map((item, index) => (
                                        <div key={index} className="bg-white rounded-md p-2 text-center border border-ice/10">
                                            <span className="text-xs text-black/70">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-sm text-black/60 mt-2">
                                    Esses direitos estão previstos, especialmente, no artigo 18 da LGPD.
                                </p>
                            </div>

                            {/* 11. COMO EXERCER SEUS DIREITOS */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">✉️</span> 11. COMO EXERCER SEUS DIREITOS
                                </h2>
                                <p className="text-sm text-black/60 mt-2">
                                    O Usuário poderá solicitar informações ou exercer seus direitos por meio do canal oficial de atendimento:
                                </p>
                                <div className="mt-3 bg-white rounded-lg p-4 border border-ice/10">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-black/60">E-mail:</span>
                                        <a 
                                            href="mailto:privacy.gsclipes@gmail.com" 
                                            className="text-sm text-black/80 hover:text-black font-medium hover:underline"
                                        >
                                            privacy.gsclipes@gmail.com
                                        </a>
                                    </div>
                                    <ul className="list-disc list-inside text-sm mt-3 space-y-1 text-black/60">
                                        <li>A solicitação poderá exigir informações para confirmar a identidade.</li>
                                        <li>As solicitações serão analisadas e respondidas dentro dos prazos legais.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* 12-14 em grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">👶</span> 12. CRIANÇAS
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Plataforma não incentiva coleta indiscriminada.</li>
                                        <li>Observa exigências da legislação brasileira.</li>
                                        <li>Melhor interesse do menor.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">👥</span> 13. DADOS DE TERCEIROS
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Não enviar dados de terceiros sem autorização.</li>
                                        <li>Usuário responsável pela legitimidade.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">📨</span> 14. COMUNICAÇÕES
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Mensagens sobre conta e segurança.</li>
                                        <li>Processamento e pagamentos.</li>
                                        <li>Comunicações promocionais com cancelamento.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* 15-17 em grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">📝</span> 15. ALTERAÇÕES
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Política atualizada periodicamente.</li>
                                        <li>Versão disponível na plataforma.</li>
                                        <li>Comunicação para alterações relevantes.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">👨‍💼</span> 16. ENCARREGADO
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Canal: privacy.gsclipes@gmail.com</li>
                                        <li>Controlador: Guiman System</li>
                                        <li>CNPJ: [a preencher]</li>
                                        <li>São Paulo - SP</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">⚖️</span> 17. LEGISLAÇÃO
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Leis brasileiras, especialmente LGPD.</li>
                                        <li>Tratamento transparente e adequado.</li>
                                        <li>Compatível com finalidades informadas.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Rodapé do conteúdo */}
                            <div className="mt-6 p-4 bg-black rounded-lg text-center">
                                <p className="text-sm text-ice/90 font-medium">
                                    HORCVS CLIPES — Protegendo seus dados e respeitando sua privacidade.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer com botões - tema preto/ice */}
                <div className="bg-ice/5 border-t border-ice/10 px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <button className="px-4 cursor-pointer py-2 text-sm text-black/60 hover:text-black hover:bg-ice/10 rounded-lg transition-colors border border-transparent hover:border-ice/20">
                            📄 Baixar PDF
                        </button>
                        <button className="px-4 cursor-pointer py-2 text-sm text-black/60 hover:text-black hover:bg-ice/10 rounded-lg transition-colors border border-transparent hover:border-ice/20">
                            🖨️ Imprimir
                        </button>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-6 py-2 cursor-pointer text-sm bg-ice/10 hover:bg-ice/20 text-black/70 rounded-lg transition-colors border border-ice/10">
                            Voltar
                        </button>
                        <button className="px-6 py-2 cursor-pointer text-sm bg-black hover:bg-black/90 text-white rounded-lg transition-all shadow-lg hover:shadow-2xl font-medium border border-ice/20">
                            Entendi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};