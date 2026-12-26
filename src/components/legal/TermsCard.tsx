export const TermAndConditions = () => {
    return (
        <div className="min-h-screen bg-black py-8 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-xl border border-ice/20 shadow-2xl overflow-hidden">
                {/* Header com tema preto/ice */}
                <div className="bg-black border-b border-ice/10 px-8 py-6">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-white">
                                TERMOS E CONDIÇÕES DE USO
                            </h1>
                            <p className="text-ice/60 text-sm mt-1">
                                HORCVS CLIPES — Plataforma de Processamento de Vídeos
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
                            <p className="text-sm font-medium text-black">
                                Bem-vindo ao <strong>HORCVS CLIPES</strong>.
                            </p>
                            <p className="text-sm text-black/80 mt-1">
                                Estes Termos e Condições de Uso ("Termos") regulam o acesso e a utilização 
                                da plataforma HORCVS CLIPES, incluindo seus serviços de processamento de vídeos, 
                                geração de Shorts, legendagem, exportação, sistema de créditos, planos pagos 
                                e demais funcionalidades disponibilizadas pela plataforma.
                            </p>
                        </div>

                        {/* Seções com cards em preto/ice */}
                        <div className="space-y-4">
                            {/* Definições */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">📌</span> 1. DEFINIÇÕES
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                                    {[
                                        { term: "HORCVS CLIPES", desc: "Plataforma digital destinada ao processamento e transformação de vídeos em conteúdos curtos." },
                                        { term: "Usuário", desc: "Pessoa que cria uma conta ou utiliza os serviços da plataforma." },
                                        { term: "Conta", desc: "Cadastro individual utilizado para acessar os serviços." },
                                        { term: "Créditos", desc: "Unidades virtuais utilizadas para determinadas funcionalidades da plataforma." },
                                        { term: "Conteúdo", desc: "Vídeos, áudios, textos, imagens, arquivos e demais materiais enviados." },
                                        { term: "Plataforma", desc: "Sistema, website, aplicações, APIs e demais recursos disponibilizados." }
                                    ].map((item, index) => (
                                        <div key={index} className="bg-white rounded-md p-3 border border-ice/10">
                                            <span className="font-semibold text-black/80 text-sm">{item.term}:</span>
                                            <p className="text-xs text-black/60 mt-1">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 2. ACEITAÇÃO DOS TERMOS */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">✅</span> 2. ACEITAÇÃO DOS TERMOS
                                </h2>
                                <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-black/70">
                                    <li>Ao utilizar o HORCVS CLIPES, o Usuário declara possuir capacidade legal para contratar e utilizar os serviços.</li>
                                    <li>O Usuário é responsável por fornecer informações verdadeiras, completas e atualizadas durante o cadastro.</li>
                                    <li>A utilização da conta é pessoal e não deve ser compartilhada com terceiros.</li>
                                    <li>O Usuário é responsável por manter suas credenciais de acesso em segurança.</li>
                                </ul>
                            </div>

                            {/* 3. FUNCIONAMENTO DO SERVIÇO */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">⚙️</span> 3. FUNCIONAMENTO DO SERVIÇO
                                </h2>
                                <p className="text-sm text-black/70 mt-2">O HORCVS CLIPES oferece ferramentas para processamento automatizado de vídeos:</p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
                                    {[
                                        "Identificação de trechos",
                                        "Geração de Shorts",
                                        "Cortes automatizados",
                                        "Geração de legendas",
                                        "Personalização de legendas",
                                        "Exportação de vídeos",
                                        "Armazenamento temporário",
                                        "Histórico de processamentos"
                                    ].map((item, index) => (
                                        <div key={index} className="bg-white rounded-md p-2 text-center border border-ice/10">
                                            <span className="text-xs text-black/70">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 4. CONTEÚDO ENVIADO - destaque com amarelo suave */}
                            <div className="bg-amber-50/30 border-l-4 border-amber-400/60 p-4 rounded-r-lg">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-amber-600">⚠️</span> 4. CONTEÚDO ENVIADO PELO USUÁRIO
                                </h2>
                                <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-black/70">
                                    <li>O Usuário permanece responsável pelo conteúdo enviado à plataforma.</li>
                                    <li>Ao enviar conteúdo, o Usuário declara possuir os direitos necessários para utilizá-lo.</li>
                                    <li>O HORCVS CLIPES não assume responsabilidade por uso indevido de conteúdo protegido.</li>
                                    <li>Não utilize a plataforma para conteúdo que viole a legislação aplicável.</li>
                                </ul>
                            </div>

                            {/* 5. DIREITOS AUTORAIS */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">©️</span> 5. DIREITOS AUTORAIS E PROPRIEDADE INTELECTUAL
                                </h2>
                                <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-black/70">
                                    <li>O HORCVS CLIPES, sua identidade visual e componentes são protegidos por lei.</li>
                                    <li>O Usuário não recebe direitos de propriedade sobre a plataforma.</li>
                                    <li>O Usuário mantém os direitos sobre seus conteúdos enviados.</li>
                                    <li>O processamento não transfere propriedade intelectual do conteúdo.</li>
                                </ul>
                            </div>

                            {/* 6. PLANOS, CRÉDITOS E PAGAMENTOS - destaque com verde suave */}
                            <div className="bg-emerald-50/30 rounded-lg p-4 border border-emerald-200/40">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-emerald-700">💳</span> 6. PLANOS, CRÉDITOS E PAGAMENTOS
                                </h2>
                                <div className="mt-3 space-y-3">
                                    <div className="bg-white rounded-md p-3 border border-ice/10">
                                        <h3 className="font-semibold text-sm text-black/80">6.1 Compra de créditos</h3>
                                        <ul className="list-disc list-inside text-sm mt-1 text-black/60">
                                            <li>Créditos destinam-se exclusivamente à utilização das funcionalidades.</li>
                                            <li>Não representam moeda ou ativo financeiro.</li>
                                            <li>Não podem ser convertidos em dinheiro ou transferidos, salvo exceções.</li>
                                            <li>O consumo varia conforme funcionalidade e processamento.</li>
                                        </ul>
                                    </div>
                                    <div className="bg-white rounded-md p-3 border border-ice/10">
                                        <h3 className="font-semibold text-sm text-black/80">6.2 Processamentos</h3>
                                        <ul className="list-disc list-inside text-sm mt-1 text-black/60">
                                            <li>Consumo de créditos pode ocorrer após início ou conclusão da operação.</li>
                                            <li>Em caso de falha técnica comprovada, créditos podem ser devolvidos.</li>
                                            <li>Falhas externas podem não gerar restituição automática.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* 7. POLÍTICA DE REEMBOLSO */}
                            <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">↩️</span> 7. POLÍTICA DE REEMBOLSO
                                </h2>
                                <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-black/70">
                                    <li>Solicitações de reembolso analisadas individualmente.</li>
                                    <li>Direito de arrependimento de 7 dias para compras pela internet.</li>
                                    <li>Cobranças duplicadas ou indevidas serão analisadas.</li>
                                    <li>Reembolso realizado preferencialmente pelo mesmo meio de pagamento.</li>
                                    <li>Para solicitar: informe e-mail, transação, data e motivo.</li>
                                </ul>
                            </div>

                            {/* 8-10 em grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">⏹️</span> 8. CANCELAMENTO
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Solicite pelos mecanismos da plataforma.</li>
                                        <li>Interrompe cobranças futuras.</li>
                                        <li>Sem reembolso automático de valores pagos.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">⚠️</span> 9. LIMITAÇÕES
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Manutenções e atualizações.</li>
                                        <li>Falhas de infraestrutura.</li>
                                        <li>Serviços de terceiros.</li>
                                        <li>Força maior.</li>
                                    </ul>
                                </div>
                                <div className="bg-red-50/20 border border-red-200/30 rounded-lg p-4">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-red-600">🚫</span> 10. USOS PROIBIDOS
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Violar direitos autorais.</li>
                                        <li>Distribuir conteúdo ilegal.</li>
                                        <li>Praticar fraude.</li>
                                        <li>Engenharia reversa.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* 11-16 em grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">🔒</span> 11. SUSPENSÃO
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Fraude ou abuso.</li>
                                        <li>Violação dos Termos.</li>
                                        <li>Usuário informado quando possível.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">🔐</span> 12. PRIVACIDADE
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Política de Privacidade detalhada.</li>
                                        <li>Dados coletados e utilizados.</li>
                                        <li>Compartilhamento e segurança.</li>
                                        <li>Direitos dos titulares.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">⚖️</span> 13. LGPD
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Conformidade com Lei 13.709/2018.</li>
                                        <li>Bases legais: execução de contrato, obrigação legal.</li>
                                        <li>Direitos: acesso, correção, eliminação.</li>
                                        <li>Consentimento e legítimo interesse.</li>
                                    </ul>
                                </div>
                                <div className="bg-ice/5 rounded-lg p-4 border border-ice/10">
                                    <h2 className="text-sm font-semibold text-black flex items-center gap-2">
                                        <span className="text-black/60">📝</span> 14-15. ALTERAÇÕES E LEI
                                    </h2>
                                    <ul className="list-disc list-inside text-xs mt-2 space-y-1 text-black/60">
                                        <li>Termos atualizados regularmente.</li>
                                        <li>Versão mais recente disponível.</li>
                                        <li>Leis da República Federativa do Brasil.</li>
                                        <li>Direitos do consumidor preservados.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* 16. CONTATO - destaque com ice */}
                            <div className="bg-ice/5 rounded-lg p-6 border border-ice/20">
                                <h2 className="text-lg font-semibold text-black flex items-center gap-2">
                                    <span className="text-black/60">📧</span> 16. CONTATO
                                </h2>
                                <div className="mt-3 bg-white rounded-lg p-4 border border-ice/10">
                                    <p className="text-sm text-black/80">
                                        <strong>HORCVS CLIPES</strong>
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-sm font-medium text-black/60">E-mail:</span>
                                        <a 
                                            href="mailto:contato.gsclipes@gmail.com" 
                                            className="text-sm text-black/80 hover:text-black font-medium hover:underline"
                                        >
                                            contato.gsclipes@gmail.com
                                        </a>
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-ice/10">
                                        <p className="text-xs text-black/50">
                                            Para dúvidas, solicitações relacionadas à conta, pagamentos, reembolsos ou questões legais.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Rodapé do conteúdo */}
                            <div className="mt-6 p-4 bg-black rounded-lg text-center">
                                <p className="text-sm text-ice/90 font-medium">
                                    Ao utilizar o HORCVS CLIPES, o Usuário declara estar ciente destes Termos e Condições de Uso.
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
                        <button className="px-4 py-2 text-sm cursor-pointer text-black/60 hover:text-black hover:bg-ice/10 rounded-lg transition-colors border border-transparent hover:border-ice/20">
                            🖨️ Imprimir
                        </button>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-6 py-2 text-sm cursor-pointer bg-ice/10 hover:bg-ice/20 text-black/70 rounded-lg transition-colors border border-ice/10">
                            Recusar
                        </button>
                        <button className="px-6 py-2 text-sm bg-black cursor-pointer hover:bg-black/90 text-white rounded-lg transition-all shadow-lg hover:shadow-2xl font-medium border border-ice/20">
                            Aceitar Termos
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};