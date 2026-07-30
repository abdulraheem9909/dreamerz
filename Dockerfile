FROM node:16-alpine3.14 as  react_build 

WORKDIR /app

COPY . /app/ 

RUN npm i && npm run build 
#prepare nginx
FROM nginx

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=react_build /app/build /usr/share/nginx/html


#fire up nginx
EXPOSE 80 
CMD ["nginx","-g","daemon off;"]



