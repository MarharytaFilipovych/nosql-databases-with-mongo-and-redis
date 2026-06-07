# NoSQL Databases Assignment
## MongoDB & Redis

## Structure

```
assignment/
├── mongodb_assignment.js        # All MongoDB queries and operations
├── mongodb_optimization_report.pdf  # Indexing performance report
├── redis_assignment.txt         # All Redis commands
├── redis_notes.md               # Redis use case explanations
├── screenshots/
│   ├── mongodb/                 # CRUD, aggregation, execution plans
│   └── redis/                   # All Redis command outputs
└── README.md
```

---

## Part 1 — MongoDB

**Database:** `bookstore` | **Collection:** `books`

| Task | Description |
|------|-------------|
| Data Generation | 30+ books across 4+ categories and 5+ authors |
| CRUD | Insert, query, update, and delete operations |
| Aggregations | Avg price, book count, avg rating per category; top 5 most expensive |
| Optimization | Query analysis with `explain()`, compound index on `category` + `published_year` |

---

## Part 2 — Redis

| Task | Data Structure | Key |
|------|---------------|-----|
| Product info | Strings | `product:1:name`, `product:1:price`, `product:1:category` |
| Product details | Hash | `product:2` |
| Order history | List | `recent_orders` |
| Product labels | Set | `product_tags` |
| Featured item | String + TTL | `featured_product` (60s) |
| Page cache | String + TTL | `cache:product:1001` (120s) |
| **Bonus** | Sorted Set | `sales_leaderboard` |

---

## How to Run

### MongoDB
```bash
mongosh
use bookstore
load("mongodb_assignment.js")
```

### Redis
```bash
redis-cli
# Then paste commands from redis_assignment.txt
```

---
