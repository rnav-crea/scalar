# Samajh is a static frontend, so the image only needs Nginx and the src files.
FROM nginx:alpine

# Copy the site into Nginx's default web root.
COPY src/ /usr/share/nginx/html/

# Nginx listens on port 80 inside the container.
EXPOSE 80

# Nginx's default entrypoint starts the server in the foreground.
