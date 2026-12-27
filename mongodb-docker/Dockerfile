FROM ubuntu:24.04

WORKDIR /app

RUN apt update && \
    apt install -y gnupg wget && \
    wget -qO /tmp/mongodb-server-8.0.asc https://pgp.mongodb.com/server-8.0.asc && \
    gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor /tmp/mongodb-server-8.0.asc && \
    echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu noble/mongodb-org/8.0 multiverse" \
    > /etc/apt/sources.list.d/mongodb-org-8.0.list && \
    apt update && \
    apt install -y mongodb-org && \
    rm -rf /tmp/mongodb-server-8.0.asc \
    /var/lib/apt/lists/* \
    /var/cache/apt/archives/*

EXPOSE 27017
VOLUME ["/var/lib/mongodb"]
USER mongodb
CMD ["mongod", "--bind_ip_all"]
