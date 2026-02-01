FROM nginx:alpine

# Supprimer la configuration par defaut

RUN rm -rf /usr/share/nginx/html/*

# On copie tout le front (HTML/CSS/JS)
COPY . /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
