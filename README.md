# Language Learning Guide 

Site editorial independente em inglês sobre métodos, cursos e plataformas de aprendizado de idiomas online. O projeto foi criado para avaliação inicial no processo de afiliados da Rocket Languages, sem afirmar parceria, aprovação ou relação oficial.

## Tecnologias

- Next.js com App Router
- TypeScript
- Tailwind CSS
- Server Components por padrão
- Componentes client somente para menu mobile, consentimento, contato via mailto e rastreamento opcional
- Export estático do Next.js (`output: "export"`): todas as páginas viram HTML em `out/`
- Hospedagem: Cloudflare Workers (Static Assets), sem OpenNext; só `/videos/*` passa por um Worker pequeno

## Instalação

```bash
npm install
```

## Execução local

```bash
npm run dev
```

## Validação

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` gera `public/_headers` e depois o site estático em `out/`. `npm run preview` faz o build e serve `out/` com o `wrangler dev`, do mesmo jeito que a Cloudflare serve em produção (cabeçalhos, 404 e URLs sem `.html`).

## Variáveis de ambiente

- `.env.production` (versionado): valores de produção, usados por todo `next build`, inclusive o da Cloudflare. Todas as variáveis são `NEXT_PUBLIC_*`, ficam embutidas nas páginas e são visíveis no código-fonte; nunca coloque segredo nesse arquivo.
- `.env.local` (não versionado): sobrepõe o `.env.production` na sua máquina. Para desenvolvimento, copie `.env.example` para `.env.local` e preencha só o que estiver confirmado.

```env
NEXT_PUBLIC_SITE_NAME="Language Learning Guide"
NEXT_PUBLIC_SITE_URL="https://example.com"
NEXT_PUBLIC_CONTACT_EMAIL=""
NEXT_PUBLIC_AFFILIATE_MODE=false
NEXT_PUBLIC_ROCKET_OFFICIAL_URL=https://www.rocketlanguages.com/
NEXT_PUBLIC_ROCKET_PRICING_URL=https://www.rocketlanguages.com/pricing
NEXT_PUBLIC_ROCKET_FREE_TRIAL_URL=https://www.rocketlanguages.com/
NEXT_PUBLIC_ROCKET_AFFILIATE_URL=
NEXT_PUBLIC_ROCKET_AFFILIATE_URL_SPANISH=
NEXT_PUBLIC_ROCKET_AFFILIATE_URL_FRENCH=
NEXT_PUBLIC_ROCKET_AFFILIATE_URL_GERMAN=
NEXT_PUBLIC_GA_ID=""
NEXT_PUBLIC_GTM_ID=""
NEXT_PUBLIC_GOOGLE_ADS_ID=""
NEXT_PUBLIC_GOOGLE_ADS_CTA_LABEL=""
```

Em desenvolvimento, sem `.env.local`, o modo afiliado fica desligado (`NEXT_PUBLIC_AFFILIATE_MODE=false`). Em produção ele está ligado no `.env.production`.

## Estrutura

```text
src/
  app/                 rotas, páginas, sitemap, robots e 404
  app/[slug]/          rota dos guias (/learn-*) e das presells de anúncio (/try-*)
  components/          componentes reutilizáveis
  config/              nome do site, URLs, modo afiliado e metadados
  content/             conteúdo editorial centralizado
  content/languages/   conteúdo das landing pages por idioma
  lib/                 helpers de metadata, UTM, campanha (tid) e Google tag
  types/               tipos compartilhados
public/                imagem autoral usada no hero
```

## Edição de conteúdo

- Home (hub com os guias por idioma): `src/content/home.ts`
- Guia de aprendizado online: `src/content/learning-guide.ts`
- Dados da Rocket Languages: `src/content/rocket-languages.ts`
- Políticas e critérios editoriais: `src/content/legal.ts`
- Landing pages por idioma: `src/content/languages/<idioma>.ts`

Não inclua preços, idiomas disponíveis, recursos, datas ou políticas sem fonte verificável. Quando um dado não estiver confirmado, deixe o campo vazio para que o site use a mensagem segura.

## Landing pages por idioma (tráfego pago)

As rotas `/learn-spanish` e `/learn-french` são geradas a partir de `src/content/languages`. O template é `src/components/LanguageLandingPage.tsx` e a rota é `src/app/[slug]/page.tsx`; nenhum dos dois tem texto específico de idioma.

- `shared.ts`: textos comuns a todos os idiomas (comparação dos caminhos, fatos comuns do curso, FAQ) e a função `buildLanguagePage`.
- `spanish.ts` / `french.ts`: somente o que muda por idioma (título, nota, vozes, avaliação, pacotes e preços), com a data de verificação.
- `index.ts`: lista `languagePages`. Menu ("Languages"), sitemap, metadados e a rota saem dessa lista.

Para adicionar alemão:

1. Copie `spanish.ts` para `german.ts` e troque os dados pelos verificados na página oficial do Rocket German (`language: "german"`, `path: "/learn-german"`, rótulos `Start the Free German Lessons` e `See Rocket German Levels and Pricing`, que já estão em `allowedCtaLabels`).
2. Importe em `index.ts` e inclua na lista `languagePages`.
3. Abra e confira as duas URLs oficiais de alemão em `languageLinks` (`src/config/rocket.ts`); elas seguem o padrão das outras e ainda não foram verificadas.

Um número não confirmado deve ficar como string vazia: a tabela mostra "See the official page" no lugar.

### Vídeo e prints

Os arquivos ficam em `public/videos` e `public/screenshots` e não devem ser editados, recomprimidos nem renomeados. Cada arquivo de idioma tem um bloco `media`:

- `video`: `src`, `poster`, `caption`, largura, altura e `duration` (duração real do arquivo, em ISO 8601). Usado no `CourseTourVideo` e no JSON-LD `VideoObject`.
- `video.startAt`: segundo em que começam as telas do curso (hoje `4` nos dois idiomas). Os arquivos abrem com um card de título de 0 a 3 s, que some até 3,75 s; o player começa em `startAt` (fragmento `#t=4` nas fontes) e o loop volta para `startAt`, não para 0. Os arquivos não são cortados. Sem `startAt`, toca do 0 com o `loop` nativo.
- `shareImage`: imagem de compartilhamento (`og:image`) do guia e da presell do idioma, JPEG 1200x630.

As capas dos vídeos (`public/videos/rocket-<idioma>-tour-poster.webp`, 1280x720) e as imagens de compartilhamento (`public/og/learn-<idioma>.jpg`, 1200x630) são geradas a partir do print de Role Playing de cada idioma, centralizado sobre o fundo `#003049`, sem corte e sem nada desenhado por cima:

```bash
npm run posters
```

O script (`scripts/make-video-posters.mjs`, com `sharp`) não roda no build; as imagens geradas vão no commit. A imagem de compartilhamento padrão do site é `public/og-image.jpg` (1200x630), definida em `siteConfig.shareImage`.
- `levelsImage`: print dos níveis, ao lado da tabela de preços.
- `dashboardImage`: print do painel, na seção "How the Course Is Organized".
- `features`: cards de "What the course includes", na ordem em que aparecem. A descrição só pode repetir fatos já verificados.

`width` e `height` são o tamanho real de cada arquivo. Ao trocar um print, leia o tamanho do arquivo novo; não estime.

O vídeo toca sozinho, sem som e em loop, só enquanto está na tela. Com "reduzir movimento" ligado no sistema, ele não começa sozinho: aparece o poster com um botão de play. Os controles nativos aparecem depois do primeiro clique. Clicar num print abre a imagem ampliada num `<dialog>` (fecha com Esc, com o botão Close ou clicando fora).

`firstImpressions` fica vazio por padrão e a seção não aparece. Quando preenchido (parágrafos separados por linha em branco), vira a seção "First Impressions From the Site Owner", com o aviso de que é opinião pessoal.

O botão secundário do hero ("See Rocket ... Levels and Pricing") é uma âncora para a tabela de níveis e preços da própria página.

O link de afiliado da ClickBank abre a **página inicial** da Rocket Languages, não o curso do idioma. O texto ao lado dos botões (`hero.destinationNote`) diz isso ("Opens the Rocket Languages website. Choose Spanish there…"); nenhum texto pode prometer que o clique leva direto ao curso.

Estrutura da página, pensada para o celular:

- Hero com "Updated <mês> <ano> · Independent guide" abaixo do H1 (calculado a partir de `verifiedAt`).
- "In short": para quem é, teste grátis e preço inicial (lido do primeiro pacote), com âncoras para Prices, Who it suits e FAQ.
- Comparação dos quatro caminhos em tabela (✓ / ~ / ✗); no celular a tabela rola de lado dentro do próprio bloco. Os prós e contras completos ficam num `<details>` fechado.
- "Why a structured course": primeiro parágrafo e os três cards visíveis, o resto num "Read more". O aviso de que nenhum curso garante fluência continua visível.
- "How the Course Is Organized" vem depois da tabela de preços, para os preços começarem antes da metade da página no celular.
- Barra fixa no celular (`StickyCta`, < 768 px): aparece quando o botão do hero sai da tela, some quando o CTA final aparece, espera o banner de cookies ser respondido e pode ser fechada (fica fechada na sessão). O link sai com `ad=sticky`.
- Vídeo: `preload="none"` e play só quando entra na tela; no celular usa `media.video.mobileSrc` (854x480), no desktop o arquivo completo.
- Perto dos botões fica só a linha curta de afiliado; o aviso completo de site independente e o disclosure completo ficam no fim da página e no rodapé. Só o botão "Start the Free ... Lessons" sai do site, porque o link de afiliado leva ao cadastro do teste grátis.

## Adição de fontes

Adicione fontes em `src/content/rocket-languages.ts` usando:

```ts
{
  title: "Source title",
  url: "https://example.com",
  verifiedAt: "2026-07-30",
  supports: ["Specific claim supported by this source"]
}
```

Cada afirmação específica deve estar associada a uma fonte, uma URL pública, uma data de verificação e a lista de pontos sustentados.

## Troca de links

Configure os links apenas por variáveis:

- `NEXT_PUBLIC_ROCKET_OFFICIAL_URL`: URL oficial usada para links gerais no modo de avaliação.
- `NEXT_PUBLIC_ROCKET_PRICING_URL`: URL oficial usada nos CTAs de cursos e preços.
- `NEXT_PUBLIC_ROCKET_FREE_TRIAL_URL`: URL oficial usada nos CTAs de free trial.
- `NEXT_PUBLIC_ROCKET_AFFILIATE_URL`: link de afiliado genérico, usado quando o modo afiliado estiver ativo. É o fallback quando o idioma não tem link próprio.
- `NEXT_PUBLIC_ROCKET_AFFILIATE_URL_SPANISH`, `NEXT_PUBLIC_ROCKET_AFFILIATE_URL_FRENCH`, `NEXT_PUBLIC_ROCKET_AFFILIATE_URL_GERMAN`: link de afiliado (hoplink da ClickBank) de cada idioma, usado nas landing pages daquele idioma.

Não altere páginas manualmente para trocar o destino dos CTAs.

`getRocketUrl(variant, language?)` escolhe o destino: link do idioma, senão o genérico, senão a página oficial. O CTA da política de reembolso sempre abre a política oficial, nunca o link de afiliado.

## Presells de anúncio (`/try-spanish`, `/try-french`)

Páginas curtas só para quem chega pelo Google Ads, para testar contra os guias longos. Usam a mesma rota dinâmica dos guias (`src/app/[slug]/page.tsx`), o template `src/components/PresellPage.tsx` e o conteúdo de `src/content/presell/<idioma>.ts`.

- Todos os fatos (preço inicial, teste grátis, formato das aulas, respostas do FAQ) vêm do guia do mesmo idioma, que guarda os dados verificados e as fontes. O arquivo da presell só define rota, rótulo do botão, title/description e quais prints usar.
- `noindex, follow`, fora do `sitemap.xml` e fora do menu. O cabeçalho mostra só o logo (o menu some em qualquer caminho que comece com `/try-`); o rodapé continua completo.
- Os links de afiliado saem com `creative=try-<idioma>` e `ad=hero`, `steps`, `final` ou `sticky`, além de `tid`, `traffic_source`, `campaign` e `extclid`.
- Para adicionar alemão: crie `src/content/presell/german.ts` (copie o de espanhol) depois que o guia `/learn-german` existir, e inclua em `src/content/presell/index.ts`.

## Rastreio da ClickBank (`tid` e parâmetros de afiliado)

Com o modo afiliado ativo, todo link de afiliado sai com o parâmetro `tid`, que aparece nos relatórios de vendas da ClickBank. O formato é `<idioma><país><campanha>`, só letras e números, no máximo 24 caracteres:

- idioma: `es`, `fr` ou `de`, conforme a landing page (vazio nas páginas genéricas);
- país: parâmetro `cc` da URL de entrada, duas letras, sempre em maiúsculas;
- campanha: parâmetro `cmp` da URL de entrada, sempre em minúsculas.

Exemplo: o anúncio aponta para `/learn-spanish?cc=CA&cmp=best` e o botão sai com `tid=esCAbest`. Sem `cc` e `cmp`, o `tid` é só `es`.

Além do `tid`, o link leva os parâmetros de afiliado da ClickBank ([Affiliate Tracking Parameters](https://support.clickbank.com/en/articles/10535262-affiliate-tracking-parameters)), que aparecem nos relatórios Sales Analytics e Transaction Detail. Cada um só vai quando tem valor:

| Parâmetro | De onde vem |
|---|---|
| `traffic_source` | `utm_source` da URL de entrada; sem ele, `googleAds` quando a visita veio com um ID de clique do Google |
| `campaign` | `cmp` da URL de entrada; sem ele, `utm_campaign` |
| `creative` | página do botão (tabela abaixo) |
| `ad` | posição do botão na página (tabela abaixo) |

Todo link de afiliado leva `creative` e `ad`: os dois são props obrigatórias do `RocketCta`, então o TypeScript não deixa criar um botão sem eles.

| Página | `creative` | `ad` |
|---|---|---|
| `/learn-spanish`, `/learn-french` | `guide-spanish`, `guide-french` | `hero` (topo), `mid` (seção de níveis e preços), `final` (seção final), `sticky` (barra fixa do celular) |
| `/try-spanish`, `/try-french` | `try-spanish`, `try-french` | `hero`, `steps` (passos do teste grátis), `final`, `sticky` |
| `/` (home) | `home` | `mid` (seção "About Rocket Languages"; a home não tem botão de afiliado no topo nem no fim) |
| `/rocket-languages-overview` (e `/rocket-languages-review`, que reaproveita a mesma página) | `rocket-languages-overview` | `hero` e `hero-pricing` (os dois botões do topo), `mid-free-trial` e `mid-pricing` (seções do meio), `final` |

O botão da política de reembolso não é link de afiliado e não leva esses parâmetros.
| `extclid` | ID de clique do Google Ads (`gclid`, ou `gbraid` / `wbraid`), que o Google adiciona sozinho com a marcação automática |

Os valores são limpos para os caracteres que a ClickBank aceita (letras, números, espaço, `_`, `-`, `+`) e cortados no tamanho máximo de cada parâmetro. Os dois parâmetros ficam no `sessionStorage` junto com os UTMs, então continuam valendo se a pessoa navegar para outra página antes de clicar. Se o link configurado já tiver um `tid`, ele é substituído.

## Conversão offline no Google Ads

As vendas da ClickBank voltam para o Google Ads como conversões offline, ligadas ao clique pelo `gclid` que o site envia no parâmetro `extclid`. O caminho atual é gratuito e manual: exportar da ClickBank, converter e subir um CSV.

1. **Criar a ação de conversão (uma vez).** No Google Ads, em Metas → Conversões → Nova ação de conversão → Importar → "Rastrear conversões de cliques" (importação de cliques). Nome **"ClickBank Sale"** (tem que ser idêntico ao do arquivo), categoria **Compra**, **valor variável** (vem do arquivo), contagem **Uma**, janela de conversão de **90 dias**. A **marcação automática** (auto-tagging) da conta precisa estar ligada em Configurações da conta; sem ela os anúncios não recebem `gclid` e não há o que casar.
2. **Exportar da ClickBank (uma vez por semana).** Nos relatórios de transações da ClickBank, exporte o período em CSV incluindo a coluna do parâmetro `extclid` (pode aparecer como "extclid" ou "Partner Click ID").
3. **Converter.**

   ```bash
   node scripts/clickbank-to-google-ads.mjs caminho/da/exportacao.csv
   ```

   O script acha as colunas pelo nome (data, tipo da transação, comissão do afiliado e `extclid`), usa só as **vendas** com `extclid` preenchido, ignora reembolsos, chargebacks, rebills e testes, remove duplicadas e grava `out-google-ads/offline-conversions-AAAA-MM-DD.csv`. No fim mostra quantas linhas leu, quantas vendas tinham e não tinham `gclid` e quantos reembolsos ignorou. Se a exportação não tiver a coluna do `extclid`, ele para e lista as colunas encontradas.

   O valor da conversão é a **comissão** do afiliado, em USD. O horário é convertido para `America/New_York`, o fuso declarado na primeira linha do arquivo. O script supõe que os horários da ClickBank estão no horário do Pacífico; se a sua exportação usar outro fuso, ajuste `CLICKBANK_TIMEZONE`.

   Variáveis opcionais: `GADS_CONVERSION_NAME` (padrão `ClickBank Sale`), `CLICKBANK_TIMEZONE` (padrão `America/Los_Angeles`), `GADS_TIMEZONE` (padrão `America/New_York`), `GADS_OUTPUT_DIR` (padrão `out-google-ads`).
4. **Subir no Google Ads.** Em Metas → Conversões → Uploads, envie o arquivo gerado. O Google só aceita cliques de até **90 dias** atrás, então suba pelo menos uma vez por semana.
5. **Nunca faça commit** da pasta `out-google-ads/`: os arquivos têm IDs de clique. Ela está no `.gitignore`.

Teste do script (usa o CSV fictício `scripts/fixtures/clickbank-sample.csv`, com `gclid` falsos):

```bash
npm test
```

**Plano B (não implementado):** se a exportação da ClickBank não trouxer o `extclid` por transação, o próximo passo é usar os **Postback Pixels** da ClickBank apontando para um endpoint próprio (por exemplo, um Worker na Cloudflare) que receba cada venda com o `extclid` e gere a conversão. Fica só documentado por enquanto.

## Ativação do modo afiliado

Depois da aprovação humana:

```env
NEXT_PUBLIC_AFFILIATE_MODE=true
NEXT_PUBLIC_ROCKET_AFFILIATE_URL="https://link-aprovado.example"
```

O componente `RocketCta` passa a usar `rel="sponsored nofollow noopener"` e o disclosure aparece próximo aos CTAs.

## Analytics

A **Cloudflare Web Analytics** está ligada no painel da Cloudflare: a própria Cloudflare insere o script `static.cloudflareinsights.com/beacon.min.js` nas páginas. Não usa cookies nem local storage, por isso roda sem o banner de consentimento. O CSP (`security-headers.mjs`) libera esse script e o envio para `cloudflareinsights.com`; sem isso o navegador bloqueia o beacon e nada é contado. A política de privacidade cita esse serviço.

O Google Analytics é opcional:

- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_GTM_ID`

Se ambos estiverem vazios, nenhum script do Google Analytics é carregado. Se algum estiver configurado, o banner de consentimento aparece e os scripts do Google só carregam após aceite. O evento de clique externo é `outbound_provider_click`, enviado ao GA depois do aceite.

## Google Ads

- `NEXT_PUBLIC_GOOGLE_ADS_ID`: ID da conta, no formato `AW-XXXXXXXXX`.
- `NEXT_PUBLIC_GOOGLE_ADS_CTA_LABEL`: rótulo da ação de conversão (a parte depois da barra em `AW-XXXXXXXXX/rotulo`).

Com o ID preenchido, o `gtag.js` carrega em todas as páginas já na entrada, com Google Consent Mode v2: `ad_storage`, `ad_user_data`, `ad_personalization` e `analytics_storage` começam como `denied` e passam a `granted` quando a pessoa aceita no banner (voltam a `denied` se ela rejeitar depois). Antes do aceite a tag só manda sinais sem cookies.

O clique em qualquer `RocketCta` dispara `gtag('event', 'conversion', { send_to: '<ADS_ID>/<LABEL>' })`, com ou sem aceite. A única exceção é o CTA da política de reembolso, que não é um clique de oferta. Sem o rótulo configurado, a tag carrega mas nenhuma conversão é enviada.

Os hosts do Google Ads estão liberados na Content-Security-Policy em `security-headers.mjs`.

## Deploy na Cloudflare

O site é publicado como conteúdo estático no Cloudflare Workers (Static Assets), no plano grátis. O único binding é o de `assets` (`ASSETS`).

Arquivos envolvidos:

- `wrangler.jsonc`: Worker `rocketlangwebsite`, servindo `./out`. `run_worker_first: ["/videos/*"]` manda só os vídeos para `worker/index.ts`; todo o resto é servido direto como arquivo estático, sem rodar código. `not_found_handling: "404-page"` devolve `out/404.html` com status 404; `html_handling: "auto-trailing-slash"` serve `/learn-spanish` a partir de `learn-spanish.html`.
- `worker/index.ts`: responde pedidos de intervalo de bytes (`Range`) dos vídeos com `206 Partial Content`. O Static Assets sempre devolve o arquivo inteiro com 200, e o Safari (inclusive qualquer navegador no iPhone) não toca MP4 sem 206. Como o `_headers` não vale para respostas geradas por Worker, ele aplica os mesmos cabeçalhos de `security-headers.mjs`. Só as requisições de `/videos/*` contam no limite de requisições de Worker do plano grátis.
- `security-headers.mjs`: fonte única dos cabeçalhos (CSP, segurança e cache). O `prebuild` (`scripts/write-headers.mjs`) gera `public/_headers` a partir dele; não edite o `_headers` à mão.
- `.env.production`: variáveis embutidas no build.
- `.node-version`: Node 22, a versão usada no build da Cloudflare.

### Publicação automática (Workers Builds)

A Cloudflare compila e publica a cada push no `main`. Configuração no painel (Worker `rocketlangwebsite` → Settings → Build):

- Build command: `npm run build` (opcional: o `wrangler.jsonc` já roda esse build antes de cada deploy e prévia; pode deixar vazio para não compilar duas vezes)
- Deploy command: `npx wrangler deploy`
- Preview command (PRs e outros branches): `npx wrangler preview`, que exige o bloco `"previews": {}` no `wrangler.jsonc` (já incluído)
- Branch de produção: `main`
- Root directory: vazio (raiz do repositório)

O nome do Worker no painel tem que ser igual ao `name` do `wrangler.jsonc`, senão o build falha.

### Domínio

Em Settings → Domains & Routes → Add → Custom Domain, adicione `languagecourseguide.com` e, se quiser que o `www` também funcione, `www.languagecourseguide.com`. A Cloudflare cria o DNS e o certificado. Um registro CNAME já existente no mesmo nome impede a criação; apague-o antes.

### Google Ads

Quando a campanha e a ação de conversão existirem, preencha `NEXT_PUBLIC_GOOGLE_ADS_ID` e `NEXT_PUBLIC_GOOGLE_ADS_CTA_LABEL` no `.env.production`, faça commit e push no `main`. A Cloudflare refaz o build com o ID embutido.

### Comandos locais

```bash
npm run build     # gera public/_headers e out/
npm run preview   # wrangler dev em http://localhost:8787 (faz o build antes, pelo wrangler.jsonc)
npm run deploy    # wrangler deploy (faz o build antes; normalmente não é necessário: o deploy é automático)
```

O `build.command` do `wrangler.jsonc` roda `npm run build` antes de qualquer `wrangler deploy`, `wrangler preview` ou `wrangler dev`. Isso garante a pasta `out/` mesmo quando o painel não roda o comando de build, como acontece nas prévias de pull request.

## Checklist pré-aprovação

- Site publicado com HTTPS.
- Domínio genérico configurado em `NEXT_PUBLIC_SITE_URL`.
- Nenhuma alegação de parceria.
- Modo afiliado desativado.
- About preenchido.
- Contato configurado.
- Políticas publicadas.
- Fontes revisadas.
- Nenhum dado inventado.
- Nenhum preço sem data de verificação.
- Nenhuma promessa de fluência.
- Funcionamento no celular.
- Build sem erros.
- Links testados.
- URL pronta para envio à Rocket Languages.

## Checklist pós-aprovação

- Inserir link aprovado.
- Ativar `NEXT_PUBLIC_AFFILIATE_MODE=true`.
- Revisar disclosure.
- Testar `rel="sponsored nofollow noopener"`.
- Testar link externo.
- Preencher os links de afiliado por idioma e conferir o `tid` no botão (`?cc=CA&cmp=test`).
- Configurar `NEXT_PUBLIC_GOOGLE_ADS_ID` e `NEXT_PUBLIC_GOOGLE_ADS_CTA_LABEL` no `.env.production` e conferir a conversão no Google Tag Assistant.
- Confirmar regras de Google Ads.
- Confirmar brand bidding.
- Confirmar países autorizados.
- Enviar versão final para revisão, se solicitado.
- Iniciar publicidade somente depois da aprovação.

## Revisão jurídica

As páginas legais são textos operacionais coerentes com a implementação atual, mas não substituem revisão jurídica. Faça revisão legal antes da publicação definitiva, especialmente se houver analytics, tráfego pago, coleta de contatos ou links de afiliado.
