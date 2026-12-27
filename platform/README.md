<!-- AI-generated (Claude, 2026-12-27), review pending: Vineet -->

# Platform: API and dashboard

You need Java 21, Maven 3.6.3+ and Node.js 22.12+.

**API** (http://localhost:8080/api/health)

```bash
cd platform/backend
mvn test
mvn spring-boot:run
```

**Dashboard** (http://localhost:5173), in a second terminal

```bash
cd platform/frontend
npm ci
npm test
npm run dev
```

The dev server forwards `/api` to port 8080. The app list is sample data; the API status is live
and refreshes every 10 seconds.
