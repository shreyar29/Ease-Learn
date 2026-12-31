// Enrichment: deeper content + 1 Knowledge Check per lesson + 5-question quiz bank (Courses 9-16)
module.exports = {
  'Cloud Computing, Docker & Kubernetes': {
    lessonExtras: [
      {
        deepDive: `## Defense Through Network Isolation
Place load balancers in public subnets, stateless API containers in private subnets, and databases in isolated data subnets with strict security-group allowlists.`,
        check: {
          question: 'Why should managed databases live inside private subnets rather than public subnets?',
          options: [
            'To prevent direct exposure to public internet attacks',
            'Because private subnets disable encryption',
            'To double SQL query speeds automatically',
            'Because DNS doesn’t work in public subnets',
          ],
          correctIndex: 0,
          explanation: 'Isolating databases ensures only authorized backend services can reach port 27017/5432.',
        },
      },
      {
        deepDive: `## Container Security Basics
Add a \`.dockerignore\` file excluding \`node_modules\`, \`.env\`, and \`.git\`, and run the runtime process as a **non-root user** (\`USER node\`).`,
        check: {
          question: 'Why copy `package*.json` and run `npm ci` before `COPY . .` in a Dockerfile?',
          options: [
            'To leverage Docker layer caching so code edits don’t force reinstalling dependencies',
            'To bypass package-lock.json',
            'Because Node cannot read source files otherwise',
            'To disable production mode',
          ],
          correctIndex: 0,
          explanation: 'Docker reuses unchanged layers; dependencies rarely change compared to source code.',
        },
      },
      {
        deepDive: `## Clean Dev Parity
Commit \`compose.yaml\` and \`.env.example\` so new engineers spin up the exact database and service versions with one command.`,
        check: {
          question: 'What keeps database files intact when a Docker container is stopped and recreated?',
          options: ['Named volumes', 'Console logs', 'Container restart policy only', 'Inline CSS'],
          correctIndex: 0,
          explanation: 'Volumes persist data outside the ephemeral writable container layer.',
        },
      },
      {
        deepDive: `## Resource Requests & Limits
Always configure CPU/memory \`requests\` and \`limits\` so one runaway pod cannot starve neighboring services on the same cluster node.`,
        check: {
          question: 'Which Kubernetes probe stops sending user traffic to a pod while it warms up or loses its DB link?',
          options: ['Readiness probe', 'Startup banner', 'ConfigMap', 'Ingress secret'],
          correctIndex: 0,
          explanation: 'Failed readiness probes remove a pod from Service endpoints until it recovers.',
        },
      },
      {
        deepDive: `## Fast Feedback Beats Heavy Gates
Run quick unit/lint checks on every pull request in under 2 minutes, and tag production images with immutable Git commit SHAs instead of mutable \`:latest\`.`,
        check: {
          question: 'Why tag Docker images with the Git commit SHA instead of only `:latest`?',
          options: [
            'To enable traceable, reproducible deployments and instant rollbacks',
            'To double image size',
            'To skip running tests',
            'Because `:latest` disables HTTPS',
          ],
          correctIndex: 0,
          explanation: 'Immutable tags guarantee you know the exact code running in production.',
        },
      },
    ],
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
      {
        question: 'What should be listed inside `.dockerignore`?',
        options: ['src/index.js', 'node_modules, .git, and .env files', 'package.json', 'Dockerfile only'],
        correctIndex: 1,
        explanation: 'Excluding secrets and local build folders speeds builds and prevents accidental leaks.',
      },
      {
        question: 'Which Kubernetes object provides a stable internal DNS name for ephemeral pods?',
        options: ['Service', 'Dockerfile', 'Cron log', 'Volume snapshot'],
        correctIndex: 0,
        explanation: 'Services route traffic cleanly across dynamically replaced pods.',
      },
      {
        question: 'What does a Kubernetes liveness probe do when it fails repeatedly?',
        options: [
          'Deletes the database',
          'Restarts the unhealthy container automatically',
          'Emails all customers',
          'Changes the Git branch',
        ],
        correctIndex: 1,
        explanation: 'Liveness probes recover wedged containers without manual intervention.',
      },
      {
        question: 'Which CI/CD habit dramatically reduces production outage risk?',
        options: [
          'Deploying directly on Fridays with no tests',
          'Automated checks, staged rollouts, and a tested rollback path',
          'Storing secrets inside Dockerfiles',
          'Ignoring failed builds',
        ],
        correctIndex: 1,
        explanation: 'Automated verification and reversible rollouts catch regressions before full impact.',
      },
    ],
  },

  'Cross-Platform Mobile App Development': {
    lessonExtras: [
      {
        deepDive: `## Responsive Scaling Across Devices
Test both compact phones (360px wide) and large tablets; avoid hard pixel widths where flex ratios or percentage constraints adapt cleanly.`,
        check: {
          question: 'What default `flexDirection` does React Native use?',
          options: ['row', 'column', 'grid', 'inline'],
          correctIndex: 1,
          explanation: 'Unlike web CSS (`row`), React Native defaults to vertical `column` stacking.',
        },
      },
      {
        deepDive: `## Deep Linking Readiness
Structure route names cleanly so push notifications or email links can open the exact course or certificate screen directly.`,
        check: {
          question: 'Which navigator fits a drill-down flow from Course List → Course Detail → Lesson Player?',
          options: ['Stack navigator', 'Hidden iframe', 'Single alert modal', 'Background timer'],
          correctIndex: 0,
          explanation: 'Stack navigators preserve back-history and native swipe-back gestures.',
        },
      },
      {
        deepDive: `## Respecting Reduced Motion
Check OS accessibility preferences so users sensitive to motion get snappy fades instead of heavy parallax movement.`,
        check: {
          question: 'Which CSS/React Native properties animate cheapest at 60fps?',
          options: ['transform and opacity', 'width and height inside nested layouts', 'borderWidth on every frame', 'shadowRadius'],
          correctIndex: 0,
          explanation: 'Transform and opacity can be composited cleanly without recalculating full layout passes.',
        },
      },
      {
        deepDive: `## Optimistic Updates With Safe Rollback
When toggling a lesson complete on shaky mobile Wi-Fi, update the UI immediately—then persist in a queue and roll back with a clear banner only if the server rejects it.`,
        check: {
          question: 'Where should sensitive JWT refresh tokens be stored on mobile devices?',
          options: ['Unencrypted AsyncStorage', 'OS Keychain / Keystore secure storage', 'Hardcoded constants', 'Console logs'],
          correctIndex: 1,
          explanation: 'Hardware/OS-backed encrypted storage guards tokens even if device files are inspected.',
        },
      },
      {
        deepDive: `## Crash Monitoring
Integrate lightweight crash reporting (like Sentry) so you see exact stack traces, OS versions, and device models from real users.`,
        check: {
          question: 'Why prefer `FlatList` over rendering 500 items inside a `ScrollView`?',
          options: [
            'FlatList virtualizes off-screen items to keep memory low and scrolling smooth',
            'ScrollView forbids buttons',
            'FlatList skips styling completely',
            'ScrollView only works on iOS',
          ],
          correctIndex: 0,
          explanation: 'Virtualization mounts only rows near the viewport instead of all 500 at once.',
        },
      },
    ],
    quiz: [
      {
        question: 'Where should auth tokens be stored on mobile devices?',
        options: ['Plain text log files', 'Platform secure keystore / keychain', 'Public CSS comments', 'Hardcoded in UI'],
        correctIndex: 1,
        explanation: 'OS-backed encrypted storage (Keychain / Keystore) protects sensitive credentials.',
      },
      {
        question: 'Which wrapper keeps headers clear of phone notches and gesture bars?',
        options: ['SafeAreaView', 'div', 'span', 'pre'],
        correctIndex: 0,
        explanation: 'SafeAreaView automatically pads content inside device-safe screen insets.',
      },
      {
        question: 'What is the recommended minimum touch target size for comfortable tapping?',
        options: ['12×12 dp', '20×20 dp', '44×44 dp', '120×120 dp'],
        correctIndex: 2,
        explanation: '44×44 dp accommodates adult fingertips reliably with fewer mis-taps.',
      },
      {
        question: 'Why should animations avoid animating layout width/height on every frame?',
        options: [
          'They trigger expensive layout recalculations that drop frames',
          'Opacity is disabled on Android',
          'Browsers block width animations',
          'JavaScript lacks timers',
        ],
        correctIndex: 0,
        explanation: 'Compositor-friendly `transform` and `opacity` run far smoother.',
      },
      {
        question: 'Why test release builds on real mid-range physical devices?',
        options: [
          'Desktop emulators hide true memory, thermal, and mobile network bottlenecks',
          'Emulators cannot render text',
          'Release signing only works offline',
          'iOS disables Flexbox on emulators',
        ],
        correctIndex: 0,
        explanation: 'Real hardware surfaces jank, battery drain, and slow-network UX accurately.',
      },
    ],
  },

  'Operating Systems & Concurrency': {
    lessonExtras: [
      {
        deepDive: `## Syscall Overhead
Modern runtimes batch I/O (buffered readers/writers) specifically to avoid paying the user↔kernel mode switch cost on every single byte.`,
        check: {
          question: 'How do threads inside the same process differ from separate processes?',
          options: [
            'Threads share the same virtual address space while processes stay memory-isolated',
            'Threads cannot run on multi-core CPUs',
            'Processes share local stack frames directly',
            'There is no difference',
          ],
          correctIndex: 0,
          explanation: 'Shared memory makes thread communication fast but introduces race condition risks.',
        },
      },
      {
        deepDive: `## Starvation Prevention
Priority schedulers can starve low-priority background jobs indefinitely unless they apply **aging**—gradually boosting priority of waiting tasks.`,
        check: {
          question: 'What problem does the convoy effect describe in FIFO scheduling?',
          options: [
            'Many short interactive jobs stuck waiting behind one long CPU-bound job',
            'Too many empty RAM pages',
            'Corrupted SSD firmware',
            'Missing DNS records',
          ],
          correctIndex: 0,
          explanation: 'Non-preemptive FIFO blocks responsive short jobs whenever a heavy job arrives first.',
        },
      },
      {
        deepDive: `## Thread Sanitizer (TSan)
Compile concurrent C/C++ or Go tests with \`-fsanitize=thread\` (or \`go test -race\`) to catch sneaky non-deterministic data races automatically.`,
        check: {
          question: 'Why can `counter++` lose updates when two threads run it simultaneously without synchronization?',
          options: [
            'It consists of separate read, increment, and write steps that can interleave',
            'Integers cannot exceed 100 in multi-threading',
            'CPUs round odd numbers down',
            'RAM erases values every millisecond',
          ],
          correctIndex: 0,
          explanation: 'Without a mutex or atomic instruction, both threads can read the same old value and overwrite each other.',
        },
      },
      {
        deepDive: `## Avoiding Busy Waits
Spinning inside \`while (!ready) {}\` pegs a CPU core at 100%. Condition variables put the thread to sleep until a producer signals new work.`,
        check: {
          question: 'Which habit eliminates circular wait deadlocks reliably?',
          options: [
            'Acquiring multiple locks in one consistent global order everywhere',
            'Randomizing lock order on every call',
            'Adding print statements inside loops',
            'Disabling interrupts in user space',
          ],
          correctIndex: 0,
          explanation: 'Strict lock ordering makes cycles in the wait-for graph mathematically impossible.',
        },
      },
      {
        deepDive: `## Thrashing Alert
When active working sets exceed physical RAM, the OS swaps pages constantly (**thrashing**) and throughput collapses by 100×.`,
        check: {
          question: 'What hardware structure caches recent virtual-to-physical page translations?',
          options: ['TLB (Translation Lookaside Buffer)', 'ALU', 'NIC', 'BIOS'],
          correctIndex: 0,
          explanation: 'The TLB avoids walking multi-level page tables in RAM on every memory access.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which condition causes a classic deadlock between two threads holding locks A and B?',
        options: ['Circular wait', 'Fast CPU clock', 'Static typing', 'Sorted arrays'],
        correctIndex: 0,
        explanation: 'Consistent lock ordering eliminates circular wait and prevents deadlocks.',
      },
      {
        question: 'Why should you avoid holding a mutex while making a slow HTTP request?',
        options: [
          'It blocks all other threads needing the lock during the entire network wait',
          'HTTP forbids mutexes',
          'TCP resets the connection',
          'Mutexes expire after 2ms',
        ],
        correctIndex: 0,
        explanation: 'Minimize critical sections so unrelated threads stay unblocked.',
      },
      {
        question: 'What happens during a page fault when accessing a valid lazily-loaded page?',
        options: [
          'The OS loads the missing page from disk into RAM and updates the page table',
          'The CPU permanently shuts down',
          'The file is deleted',
          'All threads exit',
        ],
        correctIndex: 0,
        explanation: 'Demand paging maps and loads pages transparently when first touched.',
      },
      {
        question: 'How does write-ahead journaling protect a file system?',
        options: [
          'It records metadata intent first so recovery stays consistent after sudden power loss',
          'It compresses photos',
          'It blocks all writes',
          'It replaces RAM',
        ],
        correctIndex: 0,
        explanation: 'Replaying or rolling back the journal prevents half-written directory corruption.',
      },
      {
        question: 'Why does MLFQ scheduling work well for general-purpose OS workloads?',
        options: [
          'It rewards short interactive jobs with fast response while avoiding starvation of longer jobs',
          'It always runs one task forever',
          'It disables virtual memory',
          'It removes processes randomly',
        ],
        correctIndex: 0,
        explanation: 'Feedback queues adapt priority dynamically from observed CPU burst behavior.',
      },
    ],
  },

  'Machine Learning Engineering': {
    lessonExtras: [
      {
        deepDive: `## Always Keep a Temporal Split When Time Matters
If predicting next month's churn or stock demand, a random shuffle leaks future patterns into the past! Split chronologically (train on older dates, validate on newer dates).`,
        check: {
          question: 'Why should preprocessing scalers be wrapped inside a scikit-learn Pipeline?',
          options: [
            'To guarantee they fit solely on each training fold and prevent test-data leakage',
            'To remove the target column',
            'To skip cross-validation',
            'To double file sizes',
          ],
          correctIndex: 0,
          explanation: 'Pipelines fit transforms only on `X_train` inside every split.',
        },
      },
      {
        deepDive: `## Reading Learning Curves
Plot training vs. validation error as dataset size grows: converging high error points to bias (need better features/capacity); a persistent wide gap points to variance (need more data or stronger regularization).`,
        check: {
          question: 'Which regularization penalty tends to drive irrelevant feature weights to exactly zero?',
          options: ['L1 (Lasso)', 'No regularization', 'Dropout on SQL tables', 'Zero epochs'],
          correctIndex: 0,
          explanation: 'L1 geometry favors sparse solutions along the coordinate axes.',
        },
      },
      {
        deepDive: `## Feature Importance Caution
Tree split-count importance favors high-cardinality numeric features. Use **permutation importance** or **SHAP** on a held-out validation set for more honest explanations.`,
        check: {
          question: 'How does gradient boosting combine trees compared to a Random Forest?',
          options: [
            'Boosting trains trees sequentially to correct prior errors; Random Forest averages independent trees',
            'Boosting ignores labels',
            'Random Forest cannot classify',
            'They are identical algorithms',
          ],
          correctIndex: 0,
          explanation: 'Sequential residual fitting drives down bias, while bagging reduces variance.',
        },
      },
      {
        deepDive: `## Calibration Matters
If a model outputs \`0.80\` probability, ~80% of those items should truly be positive. Check reliability curves when feeding probabilities into downstream pricing or risk formulas.`,
        check: {
          question: 'Which metric measures how many actual positive cases a classifier successfully caught?',
          options: ['Recall', 'Accuracy', 'Epoch count', 'Variance'],
          correctIndex: 0,
          explanation: 'Recall = True Positives / (True Positives + False Negatives).',
        },
      },
      {
        deepDive: `## Shadow Deployments
Before letting a new model drive live decisions, run it in **shadow mode** logging predictions beside the current model to compare latency and distributions safely.`,
        check: {
          question: 'What is data drift in a deployed ML system?',
          options: [
            'Live input feature distributions shift away from what the model saw during training',
            'A syntax error in Python',
            'Running out of CSS colors',
            'An expired TLS cert',
          ],
          correctIndex: 0,
          explanation: 'Drifting real-world distributions silently degrade accuracy even when code never changed.',
        },
      },
    ],
    quiz: [
      {
        question: 'High training accuracy with poor validation accuracy signals:',
        options: ['Overfitting', 'Underfitting', 'Zero variance', 'Perfect scaling'],
        correctIndex: 0,
        explanation: 'Overfitting memorizes training noise and generalizes poorly to unseen data.',
      },
      {
        question: 'When predicting future user behavior with timestamps, how should you split train and test sets?',
        options: [
          'Randomly shuffle all rows including future dates into training',
          'Split chronologically so test dates come strictly after training dates',
          'Use the exact same set for both',
          'Drop the timestamp without checking',
        ],
        correctIndex: 1,
        explanation: 'Random splits on time-series data leak future information backward.',
      },
      {
        question: 'On a 99:1 imbalanced fraud dataset, why is plain accuracy misleading?',
        options: [
          'Always predicting "not fraud" hits 99% accuracy while missing every fraud case',
          'Accuracy cannot exceed 50%',
          'Fraud rows cannot be counted',
          'Logistic regression ignores labels',
        ],
        correctIndex: 0,
        explanation: 'Precision, recall, F1, and PR-AUC capture minority-class performance honestly.',
      },
      {
        question: 'Which regularization penalty shrinks weights smoothly without usually zeroing them out?',
        options: ['L2 (Ridge)', 'Random dropping of labels', 'Shuffle', 'Sorting'],
        correctIndex: 0,
        explanation: 'L2 penalizes squared weights, reducing variance across correlated features.',
      },
      {
        question: 'Why run a new ML model in shadow mode first?',
        options: [
          'To measure live latency and output distributions safely before impacting users',
          'To delete old logs',
          'To disable monitoring',
          'To skip validation data',
        ],
        correctIndex: 0,
        explanation: 'Shadow traffic validates real-world behavior with zero user-facing blast radius.',
      },
    ],
  },

  'Cybersecurity & Ethical Hacking': {
    lessonExtras: [
      {
        deepDive: `## Least Privilege Everywhere
Give API services, CI runners, and database users **only** the permissions they genuinely require—never shared cluster-admin credentials for routine reads.`,
        check: {
          question: 'When is the cheapest and most effective moment to fix a security design flaw?',
          options: [
            'After a public breach',
            'During early threat modeling before code is written',
            'Never',
            'Only in frontend CSS',
          ],
          correctIndex: 1,
          explanation: 'Early threat modeling prevents flawed trust boundaries from shipping in the first place.',
        },
      },
      {
        deepDive: `## Password Policy Basics
Prefer length (passphrases ≥ 12 chars) and compromised-password checks over frustrating symbol rules that push users to write \`Passw0rd!\`.`,
        check: {
          question: 'Why must passwords be hashed with bcrypt or Argon2id instead of fast SHA-256?',
          options: [
            'Slow, salted memory/CPU-hard hashes dramatically slow down brute-force cracking',
            'SHA-256 cannot hash strings',
            'bcrypt encrypts URLs',
            'Argon2id stores plaintext for recovery',
          ],
          correctIndex: 0,
          explanation: 'Fast hashes let modern GPUs test billions of guesses per second.',
        },
      },
      {
        deepDive: `## Security Headers Quick Wins
Adding \`helmet\` in Express enables safe defaults like \`X-Content-Type-Options: nosniff\`, \`Strict-Transport-Security\`, and tighter frame/CSP protections in one line.`,
        check: {
          question: 'What prevents attackers from injecting malicious scripts into rendered HTML (XSS)?',
          options: [
            'Context-aware output escaping and avoiding unsafe raw HTML sinks',
            'Storing passwords in cookies',
            'Using wider buttons',
            'Disabling HTTPS',
          ],
          correctIndex: 0,
          explanation: 'Escaping neutralizes untrusted markup so browsers treat it strictly as text.',
        },
      },
      {
        deepDive: `## Defending Against Brute Force
Pair generic error responses (\`Invalid email or password\`) with per-IP/account rate limiting and exponential lockouts on login endpoints.`,
        check: {
          question: 'What is an IDOR (Insecure Direct Object Reference) vulnerability?',
          options: [
            'Accessing another user’s resource simply by modifying its ID in the URL when ownership checks are missing',
            'Using HTTPS on localhost',
            'Formatting JSON nicely',
            'Compressing PNG logos',
          ],
          correctIndex: 0,
          explanation: 'Every protected lookup must verify both identity AND ownership/role on the server.',
        },
      },
      {
        deepDive: `## Secret Scanning
Enable GitHub push protection / pre-commit secret scanning so accidental \`MONGO_URI\` or API key commits get blocked before leaving your laptop.`,
        check: {
          question: 'If a real database password is accidentally pushed to a public Git repo, what must you do first?',
          options: [
            'Rotate/revoke the credential immediately (deleting the commit alone is not enough)',
            'Just rename the file',
            'Add a comment saying "ignore this"',
            'Wait a month',
          ],
          correctIndex: 0,
          explanation: 'Automated bots scrape public commits within seconds; leaked secrets must be rotated.',
        },
      },
    ],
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
      {
        question: 'Why should login return the exact same message for unknown email vs. wrong password?',
        options: [
          'To prevent user enumeration attacks',
          'To save JSON bytes',
          'Because MongoDB cannot tell them apart',
          'To break autofill',
        ],
        correctIndex: 0,
        explanation: 'Distinguishing both reveals which email addresses have accounts on your platform.',
      },
      {
        question: 'Where must role-based access control (RBAC) be enforced?',
        options: [
          'Only by hiding buttons in React',
          'On the backend server middleware for every protected endpoint',
          'In README.md',
          'Inside CSS media queries',
        ],
        correctIndex: 1,
        explanation: 'Attackers can call APIs directly with curl/Postman, bypassing client UI completely.',
      },
      {
        question: 'Which vulnerability occurs when raw user input is concatenated directly into a database query string?',
        options: ['Injection (SQL/NoSQL)', 'Overfitting', 'Caching', 'Normalization'],
        correctIndex: 0,
        explanation: 'Always use parameterized queries or strict schema-typed query builders.',
      },
      {
        question: 'Which Express configuration mistake weakens security?',
        options: [
          'Allowlisting known frontend origins in CORS',
          'Leaving `app.use(cors())` wide open or reflecting arbitrary origins with credentials enabled',
          'Returning generic 500 messages',
          'Validating ObjectIds',
        ],
        correctIndex: 1,
        explanation: 'Restrict CORS origins explicitly to prevent untrusted sites abusing authenticated requests.',
      },
    ],
  },

  'Distributed Systems & Microservices': {
    lessonExtras: [
      {
        deepDive: `## Tail Latency Amplifies in Fan-Out
If one page calls 20 microservices in parallel, even a 1% slow call per service means ~18% of requests hit that slow tail! Enforce strict budgets and graceful fallbacks.`,
        check: {
          question: 'Why add random jitter to exponential backoff retries?',
          options: [
            'To spread retries out and avoid synchronized thundering-herd spikes hitting a recovering service',
            'To disable timeouts',
            'To randomize HTTP verbs',
            'To compress payloads',
          ],
          correctIndex: 0,
          explanation: 'Jitter breaks synchronized retry waves that would otherwise keep knocking the server down.',
        },
      },
      {
        deepDive: `## Read-Your-Own-Writes Consistency
Even with eventual consistency across read replicas, route a user's reads right after their own write back to the primary for a few seconds so edits never seem to "disappear".`,
        check: {
          question: 'In the CAP theorem, when a network partition (P) occurs, what tradeoff must a system choose between?',
          options: ['Consistency vs. Availability', 'CPU vs. CSS', 'JSON vs. XML', 'REST vs. HTML'],
          correctIndex: 0,
          explanation: 'Nodes cannot both guarantee latest data and accept conflicting writes while cut off from each other.',
        },
      },
      {
        deepDive: `## Virtual Nodes in Consistent Hashing
Adding multiple virtual ring tokens per physical server smooths uneven hash distribution when clusters contain small numbers of nodes.`,
        check: {
          question: 'Why does consistent hashing outperform simple `hash(key) % N` when scaling shard counts?',
          options: [
            'Only ~1/N of keys need to move when adding or removing a node instead of nearly all keys',
            'It eliminates disks completely',
            'It enforces strong ACID transactions automatically',
            'It disables caching',
          ],
          correctIndex: 0,
          explanation: 'Modulo hashing remaps almost every key whenever N changes.',
        },
      },
      {
        deepDive: `## Dead-Letter Queues (DLQ)
Route poison messages that fail repeatedly to a DLQ for inspection and replay instead of blocking healthy queue consumers infinitely.`,
        check: {
          question: 'What is the purpose of a dead-letter queue (DLQ)?',
          options: [
            'Quarantine messages that repeatedly fail processing so they can be inspected without stalling healthy traffic',
            'Delete databases automatically',
            'Speed up CSS animations',
            'Replace authentication',
          ],
          correctIndex: 0,
          explanation: 'DLQs isolate failing payloads cleanly for debugging and safe replay.',
        },
      },
      {
        deepDive: `## Circuit Breakers
When a downstream dependency keeps failing, **trip the circuit breaker** to fail fast (or return cached fallback data) instead of exhausting every caller thread waiting on timeouts.`,
        check: {
          question: 'Which observability signal follows a single user request hop by hop across multiple microservices?',
          options: ['Distributed trace', 'Static README', 'Git commit message', 'CSS sourcemap'],
          correctIndex: 0,
          explanation: 'Traces correlate spans using a shared trace ID to pinpoint latency bottlenecks.',
        },
      },
    ],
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
      {
        question: 'What happens if an API server retries failed calls immediately with zero backoff?',
        options: [
          'It fixes outages instantly',
          'It creates a retry storm that amplifies load on an already struggling service',
          'It shrinks database size',
          'It rotates JWT secrets',
        ],
        correctIndex: 1,
        explanation: 'Use exponential backoff with jitter and bounded retry counts.',
      },
      {
        question: 'Which pattern stops a failing downstream service from exhausting caller threads?',
        options: ['Circuit breaker', 'String concatenation', 'Global variables', 'Unbounded queues'],
        correctIndex: 0,
        explanation: 'Circuit breakers fail fast once failure thresholds trip, letting dependencies recover.',
      },
      {
        question: 'Why track p95 and p99 latency instead of only average latency?',
        options: [
          'Averages hide slow outliers experienced by your busiest or unluckiest users',
          'p99 is always zero',
          'Averages are illegal in JSON',
          'Prometheus forbids averages',
        ],
        correctIndex: 0,
        explanation: 'Tail percentiles reveal real latency pain across large requests and skewed workloads.',
      },
      {
        question: 'Why route a user to the primary DB briefly right after they submit an edit?',
        options: [
          'To guarantee read-your-own-writes consistency despite replica lag',
          'To disable indexing',
          'To bypass authentication',
          'To delete old backups',
        ],
        correctIndex: 0,
        explanation: 'Users immediately see their own changes without forcing global strong consistency.',
      },
    ],
  },

  'Deep Learning & Generative AI': {
    lessonExtras: [
      {
        deepDive: `## Learning Rate Is the Most Important Hyperparameter
Too high → loss explodes/oscillates; too low → training crawls or stalls. Pair **linear warmup** with **cosine decay** for smooth convergence.`,
        check: {
          question: 'What is the fastest sanity check before running a long deep-learning training job?',
          options: [
            'Verify the model can overfit one tiny batch to near-zero loss',
            'Skip checking labels',
            'Train for 100 epochs blindly',
            'Remove all activation functions',
          ],
          correctIndex: 0,
          explanation: 'If a model cannot memorize 1 tiny batch, there is almost certainly a bug in code or loss setup.',
        },
      },
      {
        deepDive: `## KV Caching at Inference
During token-by-token generation, caching past Keys and Values avoids recomputing attention over the entire prompt prefix—dramatically cutting latency per generated token.`,
        check: {
          question: 'Why do autoregressive LLMs apply causal masking inside self-attention?',
          options: [
            'To prevent earlier tokens from attending to future tokens during training',
            'To shrink vocabulary size',
            'To remove positional embeddings',
            'To convert text into SQL',
          ],
          correctIndex: 0,
          explanation: 'Causal masking preserves left-to-right next-token prediction integrity.',
        },
      },
      {
        deepDive: `## Hybrid Retrieval Wins in Practice
Dense vector embeddings shine on paraphrased concepts, while **BM25 keyword search** excels on exact identifiers (error codes, function names, certificate IDs). Combining both via Reciprocal Rank Fusion (RRF) beats either alone!`,
        check: {
          question: 'Why combine BM25 keyword search with vector search in production RAG?',
          options: [
            'Vectors capture semantic meaning while BM25 catches exact codes, acronyms, and identifiers',
            'BM25 generates images',
            'Vectors cannot handle English words',
            'To double hallucinations',
          ],
          correctIndex: 0,
          explanation: 'Hybrid search covers both conceptual similarity and exact lexical matches.',
        },
      },
      {
        deepDive: `## Prompt Injection Hygiene
Never concatenate raw untrusted PDF text or user input directly alongside privileged instructions without strict framing and server-side tool parameter validation.`,
        check: {
          question: 'Why prefer JSON Schema structured outputs over parsing free-form LLM prose with regex?',
          options: [
            'Schema-constrained generation guarantees predictable, machine-validated field names and types',
            'Regex cannot match letters',
            'JSON disables tokenization',
            'Structured outputs are never logged',
          ],
          correctIndex: 0,
          explanation: 'Typed schemas eliminate brittle parsing failures in downstream application code.',
        },
      },
      {
        deepDive: `## Cost-Aware Model Routing
Benchmark a fast smaller model against your flagship model on your golden eval set—many classification, extraction, and short Q&A steps match quality at a fraction of latency and cost.`,
        check: {
          question: 'In a RAG evaluation suite, what does "faithfulness / grounding" measure?',
          options: [
            'Whether claims in the generated answer are truly supported by the retrieved context',
            'How polite the greeting sounds',
            'Total image size',
            'Whether JSON uses tabs',
          ],
          correctIndex: 0,
          explanation: 'Faithfulness directly catches unsupported claims and hallucinations.',
        },
      },
    ],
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
      {
        question: 'Why do transformer models require positional encodings (like RoPE)?',
        options: [
          'Self-attention by itself is permutation-invariant and has no built-in sense of token order',
          'To skip tokenization',
          'To encrypt weights',
          'To reduce dataset size',
        ],
        correctIndex: 0,
        explanation: 'Positional encodings let the model distinguish "dog bites man" from "man bites dog".',
      },
      {
        question: 'How does KV caching speed up autoregressive LLM generation?',
        options: [
          'It caches past attention Keys/Values so the prefix isn’t recomputed for every new token',
          'It deletes previous context',
          'It skips softmax completely',
          'It disables GPUs',
        ],
        correctIndex: 0,
        explanation: 'KV caching turns quadratic prefix recomputation into linear per-step updates.',
      },
      {
        question: 'If a RAG system returns wrong answers because the right document wasn’t retrieved, what should you improve first?',
        options: [
          'Chunking strategy, metadata filters, and retrieval (hybrid search/reranking)',
          'Frontend button color',
          'Increasing temperature to 2.0',
          'Deleting evaluations',
        ],
        correctIndex: 0,
        explanation: 'No prompt tweak can fix missing source context.',
      },
      {
        question: 'What should happen before executing an LLM-initiated tool call that deletes user data?',
        options: [
          'Run deterministic server-side authorization, schema validation, and explicit confirmation',
          'Execute immediately without checking role',
          'Trust the prompt text blindly',
          'Store the key in HTML',
        ],
        correctIndex: 0,
        explanation: 'Always enforce least privilege and validation outside the language model.',
      },
    ],
  },

  'System Design & Software Architecture': {
    lessonExtras: [
      {
        deepDive: `## Always Surface Bottlenecks
Don't optimize every component—identify whether your workload is **read-heavy**, **write-heavy**, **CPU-bound**, or **storage-bound** first.`,
        check: {
          question: 'Why separate functional from non-functional requirements before drawing system architecture?',
          options: [
            'Non-functional constraints (latency, scale, consistency) dictate the right storage and topology tradeoffs',
            'Functional requirements are ignored',
            'It skips testing',
            'Diagrams forbid databases',
          ],
          correctIndex: 0,
          explanation: 'A 100-user internal tool and a 10M-user feed need completely different architectures.',
        },
      },
      {
        deepDive: `## Why Cursor Pagination Scales
\`SKIP 100000\` forces databases to scan and discard 100k rows first. Cursor pagination (\`WHERE _id > lastSeenId LIMIT 20\`) jumps straight via index in constant time!`,
        check: {
          question: 'Why keep API application servers stateless?',
          options: [
            'So traffic can be load-balanced across any replica and scaled horizontally effortlessly',
            'To forbid databases',
            'To disable authentication',
            'To force single-server limits',
          ],
          correctIndex: 0,
          explanation: 'Externalizing session/persistent state eliminates sticky-server fragility.',
        },
      },
      {
        deepDive: `## Preventing Cache Stampedes
When a wildly popular cache key expires, thousands of simultaneous requests miss and hammer the database at once. Use **request coalescing (singleflight)** or slight TTL jitter.`,
        check: {
          question: 'In cache-aside architecture, what happens on a cache miss?',
          options: [
            'The app reads from the primary database, populates the cache with a TTL, and returns the data',
            'The app deletes the database',
            'The app returns 404 permanently',
            'The browser restarts',
          ],
          correctIndex: 0,
          explanation: 'Cache-aside lazily warms hot items while keeping the database as source of truth.',
        },
      },
      {
        deepDive: `## Designing Reliable Real-Time Delivery
Persist every chat message to durable storage **before** acknowledging delivery to the sender, and assign monotonic sequence IDs so reconnecting clients can fetch missed messages cleanly.`,
        check: {
          question: 'Why do huge social platforms often use hybrid fan-out for news feeds?',
          options: [
            'Push keeps normal feeds fast while pull avoids massive write spikes when celebrities post',
            'Databases forbid joins for regular users',
            'WebSockets only work for celebrities',
            'Hybrid disables caching',
          ],
          correctIndex: 0,
          explanation: 'Skewed follower distributions make pure push prohibitively expensive for top accounts.',
        },
      },
      {
        deepDive: `## Keeping ADRs Lightweight
Store short markdown ADRs right alongside code in \`docs/adr/0001-database.md\` so architectural context ships through pull requests like software.`,
        check: {
          question: 'Which section of an Architecture Decision Record prevents teams from endlessly re-debating rejected options?',
          options: ['Alternatives Considered & Rationale', 'Font size', 'Logo colors', 'License year'],
          correctIndex: 0,
          explanation: 'Recording why alternatives were rejected keeps future reviews grounded in real constraints.',
        },
      },
    ],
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
      {
        question: 'Why does cursor-based pagination outperform large `OFFSET` pagination?',
        options: [
          'It jumps directly to the next index position instead of scanning and discarding skipped rows',
          'It skips sorting permanently',
          'It disables HTTPS',
          'It deletes older records',
        ],
        correctIndex: 0,
        explanation: 'Large offsets degrade linearly (`O(offset + limit)`), while cursors stay indexed and fast.',
      },
      {
        question: 'What causes a cache stampede (thundering herd)?',
        options: [
          'A hot cache key expiring while thousands of concurrent requests simultaneously query the DB',
          'Too much disk space',
          'Static HTML pages',
          'Strong password hashing',
        ],
        correctIndex: 0,
        explanation: 'TTL jitter, locking/singleflight, or background refresh prevent sudden DB spikes.',
      },
      {
        question: 'When should a team introduce a specialized store like OpenSearch or Redis?',
        options: [
          'On day one for every tiny prototype',
          'When measurements show the primary database hits a concrete query or latency bottleneck',
          'Never under any circumstances',
          'Only after rewriting the UI in assembly',
        ],
        correctIndex: 1,
        explanation: 'Every extra datastore adds operational complexity, replication, and sync risk.',
      },
      {
        question: 'In a real-time chat system, when should a message be acknowledged as "sent"?',
        options: [
          'Only after persisting it durably in storage',
          'Before validation',
          'Only if the receiver is online',
          'Never',
        ],
        correctIndex: 0,
        explanation: 'Durable persistence ensures messages survive disconnects and server restarts.',
      },
    ],
  },
};
