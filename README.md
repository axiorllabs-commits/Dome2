# Método Assinatura DOME

Landing page institucional do **Método Assinatura DOME**, apresentada pelo **Dr. Luddi Oliveira** (Cirurgião Plástico — CRM-MG 58.918 | RQE 43.888), desenvolvida em React e Vite.

## Estrutura do Projeto

```text
├── index.html                                # Documento HTML principal e metadados
├── package.json                              # Dependências e scripts do projeto
├── vite.config.js                            # Configuração do servidor e build Vite
└── src/
    ├── main.jsx                              # Ponto de entrada da aplicação React
    ├── App.jsx                               # Componente raiz
    ├── pages/
    │   └── HomePage.jsx                      # Página principal da landing page
    ├── components/
    │   └── MetodoAssinatura/
    │       ├── MetodoAssinatura.jsx          # Seção dos protocolos do Método Assinatura DOME
    │       └── MetodoAssinatura.css          # Estilos exclusivos da seção Método Assinatura
    ├── config/
    │   └── domeConfig.js                     # Número e mensagem padrão do WhatsApp da clínica
    ├── utils/
    │   └── whatsapp.js                       # Geração de link e vínculo dos botões de agendamento
    ├── styles/
    │   └── global.css                        # Estilos globais e layout responsivo da página
    └── assets/
        └── images/                           # Logotipo, símbolo, retrato e fotos comparativas
```

## Requisitos

- Node.js `^20.19.0` ou `>=22.12.0`
- npm

## Execução Local

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Gere o build de produção (saída em `dist/`):

```bash
npm run build
```

Visualize localmente a versão compilada:

```bash
npm run preview
```

## Configuração de Agendamento (WhatsApp)

O telefone de contato e a mensagem inicial de agendamento estão centralizados em `src/config/domeConfig.js` e são aplicados automaticamente a todos os botões de agendamento da página pelo módulo `src/utils/whatsapp.js`.

## Redesign aprovado
- Abertura sem retrato, com o logotipo original, título e botão de WhatsApp centralizados.
- Fundo off-white, areia, taupe e chumbo; tipografia DM Sans hospedada localmente (licença OFL inclusa).
- Ordem das seções e conteúdo originais preservados; menu de âncoras no desktop, galeria responsiva, quatro protocolos em cartões, seção de apresentação do médico e perguntas frequentes.
- Todos os retratos e comparações permanecem os arquivos originais.
- A configuração de WhatsApp permanece em src/config/domeConfig.js.
- Para executar, use npm install e npm run dev. Para hospedagem estática, execute npm run build e publique a pasta dist.
