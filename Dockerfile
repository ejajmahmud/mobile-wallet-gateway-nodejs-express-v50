# Production Container Specification for mobile-wallet-gateway-nodejs-express-v50
FROM alpine:3.19
RUN apk add --no-cache bash curl
WORKDIR /app
COPY . /app
EXPOSE 8080
CMD ["echo", "mobile-wallet-gateway-nodejs-express-v50 container environment ready."]
