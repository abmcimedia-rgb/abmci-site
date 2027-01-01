import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serveur autonome : image Docker légère pour le déploiement sur le VPS (Coolify).
  output: "standalone",
  // Les contenus sont lus sur disque au rendu : ils doivent suivre le serveur autonome.
  outputFileTracingIncludes: {
    "/": ["./content/**/*"],
  },
  images: {
    // Miniatures des vidéos YouTube.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
};

export default nextConfig;
