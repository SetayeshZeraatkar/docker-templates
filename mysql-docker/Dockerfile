FROM ubuntu:24.04
WORKDIR /app
RUN apt update && apt install -y mysql-server && rm -rf /var/cache/apt/achives/* /var/lib/apt/lists/*
EXPOSE 3306
VOLUME ["/va/lib/mysql"]
USER mysql
CMD ["mysqld", "--console"]


