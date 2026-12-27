FROM ubuntu:24.04
WORKDIR /app
RUN apt update && apt install -y redis-server && rm -rf /var/lib/apt/lists/* /var/cache/apt/archives/*
EXPOSE 6379
VOLUME ["/var/lib/redis"]
USER redis
CMD ["redis-server", "--protected-mode", "no"]

