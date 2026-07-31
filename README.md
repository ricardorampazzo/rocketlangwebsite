# Language Learning Guide 

Site editorial independente em inglês sobre métodos, cursos e plataformas de aprendizado de idiomas online. O projeto foi criado para avaliação inicial no processo de afiliados da Rocket Languages, sem afirmar parceria, aprovação ou relação oficial.

## Tecnologias

- Next.js com App Router
- TypeScript
- Tailwind CSS
- Server Components por padrão
- Componentes client somente para menu mobile, consentimento, contato via mailto e rastreamento opcional
- Pré-renderização estática automática das páginas informativas pelo Next.js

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
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha apenas o que estiver confirmado.

```env
NEXT_PUBLIC_SITE_NAME="Language Learning Guide"
NEXT_PUBLIC_SITE_URL="https://example.com"
NEXT_PUBLIC_CONTACT_EMAIL=""
NEXT_PUBLIC_AFFILIATE_MODE=false
NEXT_PUBLIC_ROCKET_OFFICIAL_URL=https://www.rocketlanguages.com/
NEXT_PUBLIC_ROCKET_PRICING_URL=https://www.rocketlanguages.com/pricing
NEXT_PUBLIC_ROCKET_FREE_TRIAL_URL=https://www.rocketlanguages.com/
NEXT_PUBLIC_ROCKET_AFFILIATE_URL=
NEXT_PUBLIC_GA_ID=""
NEXT_PUBLIC_GTM_ID=""
```

O modo inicial deve permanecer:

```env
NEXT_PUBLIC_AFFILIATE_MODE=false
```

## Estrutura

```text
src/
  app/                 rotas, páginas, sitemap, robots e 404
  components/          componentes reutilizáveis
  config/              nome do site, URLs, modo afiliado e metadados
  content/             conteúdo editorial centralizado
  lib/                 helpers de metadata e UTM
  types/               tipos compartilhados
public/                imagem autoral usada no hero
```

## Edição de conteúdo

- Conteúdo geral da home: `src/content/home.ts`
- Guia de aprendizado online: `src/content/learning-guide.ts`
- Dados da Rocket Languages: `src/content/rocket-languages.ts`
- Políticas e critérios editoriais: `src/content/legal.ts`

Não inclua preços, idiomas disponíveis, recursos, datas ou políticas sem fonte verificável. Quando um dado não estiver confirmado, deixe o campo vazio para que o site use a mensagem segura.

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
- `NEXT_PUBLIC_ROCKET_AFFILIATE_URL`: URL aprovada usada quando o modo afiliado estiver ativo.

Não altere páginas manualmente para trocar o destino dos CTAs.

## Ativação do modo afiliado

Depois da aprovação humana:

```env
NEXT_PUBLIC_AFFILIATE_MODE=true
NEXT_PUBLIC_ROCKET_AFFILIATE_URL="https://link-aprovado.example"
```

O componente `RocketCta` passa a usar `rel="sponsored nofollow noopener"` e o disclosure aparece próximo aos CTAs.

## Analytics

Analytics é opcional:

- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_GTM_ID`

Se ambos estiverem vazios, nenhum script é carregado. Se algum estiver configurado, o banner de consentimento aparece e os scripts só carregam após aceite. O evento de clique externo é `outbound_provider_click`.

## Deploy na Vercel

1. Configure as variáveis no painel da Vercel.
2. Confirme que `NEXT_PUBLIC_AFFILIATE_MODE=false` antes da avaliação.
3. Rode `npm run lint` e `npm run build`.
4. Publique com HTTPS.
5. Teste as rotas principais e políticas.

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
- Configurar rastreamento, se necessário.
- Confirmar regras de Google Ads.
- Confirmar brand bidding.
- Confirmar países autorizados.
- Enviar versão final para revisão, se solicitado.
- Iniciar publicidade somente depois da aprovação.

## Revisão jurídica

As páginas legais são textos operacionais coerentes com a implementação atual, mas não substituem revisão jurídica. Faça revisão legal antes da publicação definitiva, especialmente se houver analytics, tráfego pago, coleta de contatos ou links de afiliado.
