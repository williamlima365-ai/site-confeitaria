/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // placehold.co devolve SVG; liberamos SVG só para os placeholders.
    // Ao trocar pelas fotos reais (JPG/PNG locais), pode remover estas 2 linhas.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    // Domínios externos liberados para next/image.
    // placehold.co é usado apenas para imagens placeholder — troque pelas fotos reais
    // hospedando-as em /public/images e referenciando "/images/...".
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
