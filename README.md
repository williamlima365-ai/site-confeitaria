# Doce Atelier — Site da Confeitaria

Site institucional + vitrine de produtos para uma confeitaria artesanal premium.
Feito em **Next.js (App Router) + TypeScript + Tailwind CSS**, com pedidos via **WhatsApp**.

> Identidade visual inspirada na Lindt: muito espaço em branco, tipografia
> serifada elegante, fotos como protagonistas e dourado usado com parcimônia.

---

## 🚀 Como rodar

Pré-requisitos: **Node.js 18+** instalado.

```bash
# 1. Instalar as dependências
npm install

# 2. Rodar em modo de desenvolvimento
npm run dev
```

Abra **http://localhost:3000** no navegador.

Outros comandos:

```bash
npm run build   # gera a versão de produção
npm run start   # roda a versão de produção (após o build)
npm run lint    # verifica o código
```

---

## ✏️ Onde editar (para quem NÃO é técnico)

Quase tudo o que você precisa trocar está em **2 arquivos**:

### 1. Dados da marca, WhatsApp e contato
📄 `lib/site-config.ts`

Abra esse arquivo para trocar:
- **Nome da marca** (`name`)
- **Número do WhatsApp** (`whatsapp`) — para onde vão TODOS os pedidos
  - Formato: país + DDD + número, só números. Ex.: `5511999999999`
- E-mail, telefone, endereço, horário
- Links das redes sociais (Instagram, Facebook)

### 2. Produtos do catálogo
📄 `data/products.ts`

Aqui ficam os produtos (nome, descrição, preço, categoria, opções e imagem).
Para **adicionar** um produto, copie um bloco existente e altere os campos.
Para marcar como destaque na Home, use `featured: true`.

---

## 🖼️ Como trocar as imagens pelas fotos reais

As imagens atuais são **placeholders** (geradas em placehold.co). Para usar fotos reais:

1. Coloque as fotos na pasta `public/images/` (crie-a se não existir).
   Ex.: `public/images/produtos/bolo-chocolate.jpg`
2. No arquivo onde a imagem aparece, troque o endereço da imagem para o caminho local.
   Ex.: de `https://placehold.co/...` para `/images/produtos/bolo-chocolate.jpg`

Onde estão as principais imagens:
- **Produtos:** campo `image` em `data/products.ts`
- **Banner da Home (Hero):** `components/sections/hero.tsx`
- **Foto "Nossa história":** `components/sections/story.tsx` e `app/sobre/page.tsx`
- **Galeria do Instagram:** `components/sections/instagram-gallery.tsx`
- **Capas das coleções:** `data/products.ts` (campo `image` em `categories`)

---

## 🎨 Como mudar as cores (identidade visual)

As cores ficam centralizadas em **`app/globals.css`**, no bloco `:root`.
Troque os valores e o site inteiro se atualiza:

| Token             | Cor             | Uso                          |
|-------------------|-----------------|------------------------------|
| `--cream`         | `#FAF6F0`       | Fundo principal (marfim)     |
| `--chocolate`     | `#3A2419`       | Texto principal              |
| `--chocolate-dark`| `#2A1A12`       | Rodapé / seções de contraste |
| `--gold`          | `#B08D57`       | Acento dourado premium       |
| `--gold-light`    | `#C9A86A`       | Dourado claro                |
| `--sand`          | `#EDE3D7`       | Bege de apoio                |

As fontes (títulos serifados + corpo) ficam em `app/layout.tsx`.

---

## 📁 Estrutura de pastas

```
app/
  layout.tsx            # Layout raiz: fontes, header, footer, SEO base
  page.tsx              # Home (monta as seções)
  produtos/
    page.tsx            # Catálogo com filtro por categoria
    [slug]/page.tsx     # Página de cada produto
  sobre/page.tsx        # Nossa história
  contato/page.tsx      # Contato / encomendas
  globals.css           # Tokens de cor e estilos globais
  sitemap.ts / robots.ts# SEO

components/
  layout/               # Header e Footer
  sections/             # Seções da Home (hero, coleções, depoimentos...)
  products/             # Card, grade, filtro e bloco de pedido
  ui/                   # Componentes base (button, card, input, textarea)
  motion/               # Animações sutis (Framer Motion)
  contact-form.tsx      # Formulário de contato
  section-heading.tsx   # Título de seção padronizado

data/
  products.ts           # ✏️ Produtos e categorias

lib/
  site-config.ts        # ✏️ Marca, WhatsApp e contato
  whatsapp.ts           # Geração dos links de WhatsApp
  utils.ts              # Utilitários (classes, preço em R$)
```

---

## 💬 Como funcionam os pedidos (WhatsApp)

Não há carrinho/pagamento nesta versão. Cada produto e cada CTA principal abrem o
WhatsApp com uma mensagem já preenchida, usando o número de `lib/site-config.ts`.
Na página do produto, as opções escolhidas (tamanho/sabor) entram na mensagem.

> Quer evoluir para uma loja com **carrinho e pagamento** (Stripe, Mercado Pago)?
> É possível — basta pedir que adaptamos o projeto.

---

## ♿ Qualidade

- Responsivo (mobile-first)
- Acessível: HTML semântico, `alt` nas imagens, foco visível, contraste adequado
- Performance: `next/image`, lazy loading e fontes otimizadas com `next/font`
- SEO: metadata por página, Open Graph, sitemap e robots
