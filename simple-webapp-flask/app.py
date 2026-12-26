import os
import redis
from flask import Flask

app = Flask(__name__)

# Redis Configuration
cache = redis.Redis(
    host=os.getenv("REDIS_HOST", "localhost"),
    port=int(os.getenv("REDIS_PORT", 6379)),
    decode_responses=True
)


@app.route("/")
def main():
    return "Welcome!"


@app.route("/how-are-you")
def hello():
    return "I am good, how about you?"


@app.route("/health")
def health():
    try:
        cache.ping()
        return "OK - Flask and Redis are healthy", 200
    except redis.RedisError:
        return "Redis is unavailable", 503


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
