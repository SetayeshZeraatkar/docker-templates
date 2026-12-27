FROM ubuntu:24.04
WORKDIR /app

RUN apt update && \
    apt install -y wget gnupg openjdk-17-jre-headless && \
    mkdir -p /etc/apt/keyrings && \
    wget -qO /etc/apt/keyrings/apache-cassandra.asc https://downloads.apache.org/cassandra/KEYS && \
    echo "deb [signed-by=/etc/apt/keyrings/apache-cassandra.asc] https://debian.cassandra.apache.org 50x main" \
    > /etc/apt/sources.list.d/cassandra.sources.list && \
    apt update && \
    apt install -y cassandra && \
    rm -rf /var/lib/apt/lists/* /var/cache/apt/archives/*

EXPOSE 9042
VOLUME ["/var/lib/cassandra"]
RUN chown -R cassandra:cassandra /var/lib/cassandra
USER cassandra
CMD ["cassandra", "-f"]

