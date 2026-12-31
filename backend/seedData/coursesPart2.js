const makeLessons = (entries) =>
  entries.map(([title, duration, content], idx) => ({
    title,
    duration,
    order: idx + 1,
    content: content.trim(),
  }));

module.exports = [
  {
    title: 'Cloud Computing, Docker & Kubernetes',
    category: 'Cloud, DevOps & Security',
    level: 'Intermediate',
    duration: '9 weeks',
    weeks: 9,
    instructor: 'Vikram Rao',
    accent: 'emerald',
    iconKey: 'cloud',
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'Cloud Networking'],
    prerequisites: 'Linux & Git Essentials or basic backend experience.',
    outcomes: [
      'Write clean, lightweight multi-stage Dockerfiles',
      'Run multi-service stacks locally with Docker Compose',
      'Deploy pods, services, and ingress routes on Kubernetes',
      'Automate testing and builds with CI/CD pipelines',
    ],
    summary:
      'Containerize services with Docker, automate delivery pipelines, and orchestrate scalable workloads with Kubernetes in the cloud.',
    description:
      'Build multi-stage Docker images, run local stacks with Compose, automate CI/CD, and deploy resilient services on Kubernetes.',
    lessons: makeLessons([
      [
        'Cloud Primitives, VPCs & Load Balancing',
        '16 min',
        `## How Modern Cloud Infrastructure Fits Together
Instead of owning physical servers, cloud platforms expose software-defined building blocks:
- **Compute:** VMs, containers, and serverless functions scaled horizontally behind load balancers.
- **Networking (VPC):** Public subnets for ingress/load balancers, **private subnets** for APIs and databases.
- **Load Balancing:** Distributes traffic across healthy instances and terminates TLS certificates cleanly.

> Key Takeaway: Never expose databases directly to \`0.0.0.0/0\`—keep them inside private networks reachable only by your backend.`,
      ],
      [
        'Containers & Multi-Stage Dockerfiles',
        '20 min',
        `## Packaging Code + Runtime Predictably
Containers share the host Linux kernel while isolating processes and filesystems—eliminating "works on my machine" drift.

\`\`\`dockerfile
# Stage 1: build
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: slim runtime image
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
\`\`\`

## Docker Layer Caching Tip
Copy \`package*.json\` and run \`npm ci\` **before** copying source files so code edits don't force reinstalling dependencies every build.

> Key Takeaway: Multi-stage builds shrink images dramatically and drop compilers/dev tools from production.`,
      ],
      [
        'Local Stacks with Docker Compose',
        '15 min',
        `## Running Multi-Service Apps With One Command
Docker Compose declares your API, frontend, and database in one version-controlled \`compose.yaml\`:
- Services resolve each other automatically by service name (e.g., \`mongodb://mongo:27017\`).
- **Named volumes** persist database data across container restarts.
- \`depends_on\` with \`healthcheck\` waits until dependencies are genuinely ready.

\`\`\`bash
docker compose up --build -d
docker compose logs -f api
docker compose down
\`\`\`

> Key Takeaway: Keep dev secrets inside \`.env\` (gitignored), never hardcoded in \`compose.yaml\`.`,
      ],
      [
        'Kubernetes Deployments & Rollouts',
        '24 min',
        `## Core Kubernetes Objects
- **Pod:** Smallest deployable unit (usually one container).
- **Deployment:** Maintains desired replica count and executes safe rolling updates.
- **Service:** Gives ephemeral pods a stable internal DNS name and load balancing.
- **ConfigMap / Secret:** Injects runtime configuration cleanly outside container images.

## Health Probes Save Outages
- **Readiness probe:** Controls whether traffic is sent to a pod.
- **Liveness probe:** Restarts a stuck container automatically.

> Key Takeaway: Treat pods as replaceable—store persistent state in managed databases or PersistentVolumes.`,
      ],
      [
        'CI/CD Pipelines & Zero-Downtime Rollouts',
        '19 min',
        `## Automating Confidence on Every Push
A healthy CI/CD pipeline runs automatically in stages:
1. **Lint & Format** → catch syntax and style issues in seconds.
2. **Unit & Integration Tests** → verify behavior against real contracts.
3. **Build & Push Image** → tag with the immutable Git commit SHA.
4. **Staged Rollout** → deploy to staging first, then roll out progressively to production.

> Key Takeaway: Always have a tested one-command rollback path before pushing a risky release.`,
      ],
    ]),
    quiz: [
      {
        question: 'Why are multi-stage Docker builds widely used in production?',
        options: [
          'They remove build tools from the final image to shrink size and attack surface',
          'They disable networking permanently',
          'They replace operating systems with HTML',
          'They skip compiling code',
        ],
        correctIndex: 0,
        explanation: 'Multi-stage builds copy only runtime artifacts into the final slim image.',
      },
    ],
  },
  {
    title: 'Cross-Platform Mobile App Development',
    category: 'Mobile & Architecture',
    level: 'Intermediate',
    duration: '8 weeks',
    weeks: 8,
    instructor: 'Kabir Mehta',
    accent: 'cyan',
    iconKey: 'phone',
    skills: ['React Native', 'Navigation', 'Offline Sync', 'App Store'],
    prerequisites: 'JavaScript and basic React component knowledge.',
    outcomes: [
      'Architect clean cross-platform React Native apps',
      'Handle stack, tab, and modal navigation fluidly',
      'Persist tokens and offline data securely on device',
      'Prepare signed release builds for Android and iOS',
    ],
    summary:
      'Ship polished iOS and Android applications from a single codebase with native navigation, animations, and offline storage.',
    description:
      'Build responsive React Native apps with smooth navigation, offline caching, secure token storage, and release pipelines.',
    lessons: makeLessons([
      [
        'Mobile Layout Primitives & Safe Areas',
        '14 min',
        `## Native Components Instead of HTML Tags
In React Native, you compose native UI views (\`View\`, \`Text\`, \`Pressable\`, \`FlatList\`) rather than \`<div>\` and \`<span>\`. Flexbox defaults to \`flexDirection: 'column'\`.

- Wrap screens in \`SafeAreaView\` so headers never hide behind notches or gesture bars.
- Size touch targets to at least **44×44 dp** for comfortable thumb tapping.

> Key Takeaway: Always test with large system font sizes and small phone screens early.`,
      ],
      [
        'Navigation Patterns & Gestures',
        '18 min',
        `## Combining Tabs, Stacks & Modals
- **Bottom Tabs:** 3–5 top-level destinations (Home, Courses, Dashboard, Profile).
- **Stack Navigator:** Drill-down flows (Course List → Course Detail → Lesson Player) with native swipe-back gestures.
- **Modals:** Focused short tasks (filters, quiz confirmation, quick search).

> Key Takeaway: Avoid deep nested tabs—keep navigation shallow and predictable.`,
      ],
      [
        'Forms, Gestures & Smooth Animations',
        '20 min',
        `## Staying at 60fps
Mobile users feel jank instantly. Run animations on the **native UI thread** using Reanimated or \`transform\`/\`opacity\` instead of animating layout width/height on the JS thread.

- Use \`KeyboardAvoidingView\` so text inputs stay visible above the software keyboard.
- Provide immediate visual press states via \`Pressable\` ripple or scale feedback.

> Key Takeaway: Smooth micro-feedback makes apps feel dramatically more responsive than fancy transitions.`,
      ],
      [
        'Offline Caching & Secure Storage',
        '17 min',
        `## Mobile Networks Drop Constantly
Separate **non-sensitive cache** from **sensitive credentials**:
- Store auth tokens exclusively in **OS-encrypted storage** (iOS Keychain / Android Keystore).
- Cache read-only course lists locally so learners can reopen content in subways or weak Wi-Fi.
- Queue completion toggles and sync safely when connectivity returns.

> Key Takeaway: Never store passwords or JWT tokens in unencrypted AsyncStorage.`,
      ],
      [
        'Profiling Performance & Release Builds',
        '18 min',
        `## Shipping Confidently to Stores
- Use \`FlatList\` (virtualized) instead of \`ScrollView\` + \`.map()\` for long course/lesson lists.
- Strip debug logs, enable Hermes bytecode engine, and optimize large PNG assets.
- Sign Android (\`.aab\`) and iOS (\`.ipa\`) release artifacts securely inside CI instead of on one laptop.

> Key Takeaway: Test release builds on real mid-range physical devices—emulators hide memory and battery bottlenecks.`,
      ],
    ]),
    quiz: [
      {
        question: 'Where should auth tokens be stored on mobile devices?',
        options: ['Plain text log files', 'Platform secure keystore / keychain', 'Public CSS comments', 'Hardcoded in UI'],
        correctIndex: 1,
        explanation: 'OS-backed encrypted storage (Keychain / Keystore) protects sensitive credentials.',
      },
    ],
  },
  {
    title: 'Operating Systems & Concurrency',
    category: 'Core CS & Programming',
    level: 'Advanced',
    duration: '9 weeks',
    weeks: 9,
    instructor: 'Siddharth Iyer',
    accent: 'navy',
    iconKey: 'cpu',
    skills: ['Threads', 'Scheduling', 'Virtual Memory', 'Deadlocks'],
    prerequisites: 'C/C++ basics and Data Structures & Algorithms.',
    outcomes: [
      'Explain process vs. thread lifecycles and scheduling tradeoffs',
      'Eliminate race conditions using locks, atomics, and condition variables',
      'Trace virtual-to-physical address translation and page faults',
      'Diagnose deadlocks and lock contention systematically',
    ],
    summary:
      'Dive deep into processes, CPU scheduling, mutexes, semaphores, virtual memory, paging, and resilient file systems.',
    description:
      'Understand context switching, race conditions, deadlock prevention, memory paging, and high-concurrency system primitives.',
    lessons: makeLessons([
      [
        'Processes, System Calls & Context Switches',
        '20 min',
        `## User Space vs. Kernel Space
Operating systems isolate apps inside separate **virtual address spaces** so a crashing app cannot overwrite another app or the OS kernel.
- Apps cross into kernel mode via **system calls** (\`read\`, \`write\`, \`fork\`, \`mmap\`).
- A **context switch** saves CPU registers and swaps page tables—fast, but expensive at millions per second because it flushes CPU caches/TLB entries.

> Key Takeaway: Processes isolate memory; threads share memory inside one process.`,
      ],
      [
        'CPU Scheduling Policies & Fairness',
        '18 min',
        `## Balancing Throughput vs. Responsiveness
- **FCFS / FIFO:** Simple, but suffers the *convoy effect* when one long job blocks short interactive jobs.
- **Round-Robin:** Gives each ready process a fair time slice (quantum) for responsiveness.
- **Multi-Level Feedback Queue (MLFQ):** Dynamically prioritizes interactive I/O-bound tasks while preventing starvation of CPU-heavy tasks.

> Key Takeaway: Shorter time slices improve responsiveness but increase context-switch overhead.`,
      ],
      [
        'Threads, Mutexes & Race Conditions',
        '23 min',
        `## Why Shared Mutable State Breaks
Even \`counter++\` is **not atomic**—it executes as Load → Add → Store. Two threads interleaving those steps silently lose updates!

## Defenses Against Data Races
- **Mutex:** Ensures only one thread enters a critical section at a time.
- **Atomic operations:** Lock-free hardware instructions for simple counters/flags.
- **Immutability / message passing:** Avoid sharing mutable state altogether where practical.

> Key Takeaway: Keep lock scopes tiny—never hold a mutex across slow network or disk I/O.`,
      ],
      [
        'Deadlocks, Semaphores & Condition Variables',
        '22 min',
        `## Breaking the Four Deadlock Conditions
A deadlock needs all four simultaneously: Mutual Exclusion, Hold-and-Wait, No Preemption, and **Circular Wait**.
- Fix circular wait reliably by enforcing a **global lock acquisition order** (always lock A before B).
- Use **condition variables** instead of busy-waiting loops when threads wait for work in a queue.

> Key Takeaway: A single consistent lock order eliminates most production deadlocks permanently.`,
      ],
      [
        'Virtual Memory, Paging & File Systems',
        '25 min',
        `## How Virtual Addresses Become RAM
CPUs translate virtual pages to physical frames via **page tables**, accelerated by a tiny hardware cache called the **TLB**. Accessing an unmapped page triggers a **page fault** so the kernel can load it on demand from disk.

## Crash-Safe File Systems
Modern file systems use **write-ahead journaling** (like ext4/APFS) so power loss mid-write leaves metadata consistent instead of corrupted.

> Key Takeaway: Spatial locality (sequential reads in arrays) keeps CPU caches hot and runs orders of magnitude faster than random pointer jumps.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which condition causes a classic deadlock between two threads holding locks A and B?',
        options: ['Circular wait', 'Fast CPU clock', 'Static typing', 'Sorted arrays'],
        correctIndex: 0,
        explanation: 'Consistent lock ordering eliminates circular wait and prevents deadlocks.',
      },
    ],
  },
  {
    title: 'Machine Learning Engineering',
    category: 'Data, DB & AI',
    level: 'Advanced',
    duration: '10 weeks',
    weeks: 10,
    instructor: 'Dr. Meera Nair',
    accent: 'indigo',
    iconKey: 'spark',
    skills: ['Scikit-learn', 'Feature Eng.', 'Cross-Val', 'MLOps'],
    prerequisites: 'Data Science with Python and linear algebra basics.',
    outcomes: [
      'Build leakage-free Scikit-learn preprocessing pipelines',
      'Choose metrics (Precision, Recall, F1, ROC-AUC) tied to business cost',
      'Tune regularization and ensembles without overfitting test data',
      'Package and serve trained models behind clean APIs',
    ],
    summary:
      'Go beyond toy notebooks—train, evaluate, tune, and serve reliable supervised and unsupervised ML pipelines.',
    description:
      'Build leakage-free Scikit-learn pipelines, evaluate imbalanced metrics beyond accuracy, and serve trained models cleanly.',
    lessons: makeLessons([
      [
        'Leakage-Free Splits & Feature Pipelines',
        '18 min',
        `## The #1 Silent ML Bug: Data Leakage
Fitting a scaler, imputer, or encoder on the *entire* dataset before splitting lets test-set statistics leak into training—producing great notebook metrics that collapse in production.

\`\`\`python
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipe = Pipeline([
    ("scale", StandardScaler()),
    ("clf", LogisticRegression(max_iter=1000)),
])
pipe.fit(X_train, y_train)
\`\`\`

> Key Takeaway: Wrap preprocessing + model inside one \`Pipeline\` so every cross-validation fold stays 100% isolated.`,
      ],
      [
        'Linear Models, Regularization & Bias-Variance',
        '21 min',
        `## Diagnosing Underfitting vs. Overfitting
- **Underfitting (high bias):** Both train and validation scores are poor → try richer features or a more expressive model.
- **Overfitting (high variance):** Train score is near-perfect, validation lags badly → add data, simplify, or **regularize**.
- **L2 (Ridge)** shrinks weights smoothly; **L1 (Lasso)** drives weak feature weights to exactly zero (feature selection).

> Key Takeaway: Always start with a fast, interpretable linear baseline before jumping to complex ensembles.`,
      ],
      [
        'Ensembles, Boosting & Regularization',
        '23 min',
        `## Why Ensembles Dominate Tabular Data
- **Random Forests (Bagging):** Train many deep trees independently on bootstrapped subsets and average them to cut variance.
- **Gradient Boosting (XGBoost / LightGBM):** Train shallow trees *sequentially*, each correcting the residual errors of the previous ensemble.

> Key Takeaway: Tune learning rate, max depth, and early stopping on a validation fold—not the final test set.`,
      ],
      [
        'Metrics Beyond Accuracy',
        '19 min',
        `## The Accuracy Trap
If only 1% of transactions are fraudulent, predicting "legitimate" every time scores **99% accuracy** while catching zero fraud!
- **Precision:** Of predicted positives, how many were truly positive?
- **Recall:** Of actual positives, how many did we catch?
- **F1-score:** Harmonic mean balancing precision and recall.

> Key Takeaway: Adjust the classification probability threshold to match the real cost of false positives vs. false negatives.`,
      ],
      [
        'Model Serialization, Drift & Serving Basics',
        '22 min',
        `## Productionizing Models Safely
- Version the trained model **artifact + preprocessing pipeline + training data snapshot** together.
- Monitor **data drift** (input distributions shifting) and **performance drift** (accuracy dropping as user behavior evolves).
- Validate incoming API payloads strictly before inference.

> Key Takeaway: Training a model is 20% of ML engineering; reliable pipelines, evals, and monitoring are the other 80%.`,
      ],
    ]),
    quiz: [
      {
        question: 'High training accuracy with poor validation accuracy signals:',
        options: ['Overfitting', 'Underfitting', 'Zero variance', 'Perfect scaling'],
        correctIndex: 0,
        explanation: 'Overfitting memorizes training noise and generalizes poorly to unseen data.',
      },
    ],
  },
  {
    title: 'Cybersecurity & Ethical Hacking',
    category: 'Cloud, DevOps & Security',
    level: 'Advanced',
    duration: '10 weeks',
    weeks: 10,
    instructor: 'Arjun Patel',
    accent: 'navy',
    iconKey: 'shield',
    skills: ['OWASP Top 10', 'Auth Security', 'Cryptography', 'Threat Modeling'],
    prerequisites: 'Web Development and networking/Linux fundamentals.',
    outcomes: [
      'Identify and remediate OWASP Top 10 web vulnerabilities',
      'Apply hashing, symmetric/asymmetric encryption, and TLS properly',
      'Harden authentication, sessions, cookies, and RBAC checks',
      'Run practical threat-modeling reviews before shipping features',
    ],
    summary:
      'Think like an attacker to defend modern apps—covering OWASP Top 10 vulnerabilities, cryptography, JWT hardening, and secure coding.',
    description:
      'Spot injection flaws, broken access controls, XSS, CSRF, and misconfigured CORS—and harden apps with layered security controls.',
    lessons: makeLessons([
      [
        'Threat Modeling & Attack Surfaces',
        '17 min',
        `## Asking Four Practical Questions
Before shipping any feature, run a quick STRIDE-inspired check:
1. What are we building (trust boundaries, APIs, databases)?
2. What could go wrong (Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege)?
3. What mitigates each threat?
4. Did we verify the mitigation with a test?

> Key Takeaway: Fixing a design flaw during planning costs minutes; patching a breach costs weeks and trust.`,
      ],
      [
        'Applied Cryptography: Hashing, HMAC & TLS',
        '21 min',
        `## Pick the Right Primitive
- **Password hashing:** Slow, salted algorithms (**bcrypt**, **Argon2id**)—never SHA-256 or MD5!
- **Encryption:** AES-GCM (symmetric) for data at rest; TLS 1.3 for data in transit.
- **Signing (HMAC / Ed25519):** Verifies integrity and authenticity (e.g., JWTs, webhooks).

> Key Takeaway: Never roll your own cryptographic algorithm—use battle-tested standard libraries.`,
      ],
      [
        'OWASP Top 10 Defenses',
        '23 min',
        `## High-Impact Web Bugs & Exact Fixes
- **Injection (SQL / NoSQL):** Always use parameterized queries or strict schema typing; never concatenate raw user strings into queries.
- **XSS (Cross-Site Scripting):** Escape output (React does this by default); avoid \`dangerouslySetInnerHTML\` on untrusted HTML.
- **CORS misconfig:** Restrict allowed origins explicitly instead of reflecting any origin with credentials enabled.

> Key Takeaway: Defense in depth layers input validation, least privilege, and strict output encoding.`,
      ],
      [
        'Auth Security, Sessions & Access Control',
        '20 min',
        `## Broken Access Control Is #1
Even when login is rock-solid, apps get breached by **IDOR** bugs (changing \`/api/certificates/123\` to \`124\`).
- Always verify **ownership** (\`certificate.user === req.user.id\`) OR **role** (\`req.user.role === 'admin'\`) on the server for *every* protected endpoint.
- Use short JWT expirations, generic \`Invalid email or password\` login errors (prevent user enumeration), and rate limiting.

> Key Takeaway: Hiding UI controls is UX; enforcing authorization in API middleware is security.`,
      ],
      [
        'Secrets Management, Auditing & Logging',
        '18 min',
        `## Keeping Credentials Out of Harm's Way
- Add \`.env\` and \`*.env\` to \`.gitignore\` from day one; commit only \`.env.example\` with blank placeholders.
- **Never** log plaintext passwords, Bearer tokens, or full connection strings in console logs.
- If a secret ever leaks into Git history or logs, **rotate it immediately**—deleting the line later is not enough.

> Key Takeaway: Treat leaked secrets as permanently compromised until rotated.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which practice stops committing secrets like MONGO_URI or JWT_SECRET to Git?',
        options: [
          'Putting them in comments',
          'Ignoring .env via .gitignore and using env injection',
          'Encoding in Base64',
          'Renaming .env to .txt',
        ],
        correctIndex: 1,
        explanation: 'Ignore secret files in .gitignore and supply credentials via environment variables or secret managers.',
      },
    ],
  },
  {
    title: 'Distributed Systems & Microservices',
    category: 'Web & Full-Stack',
    level: 'Professional',
    duration: '12 weeks',
    weeks: 12,
    instructor: 'Siddharth Iyer',
    accent: 'indigo',
    iconKey: 'network',
    skills: ['Consensus', 'Event-Driven', 'Sharding', 'Observability'],
    prerequisites: 'Strong backend API and database engineering experience.',
    outcomes: [
      'Reason clearly about network partitions, retries, and idempotency',
      'Scale storage with replication, sharding, and caching strategies',
      'Decouple services using async event-driven messaging',
      'Monitor systems with logs, metrics, SLOs, and distributed traces',
    ],
    summary:
      'Design fault-tolerant services across machines with replication, partitioning, message queues, consensus, and distributed tracing.',
    description:
      'Tackle partial failures, consistency models, idempotent APIs, sharding, event-driven messaging, and SLO observability at scale.',
    lessons: makeLessons([
      [
        'Fallacies of Distributed Computing & Time',
        '22 min',
        `## Networks Always Fail Eventually
Unlike a single-process function call, an RPC across machines can time out *after* the server already processed it!
- Always configure **explicit timeouts** on every outbound call.
- Use **exponential backoff with jitter** on retries to prevent thundering-herd retry storms.
- Never trust wall-clock timestamps across machines for strict ordering—use logical clocks or sequence numbers.

> Key Takeaway: Design assuming any dependency can become slow, flaky, or unreachable at any moment.`,
      ],
      [
        'Replication, Consistency & CAP Tradeoffs',
        '25 min',
        `## Making Tradeoffs Explicit
Under a network partition (**P**), distributed stores must choose between:
- **Strong Consistency (CP):** Every read sees the latest write (or rejects during partition).
- **Availability (AP):** Every node keeps responding, potentially serving slightly stale data until reconciled (**eventual consistency**).

## Replication Topologies
- **Single-leader:** Simple writes; read replicas scale reads.
- **Multi-leader / Leaderless (quorum R + W > N):** Higher write availability at the cost of conflict resolution.

> Key Takeaway: Strong consistency isn't free—match each requirement (payments vs. view counts) to the right guarantee.`,
      ],
      [
        'Partitioning, Sharding & Consistent Hashing',
        '24 min',
        `## Scaling Beyond One Machine
When data exceeds one server's disk or write throughput, split it across **shards**:
- **Range sharding:** Great for range queries, vulnerable to hot spots (e.g., all today's writes hit one shard).
- **Hash sharding:** Spreads load evenly; **consistent hashing** minimizes data movement when adding or removing nodes.

> Key Takeaway: Choose a shard key carefully—cross-shard joins and transactions are orders of magnitude slower than single-shard operations.`,
      ],
      [
        'Queues, Event Streams & Idempotent Writes',
        '23 min',
        `## Decoupling With Async Messaging
Instead of chaining 5 synchronous HTTP calls, publish domain events (\`CourseCompleted\`) to a queue/stream (RabbitMQ, Kafka, SQS) so email, analytics, and certificate generators process independently.

## At-Least-Once Delivery Requires Idempotency
Assume every consumer can receive the same message twice. Store an **idempotency key** (or unique constraint like \`{ user, course }\`) so duplicates stay harmless.

> Key Takeaway: Async queues turn cascading outages into temporary backlog spikes.`,
      ],
      [
        'Observability, Circuit Breakers & SLOs',
        '21 min',
        `## The Three Pillars
- **Structured Logs (JSON):** Discrete events with correlation/request IDs.
- **Metrics:** Aggregated counters and histograms (**p50/p95/p99 latency**, error rate, saturation).
- **Distributed Traces:** Follow one user request hop by hop across services.

## SLOs & Error Budgets
A **99.9% uptime SLO** allows ~43 minutes of downtime per month—giving teams an objective signal for balancing feature velocity vs. reliability work.

> Key Takeaway: If a metric isn't tied to user impact, it shouldn't wake someone up at 3 AM.`,
      ],
    ]),
    quiz: [
      {
        question: 'Why should payment/write endpoints be idempotent in distributed systems?',
        options: [
          'So safe network retries do not execute duplicate side effects',
          'To slow down responses',
          'To avoid using databases',
          'To bypass authentication',
        ],
        correctIndex: 0,
        explanation: 'Idempotency guarantees retried requests produce the same state as a single request.',
      },
    ],
  },
  {
    title: 'Deep Learning & Generative AI',
    category: 'Data, DB & AI',
    level: 'Professional',
    duration: '12 weeks',
    weeks: 12,
    instructor: 'Dr. Meera Nair',
    accent: 'cobalt',
    iconKey: 'spark',
    skills: ['PyTorch', 'Transformers', 'RAG', 'Evaluation'],
    prerequisites: 'Machine Learning Engineering and strong Python skills.',
    outcomes: [
      'Train and debug neural networks cleanly with PyTorch',
      'Explain attention mechanisms and transformer architectures',
      'Design reliable RAG pipelines with chunking and vector retrieval',
      'Evaluate latency, cost, grounding, and hallucination rates',
    ],
    summary:
      'Build modern neural networks, understand transformer attention inside out, and architect grounded LLM & RAG applications.',
    description:
      'Cover backpropagation, transformer self-attention, retrieval-augmented generation (RAG), vector search, tool calling, and LLM evaluation.',
    lessons: makeLessons([
      [
        'Neural Networks, Backprop & Optimization',
        '24 min',
        `## How Deep Networks Learn
Each layer applies a linear transform + non-linear activation (\`ReLU\`, \`GELU\`). During training:
1. **Forward pass** computes predictions and loss.
2. **Backpropagation** applies the chain rule to compute gradients with respect to every weight.
3. **Optimizer (AdamW)** updates weights using adaptive moments and decoupled weight decay.

## Debugging Training Quickly
Always verify your model can **overfit a single tiny batch** first—if it can't, suspect a bug in loss scaling, labels, or gradient flow before burning GPU hours.

> Key Takeaway: Normalization (LayerNorm/RMSNorm) and residual skip connections are what make very deep networks trainable.`,
      ],
      [
        'Transformers & Self-Attention',
        '27 min',
        `## Why Attention Replaced RNNs
Recurrent networks processed tokens sequentially, bottlenecking long-range memory and GPU parallelism. **Self-attention** lets every token attend directly to every other token in parallel using **Queries (Q), Keys (K), and Values (V)**:

\`\`\`text
Attention(Q, K, V) = softmax((Q @ K^T) / sqrt(d_k)) @ V
\`\`\`

- **Causal masking** prevents autoregressive LLMs from peeking at future tokens.
- **Positional embeddings (e.g., RoPE)** inject word order since attention itself is permutation-invariant.

> Key Takeaway: Attention scales quadratically \`O(n²)\` with context length—explaining why long prompts impact memory and latency.`,
      ],
      [
        'Embeddings, Vector Stores & RAG Design',
        '25 min',
        `## Grounding LLMs in Your Own Data
**Retrieval-Augmented Generation (RAG)** solves knowledge cutoffs and reduces hallucinations without expensive fine-tuning:
1. **Chunk** source docs cleanly by heading/paragraph with small overlap.
2. **Embed** chunks into dense vectors and store in a vector index (or hybrid BM25 + vector search).
3. **Retrieve** top-K relevant passages (optionally rerank) and inject them into the prompt with source citations.

> Key Takeaway: Bad retrieval guarantees bad generation—debug chunking and recall before blaming the LLM.`,
      ],
      [
        'Prompting, Tool Calling & Structured Outputs',
        '20 min',
        `## Turning LLMs Into Reliable App Components
- Constrain outputs using **JSON Schema / structured output APIs** instead of fragile regex parsing.
- Expose **typed, minimal tools** (e.g., \`searchCourses\`, \`getEnrollment\`) and always validate arguments on your server before execution.
- Separate untrusted user input cleanly from system instructions to reduce prompt-injection risk.

> Key Takeaway: Never let an LLM execute privileged mutations directly without deterministic server-side checks.`,
      ],
      [
        'LLM Evaluation, Guardrails & Cost Control',
        '23 min',
        `## Measure Before You Tweak Prompts
Maintain a golden evaluation set covering real queries, edge cases, and adversarial prompts. Track:
- **Retrieval recall** (did the right source doc get fetched?)
- **Faithfulness / grounding** (are claims supported by retrieved context?)
- **Latency (TTFT) & token cost** per request.

> Key Takeaway: Use smaller fast models for routing/classification and reserve flagship reasoning models for complex synthesis.`,
      ],
    ]),
    quiz: [
      {
        question: 'What is the primary goal of Retrieval-Augmented Generation (RAG)?',
        options: [
          'Ground model answers in relevant external/up-to-date documents',
          'Replace GPUs with CSS',
          'Prevent tokenizers from running',
          'Delete training datasets',
        ],
        correctIndex: 0,
        explanation: 'RAG retrieves authoritative context at inference time to improve accuracy and grounding.',
      },
    ],
  },
  {
    title: 'System Design & Software Architecture',
    category: 'Mobile & Architecture',
    level: 'Professional',
    duration: '10 weeks',
    weeks: 10,
    instructor: 'Arjun Patel',
    accent: 'emerald',
    iconKey: 'layers',
    skills: ['High-Scale Design', 'Caching', 'API Contracts', 'ADRs'],
    prerequisites: 'Experience building full-stack or backend services.',
    outcomes: [
      'Estimate traffic, storage, and latency budgets accurately',
      'Design URL shorteners, feeds, chat, and notification platforms',
      'Pick relational vs. NoSQL vs. search indexes with clear justification',
      'Communicate architecture tradeoffs cleanly via diagrams & ADRs',
    ],
    summary:
      'Architect scalable, maintainable systems—from requirements and capacity math to caching tiers, database selection, and real case studies.',
    description:
      'Translate ambiguous goals into resilient architectural blueprints with clear tradeoffs, capacity estimates, and ADR reviews.',
    lessons: makeLessons([
      [
        'Requirements & Back-of-Envelope Estimation',
        '20 min',
        `## Clarify Before Drawing Boxes
Separate **functional requirements** (what it does) from **non-functional requirements** (latency targets, availability, consistency, read/write ratio).

\`\`\`text
1M daily active users × 20 reads/day = 20M reads/day
20,000,000 / 86,400 sec ≈ 230 avg QPS (plan for ~700–1,200 peak QPS)
\`\`\`

> Key Takeaway: Rough orders of magnitude tell you instantly whether one Postgres node suffices or whether sharding/caching is truly needed.`,
      ],
      [
        'API Design, Load Balancers & CDN Caching',
        '22 min',
        `## Scaling Reads Close to Users
- **CDNs** serve static assets (images, JS bundles) and cacheable public GET responses from edge nodes worldwide.
- **L7 Load Balancers** route paths, enforce rate limits, and distribute traffic across stateless API servers.
- **Pagination:** Prefer **cursor-based pagination** over large \`OFFSET\` queries for smooth, consistent performance.

> Key Takeaway: Keep API servers stateless so autoscaling is just adding or removing identical replicas.`,
      ],
      [
        'Caching Tiers & Database Selection',
        '24 min',
        `## Picking Storage With Clear Rationale
- **Relational (PostgreSQL):** Strong ACID guarantees, joins, reporting, structured schemas.
- **Document (MongoDB):** Flexible aggregate documents aligned to API payloads.
- **Redis:** Sub-millisecond cache, rate-limit counters, ephemeral sessions.
- **Search Index (OpenSearch):** Full-text fuzzy matching and faceted filters.

## Cache Invalidation Habits
Use **cache-aside** with explicit TTLs and delete stale keys on write. Guard hot keys against *cache stampedes* when TTL expires.

> Key Takeaway: Don't add 4 databases on day one—add a specialized store only when your primary DB hits a real bottleneck.`,
      ],
      [
        'Case Study: News Feed & Real-Time Chat',
        '26 min',
        `## Fan-Out Tradeoffs (Feeds)
- **Fan-out on write (push):** Pre-build follower timelines → ultra-fast reads, expensive for celebrity accounts with millions of followers.
- **Fan-out on read (pull):** Compute on request → zero wasted writes, heavier reads.
- **Hybrid:** Push for normal users, pull for high-fan-out accounts!

## Real-Time Chat
Maintain sticky WebSocket connections behind gateway servers backed by a pub/sub broker and ordered message storage partitioned by \`conversation_id\`.

> Key Takeaway: Real production designs are almost always pragmatic hybrids shaped by skewed traffic distributions.`,
      ],
      [
        'Architecture Decision Records & Reviews',
        '18 min',
        `## Making Decisions Durable
Six months later, nobody remembers *why* a system chose MongoDB or Redis—unless it's written down. A crisp 1-page **ADR** captures:
- **Context:** Constraints and forces at play.
- **Decision:** What we chose (in 1–2 sentences).
- **Alternatives Considered:** Why other options lost.
- **Consequences & Risks:** Tradeoffs we knowingly accepted.

> Key Takeaway: Strong architecture reviews surface risks early, align teams around explicit tradeoffs, and stay easy to evolve.`,
      ],
    ]),
    quiz: [
      {
        question: 'What is the purpose of an Architecture Decision Record (ADR)?',
        options: [
          'Capture the context, decision, and tradeoffs behind significant technical choices',
          'Store plaintext user passwords',
          'Replace automated tests',
          'Minify JavaScript bundles',
        ],
        correctIndex: 0,
        explanation: 'ADRs create durable institutional memory for why an architectural path was chosen.',
      },
    ],
  },
];
