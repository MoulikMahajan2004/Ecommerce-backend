# E‑Commerce Microservices
A minimal, end‑to‑end Node.js microservices demo with Docker and Kubernetes.

## Services
- **gateway** – API gateway / router (Express)
- **auth** – fake login (issues dummy token)
- **products** – in‑memory product catalog
- **cart** – per‑user cart (in‑memory)
- **orders** – create order from cart (in‑memory)

> Data is intentionally in-memory for simplicity. Replace with a DB to persist.

## Quick Start (Docker Compose)
```bash
docker compose up --build
# Gateway: http://localhost:8080
# Try:
curl http://localhost:8080/health
curl -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d '{"username":"alice"}'
curl http://localhost:8080/api/products
```
Example flow:
1) Login → get token
2) Add product to cart
3) Place order

## Kubernetes (local dev)
Requires `kubectl` and an ingress (e.g., NGINX Ingress) on your cluster (kind/minikube).
```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s
# After ingress is ready, add /etc/hosts:
# 127.0.0.1 shop.local
# Then browse http://shop.local/health
```

## CI/CD
A lightweight GitHub Actions workflow is included to build Docker images (edit image names).

## Replace In‑Memory State
Swap the in-memory stores with MongoDB/Redis; add Deployments/Services for those and update env vars in Deployments.
