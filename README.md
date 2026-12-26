# HORCVS CLIPES

Interface web para transformar vídeos longos em Shorts prontos para publicação. O projeto oferece análise de conteúdo por URL ou upload, seleção de formato e qualidade, acompanhamento assíncrono da geração, resultados ordenados por pontuação, personalização de legendas e exportação.

Este repositório contém o **frontend** da aplicação. A API responsável por autenticação, geração de vídeos, processamento de jobs, créditos e planos é configurada pela variável `VITE_API_URL` e não está incluída neste projeto.

## Sumário

- [Principais recursos](#principais-recursos)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Executando o projeto](#executando-o-projeto)
- [Scripts disponíveis](#scripts-disponíveis)
- [Arquitetura](#arquitetura)
- [Rotas da interface](#rotas-da-interface)
- [Fluxo de geração](#fluxo-de-geração)
- [Planos e créditos](#planos-e-créditos)
- [Integração com a API](#integração-com-a-api)
- [Armazenamento local](#armazenamento-local)
- [Temas e aparência](#temas-e-aparência)
- [Build e preview](#build-e-preview)
- [Estado atual e limitações](#estado-atual-e-limitações)
- [Estrutura de diretórios](#estrutura-de-diretórios)

## Principais recursos

- Cadastro, login, verificação de e-mail e recuperação de senha.
- Sessão persistida por token JWT no navegador.
- Geração a partir de URL do YouTube.
- Upload direto de vídeos para contas Starter ou Enterprise.
- Seleção de formato: `9:16`, `1:1` e `16:9`.
- Seleção de qualidade: `720p`, `1080p` e `1440p`, conforme o plano.
- Modos de processamento manual e assistido por IA.
- Consulta periódica do status dos jobs a cada cinco segundos.
- Histórico dos vídeos processados.
- Preview dos cortes gerados.
- Ranking visual dos Shorts por pontuação.
- Exportação individual com ou sem legendas.
- Personalização de fonte, tamanho, cores, posição, estilo e fundo das legendas.
- Gerenciamento de perfil, foto, nome, senha e exclusão da conta.
- Consulta de planos, pacotes de créditos e remoção de marca d'água.
- Temas Black, White e Ice.
- Acentos configuráveis em Black e White.
- Interface responsiva para desktop e dispositivos móveis.

## Tecnologias

- React 19
- React DOM 19
- TypeScript 6
- Vite 8
- React Router DOM 7
- Tailwind CSS 4
- Lucide React
- Fetch API
- Context API
- Local Storage

## Pré-requisitos

- Node.js 20 ou superior recomendado.
- npm 10 ou superior recomendado.
- Uma instância da API compatível com os endpoints utilizados pelo frontend.

## Instalação

```bash
git clone <url-do-repositorio>
cd horcvs
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```dotenv
VITE_API_URL=http://localhost:8000
```

`VITE_API_URL` é a URL base da API. Ela deve apontar diretamente para o servidor backend; o cliente adiciona os prefixos dos endpoints, por exemplo `/auth/login` e `/jobs/analyze`.

Não adicione barras à variável em duplicidade. O cliente pode combinar a URL base com caminhos que começam por `/`.

## Executando o projeto

Ambiente de desenvolvimento:

```bash
npm run dev
```

O Vite informa o endereço local disponível, normalmente `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com hot reload. |
| `npm run build` | Executa a compilação TypeScript e gera o bundle de produção. |
| `npm run lint` | Executa ESLint em todo o projeto. |
| `npm run preview` | Serve localmente o bundle já compilado. |

## Arquitetura

A aplicação é uma SPA organizada em páginas, componentes, contextos e hooks:

- `src/pages`: telas correspondentes às rotas.
- `src/components`: componentes de interface, organizados por área.
- `src/context`: autenticação e temas globais.
- `src/hooks`: fluxos reutilizáveis de autenticação, geração e legendas.
- `src/lib/api.ts`: cliente HTTP centralizado.
- `src/types`: contratos TypeScript utilizados pela interface.
- `src/utils`: configurações de planos, formatos, durações e legendas.
- `src/assets`: imagens e vídeos usados pela interface.

### Componentes globais

- `AuthProvider`: carrega o usuário atual, persiste dados da sessão e expõe login, logout e atualização da conta.
- `ThemeProvider`: controla tema e cor de destaque.
- `ProtectedRoute`: redireciona usuários não autenticados para `/login`.
- `PublicRoute`: impede que usuários autenticados permaneçam em páginas públicas de login e cadastro.
- `Layout`: reúne cabeçalho, conteúdo principal e rodapé.

## Rotas da interface

| Rota | Acesso | Conteúdo |
|---|---|---|
| `/` | Público | Página institucional e demonstração do produto. |
| `/login` | Público sem sessão | Entrada por e-mail e senha. |
| `/register` | Público sem sessão | Cadastro com aceite de termos e política. |
| `/verificar-email` | Público | Verificação por código enviado ao e-mail. |
| `/forgot-password` | Público | Solicitação e validação da recuperação de senha. |
| `/dashboard` | Protegido | Geração de Shorts e histórico de jobs. |
| `/configuracoes` | Protegido | Perfil, temas, segurança, planos, compras e suporte. |
| `/checkout` | Protegido | Resumo de plano, créditos ou remoção de marca d'água. |
| `/legal` | Protegido | Termos e política de privacidade. |
| `/about` | Protegido | Informações sobre a plataforma e planos. |
| Qualquer outra | Redirecionamento | Redireciona para `/`. |

## Fluxo de geração

### 1. Origem do vídeo

No dashboard, o usuário pode informar uma URL aceita pelo frontend ou enviar um arquivo local.

- URLs aceitas: URLs contendo `youtube.com` ou `youtu.be`.
- Uploads aceitos pela interface: MP4, MOV, WebM, MKV e AVI.
- Upload direto é bloqueado no plano Free.

### 2. Análise

- Para URL, o frontend chama `POST /jobs/analyze`.
- Para arquivo, chama `POST /jobs/analyze-upload` como `multipart/form-data`.
- A resposta cria um job e pode atualizar o saldo de créditos exibido.

### 3. Preferências

O usuário configura:

- Modo manual ou IA.
- Formato: `9:16`, `1:1` ou `16:9`.
- Qualidade permitida pelo plano.
- Intervalo aproximado de duração do corte.

As opções de duração disponíveis são:

| Formato | Intervalos disponíveis |
|---|---|
| `9:16` | 20–40 s, 40–60 s, 60–80 s |
| `1:1` | 40–60 s, 60–80 s, 80–100 s |
| `16:9` | 30–50 s, 50–110 s, 110–180 s |

As preferências são enviadas para `POST /jobs/{job_id}/preferences`.

### 4. Processamento

Após confirmação, o frontend:

1. Consulta `GET /jobs/status/{job_id}`.
2. Exige status `ready` antes de iniciar.
3. Chama `POST /jobs/process`.
4. Consulta o status a cada cinco segundos.
5. Interrompe o polling ao concluir ou encontrar erro.

Estados conhecidos:

- `analyzing`
- `queued`
- `downloading`
- `transcribing`
- `processing`
- `ready`
- `done`
- `completed`
- `error`

### 5. Resultado e exportação

Os Shorts são obtidos por `GET /jobs/{job_id}` ou por `GET /jobs`. A prévia usa o endpoint:

```text
GET /jobs/preview/{job_id}/{indice}
```

No modal de personalização, o usuário pode ajustar legendas e chamar:

```text
POST /jobs/{job_id}/export
```

O navegador recebe o vídeo como blob e inicia o download com o nome informado pela API ou `short_{indice}.mp4` como fallback.

## Planos e créditos

Os valores de qualidade e formatos disponíveis no frontend são centralizados em `src/utils/utilitarios.ts`.

| Plano | Qualidade | Recursos relevantes no frontend |
|---|---|---|
| Free | 720p | URL do YouTube e formatos; upload bloqueado; marca d'água. |
| Starter | 720p, 1080p, 1440p | Upload direto, qualidade superior e recursos de personalização. |
| Enterprise | 720p, 1080p, 1440p | Recursos comercialmente configuráveis pela API. |

Os dados comerciais apresentados em algumas telas podem ser obtidos pela API em `/billing/plans`, enquanto o checkout possui fallback visual com pacotes de créditos e remoção de marca d'água.

Pacotes visíveis no checkout:

- 100 créditos — R$ 79,89
- 110 créditos — R$ 87,88
- 120 créditos — R$ 95,87
- 150 créditos — R$ 119,84
- 200 créditos — R$ 159,78

Remoção de marca d'água: R$ 38,90/mês no modelo apresentado pela interface.

## Integração com a API

O cliente HTTP em `src/lib/api.ts` oferece:

- `api.get`
- `api.post`
- `api.patch`
- `api.delete`
- `api.raw`
- Conversão automática de objetos em JSON.
- Envio de `FormData` sem definir manualmente o `Content-Type`.
- Token Bearer armazenado em `gs_token`.
- Tratamento de erros JSON, incluindo `detail`, `error` e `message`.
- Exportação e download de respostas binárias.

Endpoints utilizados pelo frontend:

```text
POST   /auth/login
POST   /auth/register
POST   /auth/verify-email
POST   /auth/resend-code
POST   /auth/forgot-password
POST   /auth/verify-reset-code
POST   /auth/reset-password
POST   /auth/change-password
GET    /auth/me
PATCH  /auth/account/username
PATCH  /auth/account/photo
DELETE /auth/account

GET    /billing/plans

GET    /jobs
POST   /jobs/analyze
POST   /jobs/analyze-upload
POST   /jobs/{job_id}/preferences
POST   /jobs/process
GET    /jobs/status/{job_id}
GET    /jobs/{job_id}
GET    /jobs/preview/{job_id}/{indice}
POST   /jobs/{job_id}/export
DELETE /jobs/{job_id}
```

O backend deve aceitar o token Bearer em todas as operações protegidas e retornar JSON ou conteúdo binário conforme o endpoint.

## Armazenamento local

O frontend utiliza `localStorage` para persistir:

| Chave | Uso |
|---|---|
| `gs_token` | Token Bearer da sessão. |
| `gs_email` | E-mail pendente ou autenticado. |
| `gs_username` | Nome exibido localmente após autenticação. |
| `gs_userphoto` | Foto armazenada no contexto de login. |
| `gs_subtitle_settings` | Configuração das legendas. |
| `app-theme-mode` | Tema: `dark`, `light` ou `ice`. |
| `app-theme-accent` | Destaque: `default`, `orange`, `blue`, `pink`, `green` ou `red`. |

Ao receber `401` em `/auth/me`, o contexto remove os dados de sessão e apresenta a aplicação como deslogada.

## Temas e aparência

Os estilos usam Tailwind CSS 4 com tokens customizados definidos em `src/index.css`.

- Black: tema escuro com fundo quase preto.
- White: tema claro.
- Ice: tema independente em azul-gelo.
- Cores de destaque: Ice, Orange, Blue, Pink, Green e Red.
- Acessibilidade visual de estados por texto, ícones e contraste.

As preferências de tema são aplicadas em atributos `data-theme` e `data-accent` no elemento `html`.

## Build e preview

Gerar build de produção:

```bash
npm run build
```

Os arquivos compilados são escritos no diretório `dist`.

Servir localmente o build:

```bash
npm run preview
```

Em hospedagens estáticas, configure o fallback do servidor para `index.html`, pois o React Router utiliza URLs como `/dashboard` e `/configuracoes`.

## Estado atual e limitações

- Na validação realizada neste repositório, `npm run build` encontrou erros de TypeScript existentes em `DashboardPage`, `LoginPage` e `SettingsPage`.
- `npm run lint` encontrou 44 erros e 4 avisos, concentrados principalmente em tipagem `any`, regras de React Hooks e regras de Fast Refresh.
- Este repositório não inclui o backend nem o processamento real de vídeo.
- `VITE_API_URL` deve apontar para uma API compatível.
- O pagamento em checkout é uma interface futura: a integração de PIX, cartão e gateway ainda não executa uma cobrança real.
- O plano Enterprise é apresentado como comercial sob consulta.
- Alguns textos e links do cabeçalho/rodapé ainda usam placeholders, como contato ou links externos.
- Os toggles de notificações gerais estão na interface, mas o contexto de persistência deles pode depender da API.
- Existem inconsistências de links legadas em alguns componentes, como `/auth?mode=login` e `/auth?mode=register`; as rotas efetivamente registradas são `/login` e `/register`.
- O projeto não possui suíte automatizada de testes configurada no `package.json`.
- Não há Docker ou configuração de infraestrutura backend neste repositório.

## Estrutura de diretórios

```text
horcvs/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── videos/
│   ├── components/
│   │   ├── dashboard/
│   │   ├── layout/
│   │   ├── legal/
│   │   ├── main/
│   │   ├── settings/
│   │   └── ui/
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
