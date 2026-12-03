# Retomar o projeto

## Projeto

Landing page da Imersão de Planejamento 2027, organizada pela **comunidade Núcleo Vértegra**. Código em Next.js, React, TypeScript e Tailwind. Identidade de referência: https://www.instagram.com/nucleovertegra/.

## Abrir novamente

Na pasta do projeto, com Node.js 24:

```sh
npm ci
npm run dev
```

Abra o endereço local mostrado no terminal. Para avaliar todos os efeitos de entrada, use `http://127.0.0.1:3000/?motion=full`. O acesso normal respeita a preferência de reduzir movimento.

Ao desligar o computador, a prévia local deixa de responder. Isso não apaga os arquivos. Depois de clonar em outro computador, os comandos acima recriam o ambiente.

## Estado visual aprovado até aqui

- Logo original do Núcleo, em vez da marca institucional da consultoria.
- “Imersão de Planejamento 2027” como título principal; “Seu próximo ano merece direção. E boas conexões.” como subtítulo.
- Capa com **09 / JAN**, textura original de folha e formas fluidas inspiradas em lava lamp, que se unem e se separam atrás da data.
- Bússola discreta recortada no canto esquerdo da seção “Antes de acelerar, escolha para onde”, com agulha em movimento suave e amplo.
- Fundo fotográfico em preto e branco em “Quem conecta esse encontro”.
- Ícone original do Notion.
- Entradas diferentes por tipo de elemento, com ritmo lento e suave; versão completa de avaliação via `?motion=full`.
- Na proposta do encontro: parágrafo à esquerda e título à direita. O bloco “Entre entregas…” até “começar com intenção” está na mesma coluna e largura do título seguinte.

## Inscrição e pendências

O botão “Quero me inscrever” abre o WhatsApp +55 24 99857-2121, sem escrever WhatsApp no botão. A equipe envia por lá o link de pagamento e as orientações de acesso. A página não processa pagamentos.

Dados usados: R$ 297, até 13 participantes, Niterói e data prevista de 09/01/2027. Confirmar endereço, horário, programação final, condições comerciais e entrega do blueprint no Notion antes de lançar. A agenda `/calendario` também apresenta o workshop de PGRS em preparação.

**Não publicar, conectar implantação automática ou alterar o site institucional sem autorização.** O pedido atual de GitHub é para guardar o código, não para publicar o site.

## Verificações

TypeScript e build de produção aprovados na última revisão de animações. Alterações seguintes de alinhamento foram conferidas no navegador. Prévia verificada em desktop e 375 px. Não houve teste de pagamento ou publicação na Vercel.

## Arquivos principais

- `src/app/page.tsx`: estrutura e textos.
- `src/app/globals.css`: identidade, composição e animações contínuas.
- `src/components/scroll-reveal.tsx`: entradas ao rolar.
- `src/components/lava-background.tsx`: formas fluidas do hero.
- `src/components/compass-background.tsx`: bússola.
- `src/lib/content.ts`: dados do evento, agenda, FAQ e WhatsApp.
- `public/brand/`: logos, imagens e figuras utilizadas e versões anteriores.

Não é necessário guardar `node_modules` ou `.next` no GitHub: eles são recriados com a instalação e a compilação. Arquivos `.env` com configurações particulares continuam ignorados.

## Cópia no GitHub

Repositório privado: https://github.com/jacksmarques105-JACK/nucleo-vertegra-imersao-2027

Branch de trabalho: main. Para retomar em outro computador, clone o repositório com a conta autorizada do GitHub e siga os comandos de instalação acima. A cópia remota contém o código e os arquivos do projeto; a prévia continua local e o site não foi publicado.
