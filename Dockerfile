# Image de production du site abmci.com (Next.js, serveur autonome).
FROM node:22-alpine AS dependances
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:22-alpine AS construction
WORKDIR /app
# Adresse publique et indexation : lues à la construction (métadonnées, robots.txt, sitemap).
ARG SITE_URL=https://abmci.com
ARG SITE_INDEXABLE=false
ENV SITE_URL=$SITE_URL SITE_INDEXABLE=$SITE_INDEXABLE NEXT_TELEMETRY_DISABLED=1
COPY --from=dependances /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS execution
WORKDIR /app
ARG SITE_URL=https://abmci.com
ARG SITE_INDEXABLE=false
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 \
    SITE_URL=$SITE_URL SITE_INDEXABLE=$SITE_INDEXABLE
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
COPY --from=construction --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=construction --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=construction --chown=nextjs:nodejs /app/public ./public
# Les contenus sont relus à chaque régénération de la page (changement de mois).
COPY --from=construction --chown=nextjs:nodejs /app/content ./content
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
