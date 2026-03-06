FROM node:20-alpine

RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    linux-headers \
    libx11-dev \
    libxext-dev \
    libxtst-dev \
    libxkbfile-dev

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD ["node", "src/index.js"]
