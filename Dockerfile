# Use a small, official nginx image as the base
FROM nginx:alpine

# Remove the default nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy our app's static files into nginx's default serving directory
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY app.js /usr/share/nginx/html/

# nginx listens on port 80 by default
EXPOSE 80

# nginx:alpine already starts nginx automatically, so no CMD needed
