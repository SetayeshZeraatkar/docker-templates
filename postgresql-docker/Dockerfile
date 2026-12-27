FROM ubuntu:24.04
WORKDIR /app
RUN apt update && apt install -y postgresql && rm -rf /var/cache/apt/archives/* /var/lib/apt/lists/*
EXPOSE 5432
USER postgres
VOLUME ["/var/lib/postgresql/16/main"]
CMD ["/usr/lib/postgresql/16/bin/postgres", "-D", "/var/lib/postgresql/16/main", "-c", "config_file=/etc/postgresql/16/main/postgresql.conf"]

