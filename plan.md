# Dhaka Go — Product Blueprint

> Smart, multi-modal route intelligence for Dhaka. Subscription-based. Voice-first. Bangla-native.

---

## 1. Product Vision

**Dhaka Go** is the navigation layer that actually understands Dhaka — going far beyond Google Maps by combining proprietary historical GPS data, multi-modal transport patterns, and a personalized recommendation engine to tell users not just "how to get there" but **exactly which combination of transport to use, when to leave, what to expect, and how to save time or money.**

### What makes it irreplaceable vs Google Maps

| Google Maps | Dhaka Go |
|---|---|
| Single-mode routing | Multi-modal chaining with explicit transfers |
| Live traffic only | Historical + live + predictive (day/time/week/month patterns) |
| Generic shortcuts | Dhaka-local shortcuts (rickshaw alleys, bus boarding spots, CNG-friendly paths) |
| Estimated arrival | Confident prediction with actual historical ranges |
| Data sold to advertisers | Privacy-first: profit from subscriptions, not data sales |
| English-first, text-heavy | Bangla-first, voice-native, simple for non-locals |
| "Fastest route" | Personalized trade-offs: save ৳30 vs save 12 min vs best overall |

### Unique Selling Points (Investor-Ready)

1. **Proprietary Route Graph** — A map of Dhaka built from millions of actual journeys, including shortcuts invisible to satellite maps (rickshaw shortcuts through narrow streets, optimal bus boarding points, metro feeder patterns).

2. **Multi-Modal Time Intelligence** — "Walk 3 min → Wait 7 min for bus 293 → Ride 25 min → Transfer to Metro → Rickshaw shortcut 5 min (saves 12 min vs walking). Total: 52 min, ~৳65." Google Maps can't do this for Dhaka's chaotic transit.

3. **Pattern Engine** — Every route has learned patterns: "Thursday 6 PM from Gulistan to Mohakhali, bus takes 55 min avg, wait time 8 min. Friday same time saves 18 min. Leave by 5:40."

4. **Trade-off Intelligence** — Three recommendation tiers: time-saving, money-saving, best balanced. Actual Bangladeshi Taka costs at every step.

5. **Voice-First Bangla Interface** — "Dhaka theke kothay jacchen?" → entire route recommended in Bangla voice. Critical for users from outside Dhaka and voice-preferring demographics.

6. **Subscription-Moat** — More subscribers = more GPS data = better recommendations = more subscribers. Privacy-preserving, defensible.

---

## 2. Transport Modes Supported

| Mode | Data Source | Unique Value |
|---|---|---|
| Bus | GPS trackers on buses + user GPS | Which bus number, boarding point, wait time, real-time position |
| Auto/CNG (Pathaou) | User GPS + driver partnerships | Route through narrow streets, fair price estimation |
| Rickshaw | User GPS crowdsourcing | Alley shortcuts, price negotiation range, pedestrian-friendly |
| Bike | User GPS | Shortcut routes, traffic weaving, weather-aware |
| Car (Uber/Pathao) | API + user GPS | Surge pricing prediction, pickup time, route alternatives |
| Metro (MRT-6) | Schedule + GPS | Feeder suggestions, platform info, crowding prediction |

---

## 3. User Profiles

### Regular User
- Home & workplace saved locations
- Transport preference (cheapest/fastest/balanced)
- Voice language preference (Bangla/English)
- Subscription tier
- Ride history & saved routes
- Favorite bus numbers / metro lines
- Voice greeting & accessibility settings
- Offline route packs for common commutes

### Admin / Operations User
- Route coverage dashboard
- Data quality metrics (GPS signal density, prediction accuracy)
- User analytics (active users, retention, churn)
- Subscription management
- Content management (notices, voice messages, traffic alerts)
- Bus route & stop management
- Merchant/partner management

### Super Admin
- System health & infrastructure monitoring
- ML model performance tracking
- Database analytics
- Revenue & subscription metrics
- A/B test management

---

## 4. Core Features

### Phase 1: MVP (Months 1-4)
- Point-to-point route recommendation (bus + metro + walk)
- Historical pattern-based predictions
- 3 recommendation modes: cheapest, fastest, balanced
- Bangla voice input (speech-to-text)
- Basic user profile with saved locations
- Subscription payment via bKash + Nagad
- Web app (responsive)
- 5 major routes covered (Gulistan-Mohakhali, Farmgate-Savar, Mirpur-Airport, Uttara-Niketon, Kamalapur-Metro)

### Phase 2: Growth (Months 5-8)
- Full multi-modal chaining (rickshaw + bus + metro + CNG combos)
- Real-time bus GPS tracking integration
- Rickshaw shortcut discovery engine
- Bike route optimization
- Pathaou price estimation
- Push notifications for route changes
- Mobile app (Flutter — Android first, then iOS)
- Voice output (text-to-Bangla)
- User feedback loop ("was this accurate?")

### Phase 3: Intelligence (Months 9-12)
- Predictive arrival windows
- Congestion prediction by hour/day/season
- Event-based routing (cricket matches, protests, holidays)
- Weather-aware recommendations
- Personalized route learning (user actually took this shortcut, remember it)
- Offline route packs
- Group travel recommendations
- Calendar integration ("leave 20 min earlier on Mondays")

### Phase 4: Ecosystem (Months 13-18)
- Bus operator partnerships (live booking + routing)
- Metro feeder bike/rickshaw partnerships
- Merchant integrations (cafes near stops, food delivery routing)
- Fleet routing API for businesses
- B2B dashboards for transport companies
- International visitor mode (airport-to-hotel optimized)
- Voice assistant mode ("Hey Dhaka Go")

---

## 5. Technical Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────────────┐   │
│  │  Next.js     │  │   Flutter    │  │   Admin Dashboard       │   │
│  │  Web App     │  │   Mobile App │  │   React + Charts        │   │
│  │  PWA         │  │   Android    │  │   React + Charts        │   │
│  └─────────────┘  │   iOS        │  └──────────────────────────┘   │
│                    └──────────────┘                                  │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      API GATEWAY / BFF                               │
│                    Nginx + Express.js                                │
│              Auth • Rate Limit • Routing • Caching                  │
└─────────────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  Auth Service    │ │ Route Engine    │ │ User Service    │
│  (Node.js)       │ │ (Python)        │ │ (Node.js)       │
│  • JWT Auth      │ │ • Multi-modal   │ │ • Profiles      │
│  • OAuth         │ │   optimization  │ │ • Preferences   │
│  • Social Login  │ │ • Pattern match │ │ • Saved routes  │
└─────────────────┘ │ • Prediction    │ └─────────────────┘
                    │ • Trade-offs    │         │
                    └─────────────────┘         ▼
                            │           ┌─────────────────┐
                            ▼           │ Subscription    │
┌────────────────────────────────────┐  │ Service         │
│       Message Queue                │  │ (Node.js)       │
│    RabbitMQ / Celery               │  │ • Plans         │
│    (async jobs, data pipeline)     │  │ • Payments      │
└────────────────────────────────────┘  │ • Renewals      │
              │                        └─────────────────┘
              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      DATA PIPELINE                                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐   │
│  │ GPS Ingest  │  │ Route      │  │ Pattern    │  │ Prediction │   │
│  │ Service     │→ │ Matching   │→ │ Extraction │→ │ Engine     │   │
│  │ (Python)    │  │ Service    │  │ Service    │  │ (Python)   │   │
│  └────────────┘  └────────────┘  └────────────┘  └────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  PostgreSQL      │ │  TimescaleDB     │ │  Redis          │
│  (Users,         │ │  (GPS time      │ │  (Route cache,  │
│   Routes, Plans) │ │   series)        │ │   session, ML   │
│                  │ │                  │ │   features)     │
│  Elasticsearch   │ │  MinIO / S3      │ │                 │
│  (Route search,  │ │  (Voice audio,   │ └─────────────────┘
│   pattern index) │ │   route images)   │
└─────────────────┘ └─────────────────┘
```

---

## 6. Data Pipeline Design

### 6.1 Data Sources

| Source | Type | Frequency | Volume Estimate |
|---|---|---|---|
| Bus GPS trackers | Real-time positions | Every 10-30 sec | ~2000 buses × 30 sec |
| User app GPS | Real-time positions | Every 15-60 sec | 10K users × 30 sec |
| Google Maps Historical | Traffic speeds | Hourly | Route segments |
| User submissions | Route confirmations | On ride complete | Per ride |
| Partner CNG drivers | GPS positions | Every 30 sec | ~500 drivers |
| Weather API | Weather data | Hourly | City-level |
| Calendar/Events | Special events | Daily | City-level |

### 6.2 Pipeline Stages

```
Raw GPS Data → Clean & Normalize → Map-Match to Routes → 
Segment Travel Times → Aggregate by Time Windows → 
Pattern Detection → Store in TimescaleDB → 
Trigger Prediction Models → Cache Results in Redis → 
Serve via API
```

**Stage details:**

1. **Ingest** — Kafka/Kubernettes streaming, validate coordinates (must be within Dhaka bbox), filter noise (GPS drift > 100m)

2. **Map Matching** — Snap GPS points to road network using HMM-based matching (pgRouting + custom road graph)

3. **Segment Processing** — Calculate travel time per segment, per transport mode, per time window (5-min bins)

4. **Pattern Detection** — ML models identify:
   - Daily patterns (rush hour, off-peak)
   - Weekly patterns (weekday vs weekend)
   - Seasonal patterns (rainy season, festivals)
   - Anomalies (accidents, road work, protests)

5. **Prediction** — Time-series forecasting (Prophet, LSTM) for expected travel times

---

## 7. Recommendation Engine Design

### 7.1 Input
- Start location (lat/lng or text address)
- Destination (lat/lng or text address)
- Departure time (now or scheduled)
- Day of week (inferred)
- User preferences (time-save, money-save, balanced)
- User profile (transport modes, accessibility needs)
- Weather conditions
- Real-time traffic/bus positions

### 7.2 Output
Multiple route options, each with:
- Total estimated duration + confidence range
- Step-by-step directions per mode
- Cost breakdown per step (৳)
- Transfer points
- Comparison summary table

### 7.3 Algorithm Approach
- **Graph construction**: Nodes = transport stops/landmarks + geo-fenced areas. Edges = walk connections, bus routes, metro segments, rickshaw shortcuts.
- **Weighting**: Dynamic weights based on time of day, historical patterns, real-time data.
- **Multi-objective optimization**: Pareto frontier of time vs cost.
- **Personalization**: Weight edges based on user history (if user always prefers route A, boost it).

---

## 8. Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Frontend Web** | Next.js 14 + React 18 + Tailwind CSS | SSR for SEO, PWA support, fast |
| **Mobile** | Flutter 3 (Dart) | Single codebase, great performance, Android-first |
| **Admin Dashboard** | Next.js + Recharts + TanStack Table | Fast build, good charts |
| **Backend API** | Node.js + Express + TypeScript | Fast I/O, same language as frontend |
| **Route Engine** | Python 3.11 + FastAPI | ML ecosystem, scientific computing |
| **Auth** | JWT + bcrypt + OAuth2 (Google, Facebook) | Standard, scalable |
| **Database** | PostgreSQL 15 + TimescaleDB | Relational + time-series in one |
| **Cache** | Redis 7 | Route result caching, session, rate limiting |
| **Search** | Elasticsearch 8 | Route/address search, pattern indexing |
| **Message Queue** | RabbitMQ | Async job processing |
| **ML Pipeline** | scikit-learn, Prophet, PyTorch | Time-series forecasting |
| **Speech** | Whisper (Bangla model) + gTTS | Bangla voice input/output |
| **Maps** | Google Maps API + OpenStreetMap | Base tiles + routing API |
| **Payment** | bKash API + Nagad API + SSLCommerz | Bangladesh payment coverage |
| **Cloud** | AWS (or GCP) | Global, scalable, Bangla-friendly |
| **Container** | Docker + Kubernetes | Orchestration |
| **CI/CD** | GitHub Actions + ArgoCD | Automated pipeline |
| **Monitoring** | Grafana + Prometheus + Sentry | Full observability |
| **Analytics** | PostHog (self-hosted) | Privacy-friendly analytics |

---

## 9. Development Phases & Timeline

### Phase 0: Foundation (Weeks 1-4)
- [ ] Team setup (PM, 2 backend, 1 frontend, 1 mobile, 1 ML, 1 designer)
- [ ] Architecture setup: monorepo, CI/CD, infra-as-code
- [ ] Database schema design & migration setup
- [ ] API contract definition (OpenAPI/Swagger)
- [ ] Design system & component library
- [ ] Cloud infra setup (AWS/GCP)
- [ ] GPS data collection MVP (50 bus trackers + 100 beta users)

### Phase 1: Core Product (Weeks 5-16)
- [ ] User auth service (email, Google, Facebook)
- [ ] Route recommendation API (bus + metro + walk)
- [ ] Historical pattern engine v1
- [ ] Next.js web app (responsive, PWA)
- [ ] Bangla speech-to-text input
- [ ] Payment integration (bKash + Nagad)
- [ ] Subscription management
- [ ] Basic admin dashboard
- [ ] Cover 5 major routes
- [ ] Beta launch (200 users)

### Phase 2: Multi-Modal & Mobile (Weeks 17-32)
- [ ] Full multi-modal chaining engine
- [ ] Rickshaw shortcut engine
- [ ] CNG/Pathaou integration
- [ ] Real-time bus GPS display
- [ ] Flutter mobile app (Android)
- [ ] Push notifications
- [ ] Bangla text-to-speech output
- [ ] User feedback loop
- [ ] Cover 25 major routes
- [ ] Public launch

### Phase 3: Intelligence & Scale (Weeks 33-48)
- [ ] Predictive arrival windows
- [ ] Event-aware routing
- [ ] Weather integration
- [ ] Personalized route learning
- [ ] Offline route packs
- [ ] iOS app launch
- [ ] Bike route optimization
- [ ] Cover 50+ routes
- [ ] 10K+ users

### Phase 4: Ecosystem (Weeks 49-72)
- [ ] Bus operator partnerships
- [ ] Fleet routing API
- [ ] B2B dashboards
- [ ] Merchant integrations
- [ ] Voice assistant mode
- [ ] International visitor features
- [ ] 50K+ users target

---

## 10. Business Model

### Pricing Tiers

| Tier | Price | Features |
|---|---|---|
| **Free** | ৳0 | 5 searches/day, basic routes (bus + walk), standard predictions |
| **Basic** | ৳99/month | Unlimited routes, multi-modal, historical patterns, voice input |
| **Pro** | ৳249/month | All Basic + real-time GPS, predictive arrival, offline packs, priority support |
| **Family** | ৳399/month | Up to 5 family members, each with own profile & preferences |
| **Student** | ৳49/month | Verified students (free for beta, discounted after) |

**Annual discounts:** 2 months free on annual plans.

### Why Subscription over Ad-Based
- Dhaka users are not used to paying for transport info (Google Maps is free)
- But they WILL pay ৳100/month to save ৳200+ and 30+ min daily
- Privacy is a feature: "We sell your route, not your data"
- Predictable revenue, defensible moat
- Can offer free tier to drive adoption

### Revenue Projections (Conservative)

| Metric | Month 6 | Month 12 | Month 18 | Month 24 |
|---|---|---|---|---|
| Active Users | 5,000 | 25,000 | 75,000 | 150,000 |
| Paying Subscribers | 500 | 2,500 | 7,500 | 15,000 |
| ARPU | ৳150 | ৳140 | ৳135 | ৳130 |
| Monthly Revenue | ৳75,000 | ৳3,50,000 | ৳10,12,500 | ৳19,50,000 |
| Annual Revenue | — | ৳42,00,000 | ৳1.2 Cr | ৳2.34 Cr |

### Additional Revenue Streams
- **B2B Fleet API**: ৳5000-20000/month for businesses needing route optimization
- **Bus Operator Partnerships**: Commission on integrated bookings
- **Premium Locations**: Ads for cafes/restaurants near popular stops
- **Data Insights API**: Aggregated route patterns sold to businesses (not raw data)

---

## 11. Payment Flow

```
User selects subscription → Chooses plan → Chooses payment method → 
bKash/Nagad/SSLCommerz → Payment callback → Verify transaction → 
Activate subscription → Send confirmation → Webhook for renewal
```

**Payment providers prioritized:**
1. bKash (most popular mobile wallet)
2. Nagad (government-backed, growing)
3. SSLCommerz (aggregator, supports cards, international wallets)
4. Rocket (DBBL — optional, Phase 2)

**Subscription management:**
- Auto-renewal with SMS reminder
- Grace period: 3 days after payment failure
- Pause option: pause for 1-3 months without losing data
- Refund: 7-day money-back guarantee

---

## 12. Bangla & Voice Strategy

### Voice Input (Speech-to-Text)
- Bangla language pack trained on Dhaka accents
- Support for Romanized Bangla ("Gulistan theke Mohakhali e jabo")
- Mixed language support (Bangla + English landmarks)
- Fallback: keyboard input with Bangla script + English

### Voice Output (Text-to-Speech)
- Natural-sounding Bangla voice
- Step-by-step voice directions
- "Next 200 meter-e rickshaw ney, 10 minute faster hobe"
- Bus number announced: "Bus 293 ney, 7 minute wait"
- Volume-adaptive (louder in traffic)

### UI Language
- Toggle: Bangla / English / Mixed
- Default: Auto-detect (Bangla for local users, English for visitors)
- All UI elements available in both languages

### Accessibility
- Large text mode
- Voice-only mode (for visually impaired)
- Simple mode (fewer options, clearer guidance)
- High contrast mode

---

## 13. Security & Privacy

### Data Privacy
- GPS data: stored for 30 days, then aggregated & anonymized
- PII: encrypted at rest (AES-256)
- Subscription data: never shared with third parties
- User can export or delete all data
- GDPR + Bangladesh Data Protection compliance
- No third-party ad tracking

### Data Security
- HTTPS everywhere
- JWT with short expiry + refresh tokens
- Rate limiting on all APIs
- SQL injection prevention (parameterized queries)
- XSS prevention (CSP headers, sanitized input)
- Penetration testing quarterly

### Infrastructure Security
- VPC isolation
- WAF (Web Application Firewall)
- DDoS protection
- Secrets in AWS Secrets Manager / HashiCorp Vault
- Automated backup (daily, 30-day retention)

---

## 14. Admin Dashboard Features

### Operations View
- Live user activity map
- Route coverage heat map
- Prediction accuracy dashboard
- Server health & latency
- GPS signal quality by area

### User Management
- User list with search/filter
- Individual user profile viewer
- Subscription status & history
- Ban/suspend users
- Push notification composer

### Content Management
- Traffic alert creation
- Maintenance notices
- Voice message management
- Route edit/override
- New route creation wizard

### Analytics
- DAU/MAU trends
- Retention cohorts
- Feature usage heatmap
- Revenue breakdown
- Churn analysis
- A/B test results

---

## 15. Key Performance Indicators

### Product Metrics
- Daily Active Users (DAU)
- Routes searched per DAU
- Recommendation acceptance rate (% of times user follows recommendation)
- Prediction accuracy (actual vs predicted time)
- Voice usage rate
- Multi-modal adoption rate

### Business Metrics
- Monthly Recurring Revenue (MRR)
- Customer Acquisition Cost (CAC)
- Lifetime Value (LTV)
- Churn rate
- Free-to-paid conversion rate
- ARPU

### Technical Metrics
- API response time (target: <200ms)
- Route computation time (target: <1s)
- GPS data ingestion latency (target: <5s)
- Prediction model accuracy
- App crash rate (<1%)
- Uptime (target: 99.9%)

---

## 16. Competitive Moats

1. **Data Network Effect** — More users = more GPS data = better predictions = more users. Each new route discovered compounds the value.

2. **Dhaka-Specific Graph** — Rickshaw shortcuts, bus boarding patterns, CNG-friendly streets — things Google Maps can't see or doesn't care about.

3. **Pattern Lock-in** — After 3 weeks, the app knows "you always go to office at 9 AM on weekdays, and on Mondays you leave 15 min earlier because of traffic." Users stay because the app gets smarter about them.

4. **Multi-Modal Expertise** — The hardest part of Dhaka navigation isn't getting from A to B — it's the transfer between modes. This is Dhaka Go's sweet spot.

5. **Voice + Bangla First** — Google Maps added Bangla later. We're born Bangla-native. This matters for the mass market.

6. **Subscription Moat** — Revenue scales with subscribers, not ad impressions. Better unit economics, more defensible.

---

## 17. File Structure (Monorepo)

```
dhaka-go/
├── BETOPIA.md                    # Project memory
├── plan.md                       # This file
├── package.json                  # Workspace root
│
├── apps/
│   ├── web/                      # Next.js web app + admin
│   │   ├── src/
│   │   │   ├── app/              # Next.js App Router
│   │   │   ├── components/       # Shared React components
│   │   │   ├── lib/              # Utilities
│   │   │   ├── hooks/            # Custom React hooks
│   │   │   ├── stores/           # State management (Zustand)
│   │   │   └── styles/           # Tailwind + global styles
│   │   ├── public/               # Static assets
│   │   └── next.config.js
│   │
│   ├── api/                      # Node.js API server
│   │   ├── src/
│   │   │   ├── routes/           # Express route handlers
│   │   │   ├── middleware/       # Auth, validation, error handling
│   │   │   ├── services/         # Business logic
│   │   │   ├── models/           # Database models
│   │   │   └── utils/            # Utilities
│   │   ├── tests/
│   │   └── Dockerfile
│   │
│   ├── route-engine/             # Python route recommendation service
│   │   ├── src/
│   │   │   ├── engine/           # Core routing algorithms
│   │   │   ├── patterns/         # Historical pattern detection
│   │   │   ├── predict/          # ML prediction models
│   │   │   ├── graph/            # Route graph construction
│   │   │   └── api/              # FastAPI endpoints
│   │   ├── notebooks/            # ML exploration
│   │   ├── tests/
│   │   └── Dockerfile
│   │
│   └── mobile/                   # Flutter mobile app
│       ├── lib/
│       │   ├── main.dart
│       │   ├── screens/          # App screens
│       │   ├── widgets/          # Reusable widgets
│       │   ├── services/         # API, GPS, voice
│       │   ├── models/           # Data models
│       │   ├── providers/        # State management (Riverpod)
│       │   └── utils/            # Utilities
│       └── test/
│
├── packages/
│   ├── shared/                   # Shared types, constants, utils
│   ├── ui/                       # Shared component library
│   └── config/                   # ESLint, TSConfig, Tailwind config
│
├── infra/
│   ├── docker-compose.yml        # Local development
│   ├── kubernetes/               # K8s manifests
│   ├── terraform/                # Infra-as-code
│   └── scripts/                  # Deployment & utility scripts
│
├── data/
│   ├── migrations/               # DB migrations (Flyway/Prisma)
│   ├── seed/                     # Seed data
│   └── datasets/                 # Sample GPS datasets
│
└── docs/
    ├── api/                      # API documentation
    ├── architecture/             # Architecture decision records
    └── runbooks/                 # Operational runbooks
```

---

## 18. Risk Register

| Risk | Impact | Mitigation |
|---|---|---|
| Low user adoption | High | Free tier, viral referral, campus ambassador program |
| Poor prediction accuracy | High | Start with limited routes, improve iteratively, show confidence ranges |
| GPS data sparsity | Medium | Partner with bus operators, incentivize user GPS sharing |
| Google Maps adds multi-modal | Medium | Deepen Dhaka-specific graph, voice advantage, subscription moat |
| Payment integration delays | Medium | Start with manual verification, parallel integration |
| Team scaling issues | Medium | Strong documentation, CI/CD, code reviews |
| Monsoon season impact | Low | Weather-aware routing actually helps during monsoon |
| Regulatory changes | Low | GDPR-compliant from start, flexible data retention |
