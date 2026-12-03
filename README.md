# Imersão de Planejamento 2027 · Núcleo Vértegra

Landing page em Next.js App Router, React, TypeScript e Tailwind CSS. Projeto local, preparado para GitHub e Vercel. Consulte CONTINUAR.md para retomar o trabalho. O site não foi publicado.

## Abrir e desenvolver

Use Node.js 24 e npm. Na pasta deste projeto:

```sh
npm ci
npm run dev
```

Acesse o endereço local exibido pelo Next.js. A página principal está em `/`; a agenda filtrável está em `/calendario`.

```sh
npm run typecheck
npm run build
npm start
```

## Conteúdo e inscrição

Os dados do evento, o WhatsApp, as perguntas e os encontros da agenda estão em `src/lib/content.ts`. A composição e a copy da landing page estão em `src/app/page.tsx`. As cores e os estilos estão em `src/app/globals.css`.

O botão “Quero me inscrever” abre o WhatsApp institucional com uma mensagem preenchida solicitando o link de pagamento e as orientações de acesso. O nome WhatsApp não aparece no botão. O envio e a confirmação são conduzidos pela equipe.

O pagamento e o envio das orientações de acesso acontecem no atendimento. Não há checkout direto ou processamento de pagamento nesta aplicação.

## Origem das informações

Revisado em 03/12/2026.

- Pedido atual e texto compartilhado pelo usuário: nome da imersão; R$ 297; Niterói; capacidade de 13 participantes; data prevista de 09/01/2027; foco em novos integrantes do Núcleo; intenção de blueprint no Notion e calendário de treinamentos.
- O dia 09/01 aparece no calendário descrito pelo assistente anterior. Foi mantido como **data prevista**, aguardando confirmação da organização.
- Workshop de PGRS: 23/01/2027, 4 horas e R$ 297 na ideia compartilhada. Mantido como **em preparação**, sem alegar local, modalidade, certificação, aplicação normativa ou inscrições abertas.
- Site institucional verificado: [Vértegra Ambiental](https://vertegraambiental.com.br/). Logo e textura de folha foram reutilizados dos arquivos públicos da própria marca, sem recriar ou alterar o logo. O site existente continua intacto.
- WhatsApp `+55 24 99857-2121` e e-mail `contato@vertegraambiental.com.br`: publicados no site institucional. O destinatário específico para o Núcleo deve ser revisto antes do lançamento.
- O trecho atribuído a Milleny Costa Bezerra está no site institucional. A legenda explicita que é um relato sobre a **consultoria ambiental**, não sobre a imersão. Não foram inventados depoimentos de participantes ou resultados da imersão.
- Tipografia Space Grotesk, encontrada no site atual e incluída localmente pelo pacote Fontsource. A licença OFL está junto ao pacote instalado. Imagens e fontes não dependem de terceiros durante o acesso à página.
- Nenhum código reutilizável da Vértegra foi encontrado na pasta local, nos projetos pesquisados ou nos repositórios acessíveis pesquisados no GitHub. Encontrou-se o site público institucional, cujos arquivos de identidade foram aproveitados. Isso não comprova a inexistência de repositórios privados fora desse acesso.
- Os artefatos do Claude, o PDF e o ZIP do Notion foram apenas mencionados no texto: não estão presentes nem foram reconstruídos como se fossem os originais.

## Decisões editoriais para revisar

As chamadas, os benefícios, as três perspectivas do encontro e a apresentação da comunidade são propostas de copy, não uma agenda confirmada. Não há promessas de retorno, metas de faturamento, contagem fictícia de vagas restantes, contador regressivo ou garantia inventada.

A landing page foi direcionada à imersão após a clarificação do usuário; o site institucional, os serviços e o Método EDA continuam acessíveis pelo link para a Vértegra, sem serem misturados à oferta do evento.

## Antes de lançar

1. Confirmar data, endereço, horário, organização responsável e canal específico de inscrição.
2. Revisar a proposta do encontro, o que está incluído, quem conduz e o material do Notion.
3. Aprovar condições de parcelamento, cancelamento e reembolso para o atendimento.
4. Confirmar o workshop de PGRS e atualizar a agenda. Os meses posteriores não têm cursos fictícios.
5. Se o guia em PDF for anexado, corrigir o prazo antigo de 30/09 antes de disponibilizá-lo.
6. Aprovar o uso do relato institucional nessa página ou removê-lo.
7. Após autorização de publicação, configurar `SITE_URL` para o domínio final, revisar metadados e alterar `robots` em `src/app/layout.tsx`. O rascunho está com `noindex, nofollow`.

## GitHub e Vercel

O projeto tem repositório Git local na branch `main`, `.gitignore`, arquivo de dependências travadas e fluxo de verificação em `.github/workflows/ci.yml`. O fluxo gera os tipos de rotas, verifica TypeScript e compila a aplicação, sem implantar.

Repositório privado: https://github.com/jacksmarques105-JACK/nucleo-vertegra-imersao-2027. Código, imagens e guia de continuidade versionados na branch main. Na Vercel, somente após autorização de publicação, importe o repositório com o preset Next.js, Node.js 24 e os comandos padrão. Configure SITE_URL antes do build de produção. A importação pode iniciar uma publicação: não foi executada.


Atualização visual: logo original do perfil @nucleovertegra aplicada ao topo e rodapé, comunidade identificada como organizadora e Imersão de Planejamento 2027 promovida a título principal. Logo do Instagram disponível em resolução de 150 px; não foi redesenhada. Data preservada para revisão posterior.


Fotografias ilustrativas em preto e branco: Maximilian Bungart (https://unsplash.com/photos/42LbpM1UnI4) e Jason Leung (https://unsplash.com/photos/f--LkGoq3t8), Unsplash. Não representam o local confirmado da imersão. Ícone original do Notion obtido em https://www.notion.com/front-static/shared/logos/block-sticker.svg. Notion e seu logotipo são marcas da Notion Labs, Inc.; o uso identifica a ferramenta, sem indicar parceria.

Figura conceitual original: direcao-antes-da-velocidade.svg, desenhada em vetor para a seção “Antes de acelerar, escolha para onde”. Substitui a fotografia dessa seção; o fundo fotográfico de “Quem conecta esse encontro” permanece. A composição usa ponto de partida, nó de decisão, caminhos alternativos e destino, inspirada nos princípios de orientação e pontos de decisão (https://rationale.csail.mit.edu/pubs/mfoltz/mfoltz-thesis/node8.html) e em metáforas visuais com contexto (https://www.nngroup.com/articles/designing-effective-infographics/). Trata-se de uma proposta editorial, sem dados estatísticos ou promessa de resultados.

Revisão seguinte: o infográfico saiu da página e foi substituído por uma bússola decorativa, recortada no canto superior esquerdo da seção, atrás do texto. A agulha oscila suavemente em um ciclo de 14 segundos; permanece estática quando a preferência reduzir movimento está ativa. A arte da capa passou de 20/27 para 09/JAN. Conferência local: TypeScript aprovado e sem rolagem lateral em 375 px. O navegador de revisão estava com reduzir movimento ativo, confirmando a alternativa estática.

Ajuste de movimento solicitado expressamente: bússola com arco de 60 graus e ciclo de 22 segundos, ativo também na prévia que tinha redução de movimento. Movimento confirmado por duas leituras distintas da transformação no navegador. Data 09/JAN centralizada novamente, com espaçamento entre os algarismos e o mês mais próximo. Conferida largura de 375 px sem rolagem lateral.

Experimento do hero: composição vetorial original hero-nucleo-conexoes.svg. Três formas orgânicas translúcidas convergem para um centro comum, com linhas sutis conectando pontos externos ao núcleo. Mantidas data e tipografia. Versão anterior preservada em work/hero-antes-nucleo na pasta desta conversa. TypeScript e conferência visual aprovados; sem rolagem lateral em 375 px.

Revisão do hero inspirada em lava lamp: restaurado o fundo de folha original e adicionadas seis massas orgânicas animadas, com filtro de fusão que conecta e separa os contornos. Não há representação de luminária ou efeito luminoso. As formas usam os tons verdes da marca e mantêm 09/JAN fixo em primeiro plano. Movimento conferido no navegador e recorte de 375 px sem rolagem lateral. TypeScript aprovado.

Entradas suaves ao rolar: ScrollReveal usa IntersectionObserver e a API nativa de animações, sem biblioteca adicional. Textos e blocos selecionados aparecem uma vez, com 12 px de deslocamento, 700 ms e intervalos de 60 ms. Em reduzir movimento, permanece apenas uma entrada de opacidade de 400 ms. O conteúdo já vem renderizado e legível sem JavaScript; foco de teclado revela imediatamente o bloco. Verificados salto para inscrição, leitura após as entradas, console sem erros e largura de 375 px sem rolagem lateral.

Refinamento das entradas: títulos usam revelação por máscara (1150 ms), textos opacidade (1200 ms), capa aproximação leve (1500 ms), conexões rotação discreta (1450 ms), cards aproximação (1250 ms) e depoimento entrada lateral curta (1300 ms). Intervalos de 80 ms. Ícones dos temas respondem ao mouse e respostas do FAQ entram com opacidade. Sem animações repetidas ao voltar na rolagem. O parâmetro local ?motion=full permite avaliar o conjunto completo sem alterar preferências do sistema; o acesso normal respeita reduzir movimento. TypeScript e build aprovados, sem erros no console e sem rolagem lateral em 375 px.
