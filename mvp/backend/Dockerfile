FROM node:20-alpine

# Dossier de travail dans le container
WORKDIR /usr/src/app

#Copier package.json en premier 
COPY package*.json ./
# Installer les dépendances
RUN npm install

# Copier tout le code backend
COPY . .

# Ton serveur écoute sur le port 5000
EXPOSE 5000

# Lancer app avec node 
CMD ["npm", "src/index.js"]