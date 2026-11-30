# AI Academy — свой сервер (сайт + API + SQLite) в контейнере. Стороннего ничего: только Node.js 22.
#   docker build -t ai-academy .   &&   docker run -p 8080:8080 -v aia-data:/data ai-academy
FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production PORT=8080 DATA_DIR=/data SITE_DIR=/app/site
# nodemailer нужен только для писем через SMTP; остальное — встроено в Node
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force
COPY server ./server
COPY site ./site
VOLUME /data
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
USER node
CMD ["node", "server/node.mjs"]
