// Enrichment: deeper content + 1 Knowledge Check per lesson + 5-question quiz bank (Courses 1-8)
module.exports = {
  'Programming Fundamentals with Python': {
    lessonExtras: [
      {
        deepDive: `## Real-World Workflow Checklist
- Create one folder per project with its own \`.venv\` and \`requirements.txt\`.
- Run \`python -m pip list\` to verify which packages live inside your active environment.
- Inspect bytecode caching: delete \`__pycache__\` safely anytime—Python regenerates it automatically.

## Mini Practice
Run a short script printing \`sys.version\` and \`sys.executable\` to verify your editor and terminal agree on the same interpreter.`,
        check: {
          question: 'What is the main purpose of creating a Python virtual environment (.venv)?',
          options: [
            'To compile Python into C++ machine code',
            'To isolate project dependencies so package versions never conflict',
            'To speed up CPU execution by 10x',
            'To remove the need for a Python interpreter',
          ],
          correctIndex: 1,
          explanation: 'Virtual environments keep each project’s installed packages isolated from the global system Python.',
        },
      },
      {
        deepDive: `## Floating-Point Precision Reality Check
Binary floats cannot represent \`0.1\` or \`0.2\` exactly, so \`0.1 + 0.2 == 0.30000000000000004\`. For currency or financial math, always reach for \`decimal.Decimal("0.1")\` or store integer cents!

## Type Conversion Patterns
- \`int("42")\` converts strings to integers (raises \`ValueError\` if non-numeric).
- \`bool([])\` is \`False\`, while \`bool([0])\` is \`True\` because the list is **non-empty**.`,
        check: {
          question: 'What does 7 // 2 evaluate to in Python?',
          options: ['3.5', '3', '4', '1'],
          correctIndex: 1,
          explanation: 'The // operator performs floor division, returning 3 as an integer quotient.',
        },
      },
      {
        deepDive: `## Loop Patterns Used in Production
- Use \`enumerate(items, start=1)\` when you need both a human-friendly counter and the item.
- Use \`zip(names, scores)\` to walk two parallel collections in lockstep safely.
- Prefer \`any()\` / \`all()\` over manual flag booleans when testing conditions across a sequence.

## Debugging Stuck Loops
If a script hangs, press \`Ctrl+C\` and print your loop condition variables at the top of the \`while\` body to see what stopped changing.`,
        check: {
          question: 'Which numbers are produced by range(2, 6)?',
          options: ['2, 3, 4, 5, 6', '2, 3, 4, 5', '3, 4, 5, 6', '0, 1, 2, 3, 4, 5'],
          correctIndex: 1,
          explanation: 'In Python, range(start, stop) includes start and excludes stop.',
        },
      },
      {
        deepDive: `## Performance Intuition
- \`x in my_list\` scans element by element (\`O(n)\`).
- \`x in my_set\` or \`x in my_dict\` hashes \`x\` directly (\`O(1)\` average).
- Use \`tuple\` for fixed coordinates or composite dictionary keys because tuples are immutable and hashable (lists are not).

## Shallow vs. Deep Copy Trap
Writing \`copy_list = original_list\` does **not** copy the list—both names point to the exact same object! Use \`original_list.copy()\` for a shallow copy or \`copy.deepcopy()\` for nested structures.`,
        check: {
          question: 'Which Python collection guarantees unique elements with O(1) average membership checks?',
          options: ['list', 'tuple', 'set', 'str'],
          correctIndex: 2,
          explanation: 'A set stores unique hashable elements and supports constant-time average `in` lookups.',
        },
      },
      {
        deepDive: `## Writing Self-Documenting Signatures
Type hints (\`name: str\`, \`-> bool\`) help editors autocomplete and catch mismatched arguments early with tools like \`mypy\` or \`pyright\`.

## Why Context Managers Matter
\`\`\`python
with open("notes.txt", "r", encoding="utf-8") as f:
    lines = f.read().splitlines()
\`\`\`
Even if an exception happens inside the \`with\` block, Python automatically closes the file handle.`,
        check: {
          question: 'Why should you avoid mutable default arguments like def add_item(x, items=[]): in Python?',
          options: [
            'Python raises a SyntaxError immediately',
            'The same default list is shared across every call to the function',
            'Lists cannot be passed into functions',
            'It disables return statements',
          ],
          correctIndex: 1,
          explanation: 'Default argument values are evaluated once at function definition time, so mutations persist across calls.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which Python collection provides O(1) average key-value lookups?',
        options: ['list', 'tuple', 'dict', 'str'],
        correctIndex: 2,
        explanation: 'Dictionaries use hash tables for constant-time average key lookups.',
      },
      {
        question: 'Which keyword defines a named reusable function in Python?',
        options: ['func', 'def', 'fn', 'define'],
        correctIndex: 1,
        explanation: 'Python declares named functions with the `def` keyword.',
      },
      {
        question: 'Why should money calculations use Decimal or integer cents instead of float?',
        options: [
          'Floats cannot be printed with f-strings',
          'Binary floats have rounding inaccuracies like 0.1 + 0.2 != 0.3',
          'Floats cannot represent negative values',
          'Decimal runs automatically on GPUs',
        ],
        correctIndex: 1,
        explanation: 'IEEE 754 binary floats cannot represent many base-10 decimals exactly.',
      },
      {
        question: 'What happens if you use a bare `except:` block in production code?',
        options: [
          'It improves runtime speed',
          'It silently swallows unexpected errors and makes debugging harder',
          'It automatically retries failed network requests',
          'It converts exceptions into unit tests',
        ],
        correctIndex: 1,
        explanation: 'Catching specific exception types ensures real bugs and interrupts like Ctrl+C are not hidden.',
      },
      {
        question: 'Which statement guarantees a file handle closes even when an error occurs while reading?',
        options: ['open() without close()', 'with open(...) as f:', 'for line in open():', 'import os'],
        correctIndex: 1,
        explanation: 'The `with` context manager always invokes cleanup (`__exit__`) automatically.',
      },
    ],
  },

  'Web Development Bootcamp': {
    lessonExtras: [
      {
        deepDive: `## Accessibility Quick Audit
- Every informative \`<img>\` needs meaningful \`alt\` text; decorative images use \`alt=""\`.
- Interactive controls must be reachable via \`Tab\` and show a visible \`:focus-visible\` outline.
- Keep heading hierarchy sequential so screen-reader rotor navigation works smoothly.

## SEO Bonus
Proper \`<title>\`, \`<meta name="description">\`, and semantic landmarks help crawlers identify your main page content without guesswork.`,
        check: {
          question: 'Which HTML element is semantically best for an interactive control that submits or triggers an in-page action?',
          options: ['<div onClick>', '<span class="btn">', '<button type="button">', '<section>'],
          correctIndex: 2,
          explanation: 'Native buttons expose proper role, keyboard activation (Enter/Space), and focus semantics automatically.',
        },
      },
      {
        deepDive: `## Preventing Layout Shifts & Overflow
- Always include \`overflow-x: clip\` or constrain wide flex/grid children with \`min-width: 0\`.
- Set \`max-width: 100%; height: auto;\` on images so they shrink gracefully inside narrow mobile columns.
- Prefer \`gap\` on flex/grid containers over messy child margins that break at wrapped edges.`,
        check: {
          question: 'When should you prefer CSS Grid over Flexbox?',
          options: [
            'When aligning buttons inside a single horizontal row',
            'When controlling both rows and columns together in a 2D layout',
            'When changing text color on hover',
            'When hiding elements from screen readers',
          ],
          correctIndex: 1,
          explanation: 'CSS Grid is built for simultaneous row and column control in two-dimensional layouts.',
        },
      },
      {
        deepDive: `## Chaining Methods Cleanly
Because \`filter()\` and \`map()\` return brand-new arrays, you can chain them cleanly—just avoid mutating objects inside the callback unless you clone them first with spread syntax (\`{ ...item, done: true }\`).

## Destructuring Saves Boilerplate
\`const { title, level = "Beginner" } = course;\` pulls fields cleanly with safe fallback defaults.`,
        check: {
          question: 'What does `[1, 2, 3, 4].filter((n) => n % 2 === 0)` return?',
          options: ['[1, 3]', '[2, 4]', '6', '[false, true, false, true]'],
          correctIndex: 1,
          explanation: 'filter() keeps only items for which the predicate returns a truthy value.',
        },
      },
      {
        deepDive: `## Avoiding Race Conditions in UI Search
When a user types quickly, an older slow fetch might resolve *after* a newer fast fetch and overwrite fresh results. Pass an \`AbortController\` signal to \`fetch(url, { signal })\` and abort the previous call on cleanup!

## JSON Error Safety
Before calling \`res.json()\`, check the \`Content-Type\` header includes \`application/json\` so an HTML 502 error page never throws a cryptic JSON parse exception.`,
        check: {
          question: 'How does `fetch()` behave when the server returns HTTP 404 Not Found?',
          options: [
            'It throws an exception automatically',
            'It resolves normally with `res.ok === false`',
            'It retries 3 times automatically',
            'It clears localStorage',
          ],
          correctIndex: 1,
          explanation: 'fetch() only rejects on network failures; HTTP 4xx/5xx responses still resolve with `res.ok === false`.',
        },
      },
      {
        deepDive: `## State Design Principles
- Store the **minimal source of truth**—derive counts, filtered lists, and percentages during render or with \`useMemo\`.
- Avoid putting side effects directly inside render; trigger fetches and subscriptions inside \`useEffect\`.
- Keep components readable: if JSX scrolls past ~180 lines, extract a focused subcomponent.`,
        check: {
          question: 'Why must React state arrays be updated immutably (e.g. `[...items, newItem]`) instead of calling `items.push(newItem)`?',
          options: [
            'push() is deprecated in JavaScript',
            'React checks object reference identity to decide whether to re-render',
            'push() deletes the first item',
            'Arrays cannot hold objects in React',
          ],
          correctIndex: 1,
          explanation: 'Mutating the same array reference prevents React from detecting the change reliably.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which array method returns a new array containing only items matching a test?',
        options: ['forEach()', 'map()', 'filter()', 'push()'],
        correctIndex: 2,
        explanation: 'filter() returns a new array containing only elements that pass the predicate.',
      },
      {
        question: 'Which layout tool excels at two-dimensional row + column control?',
        options: ['CSS Grid', 'float', 'text-align', 'z-index'],
        correctIndex: 0,
        explanation: 'CSS Grid natively manages both rows and columns at once.',
      },
      {
        question: 'What must you check after `await fetch(url)` to detect HTTP 404 or 500 responses?',
        options: ['res.status === 200 only', 'res.ok', 'window.online', 'typeof res'],
        correctIndex: 1,
        explanation: '`res.ok` is true only for 2xx responses, catching all 4xx and 5xx errors cleanly.',
      },
      {
        question: 'Why should React lists use stable unique IDs as `key` props instead of array indexes?',
        options: [
          'Indexes cause SyntaxErrors in JSX',
          'Stable keys prevent UI state mix-ups when items are reordered, filtered, or deleted',
          'Keys are sent directly to MongoDB',
          'CSS Grid requires string keys',
        ],
        correctIndex: 1,
        explanation: 'Indexes shift when items change position, confusing React reconciliation.',
      },
      {
        question: 'Which HTML pairing makes a form input properly accessible to screen readers?',
        options: [
          'Placeholder text alone',
          '<label htmlFor="email"> paired with <input id="email">',
          'Wrapping the input in a <span>',
          'Adding inline color styles',
        ],
        correctIndex: 1,
        explanation: 'Explicit label-to-input association announces field purpose and enlarges the click target.',
      },
    ],
  },

  'SQL & Relational Databases': {
    lessonExtras: [
      {
        deepDive: `## Choosing Keys Thoughtfully
- Use surrogate keys (\`SERIAL\` / \`UUID\`) for primary keys so real-world edits (like changing an email address) never cascade across foreign keys.
- Still enforce \`UNIQUE\` on natural identifiers like \`email\` or \`certificate_code\`.

## Normalization Balance
Normalize to 3NF by default to eliminate update anomalies; denormalize only deliberately when profiling proves a specific read path is bottlenecked.`,
        check: {
          question: 'What does a FOREIGN KEY constraint enforce?',
          options: [
            'Every referenced parent record must exist, preserving referential integrity',
            'All columns must be encrypted with AES',
            'Every table must contain at least 100 rows',
            'Strings are automatically lowercased',
          ],
          correctIndex: 0,
          explanation: 'Foreign keys prevent orphaned child records pointing to non-existent parent rows.',
        },
      },
      {
        deepDive: `## Safe Aggregation Habits
- Remember: \`COUNT(*)\` counts every row, whereas \`COUNT(col)\` skips \`NULL\` values!
- Use \`COALESCE(score, 0)\` when presenting optional metrics in reports so totals stay explicit and readable.`,
        check: {
          question: 'What is the difference between WHERE and HAVING in SQL?',
          options: [
            'WHERE filters rows before grouping; HAVING filters grouped aggregates after GROUP BY',
            'HAVING runs before FROM',
            'WHERE only works on strings',
            'They are identical aliases',
          ],
          correctIndex: 0,
          explanation: 'Individual rows are filtered with WHERE before aggregation, while aggregate conditions require HAVING.',
        },
      },
      {
        deepDive: `## Finding Orphan or Unmatched Rows
A classic analytics query is *"Which courses have zero enrollments?"*:
\`\`\`sql
SELECT c.title
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
WHERE e.id IS NULL;
\`\`\`
This **anti-join** pattern executes fast and expresses intent unmistakably.`,
        check: {
          question: 'Putting a right-table filter like `WHERE e.status = \'active\'` after a LEFT JOIN causes what subtle bug?',
          options: [
            'It sorts results alphabetically',
            'It discards unmatched NULL rows, turning the LEFT JOIN into an INNER JOIN',
            'It drops the primary key',
            'It duplicates every row twice',
          ],
          correctIndex: 1,
          explanation: 'NULL fails `= \'active\'`, so unmatched left rows get filtered out unless moved to the `ON` clause.',
        },
      },
      {
        deepDive: `## Common Window Patterns
- \`ROW_NUMBER()\`: strict 1, 2, 3 numbering (great for "latest record per user").
- \`LAG(col)\` / \`LEAD(col)\`: compare each row against the previous or next row without self-joins!
- Running sums: \`SUM(amount) OVER (ORDER BY created_at)\`.`,
        check: {
          question: 'How does a SQL window function (`OVER()`) differ from `GROUP BY`?',
          options: [
            'Window functions delete duplicate rows permanently',
            'Window functions compute aggregates across partitions without collapsing individual rows',
            'Window functions only work on PostgreSQL versions below 9',
            'GROUP BY cannot use COUNT()',
          ],
          correctIndex: 1,
          explanation: 'Window functions keep every detail row intact while adding analytical columns across the window.',
        },
      },
      {
        deepDive: `## Composite Index Column Order
An index on \`(user_id, created_at)\` accelerates queries filtering by \`user_id\` alone OR \`user_id + created_at\`—but **not** queries filtering by \`created_at\` alone! Put equality columns first, range columns second.

## When NOT to Index
Tiny tables or write-heavy append columns with very low selectivity (like a boolean \`is_active\`) often gain little from standalone indexes.`,
        check: {
          question: 'Which ACID property guarantees that a multi-step transaction either completes fully or rolls back completely?',
          options: ['Atomicity', 'Latency', 'Sharding', 'Pagination'],
          correctIndex: 0,
          explanation: 'Atomicity makes a transaction an all-or-nothing unit of work.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which JOIN keeps all rows from the left table even when no match exists on the right?',
        options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'FULL DELETE'],
        correctIndex: 1,
        explanation: 'LEFT JOIN preserves every row from the left table, filling unmatched right columns with NULL.',
      },
      {
        question: 'How do you correctly test for missing values in a SQL WHERE clause?',
        options: ['WHERE col = NULL', 'WHERE col == ""', 'WHERE col IS NULL', 'WHERE NOT col'],
        correctIndex: 2,
        explanation: 'NULL represents an unknown value; equality checks fail, so SQL uses `IS NULL` / `IS NOT NULL`.',
      },
      {
        question: 'Which clause filters aggregated groups produced by `GROUP BY`?',
        options: ['WHERE', 'HAVING', 'LIMIT', 'DISTINCT'],
        correctIndex: 1,
        explanation: '`HAVING` filters group rows after aggregation has run.',
      },
      {
        question: 'Which command lets you inspect whether a SQL query actually uses an index?',
        options: ['EXPLAIN ANALYZE', 'SHOW TABLES', 'SELECT TOP 1', 'DESCRIBE DATABASE'],
        correctIndex: 0,
        explanation: '`EXPLAIN ANALYZE` runs the query and prints the actual execution plan, scans, and timings.',
      },
      {
        question: 'In a composite index on `(user_id, created_at)`, which query benefits most directly?',
        options: [
          'Filtering by `created_at` alone',
          'Filtering by `user_id` and ordering by `created_at`',
          'Searching inside an unrelated text column',
          'Deleting the table schema',
        ],
        correctIndex: 1,
        explanation: 'B-tree composite indexes satisfy the leftmost prefix rule cleanly.',
      },
    ],
  },

  'Linux & Git Essentials': {
    lessonExtras: [
      {
        deepDive: `## Handy Everyday Shortcuts
- \`cd -\` jumps straight back to your previous directory.
- \`ls -lh\` shows human-readable file sizes (\`KB\`, \`MB\`, \`GB\`).
- \`history | grep docker\` quickly recalls a command you ran earlier.`,
        check: {
          question: 'Which command prints the absolute path of your current directory?',
          options: ['pwd', 'ls -a', 'whoami', 'cat .'],
          correctIndex: 0,
          explanation: '`pwd` stands for "print working directory".',
        },
      },
      {
        deepDive: `## Redirection Patterns for Debugging
- \`command > output.txt 2>&1\` captures *both* normal output and errors into one log file.
- \`tail -f app.log\` streams new log lines live as requests hit your server.`,
        check: {
          question: 'What is the difference between `>` and `>>` in Bash redirection?',
          options: [
            '`>` overwrites the target file; `>>` appends to the end of it',
            '`>>` deletes the file',
            '`>` runs commands in parallel',
            'There is no difference',
          ],
          correctIndex: 0,
          explanation: 'Single `>` truncates and writes fresh content, whereas `>>` preserves existing lines and appends.',
        },
      },
      {
        deepDive: `## SSH Key Best Practices
Generate modern Ed25519 keys with \`ssh-keygen -t ed25519\`, lock down permissions (\`chmod 600 ~/.ssh/id_ed25519\`), and never share your *private* key—only upload the \`.pub\` public key!`,
        check: {
          question: 'Which permission mode allows the file owner to read/write while blocking everyone else?',
          options: ['777', '600', '444', '755'],
          correctIndex: 1,
          explanation: '`600` grants read (4) + write (2) to the owner only, with zero access for group/others.',
        },
      },
      {
        deepDive: `## Inspecting History Clearly
- \`git log --oneline --graph --decorate -n 15\` renders a compact visual branch graph.
- \`git diff --staged\` lets you review every single line before creating a commit.`,
        check: {
          question: 'Which command removes a file from Git tracking without deleting it from your local disk?',
          options: ['git rm -rf file', 'git rm --cached file', 'git clean -fd', 'git reset --hard'],
          correctIndex: 1,
          explanation: '`git rm --cached` unstages/untracks the file in the Git index while leaving your working copy untouched.',
        },
      },
      {
        deepDive: `## Rebasing vs. Merging
- **Merge commit:** Preserves exact branch chronology and never rewrites commits (safest on shared branches).
- **Rebase:** Replays local feature commits cleanly on top of the latest \`main\` for a crisp linear history—only rebase commits you haven't shared!`,
        check: {
          question: 'Which Git command safely undoes an already-pushed commit on a shared branch without rewriting history?',
          options: ['git push --force', 'git revert <commit>', 'git reset --hard HEAD~1', 'rm -rf .git'],
          correctIndex: 1,
          explanation: '`git revert` appends a new inverse commit, preserving shared history safely.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which command displays the current branch and uncommitted changes in Git?',
        options: ['git status', 'git init', 'git push', 'git clone'],
        correctIndex: 0,
        explanation: 'git status summarizes staged, unstaged, and untracked files along with the active branch.',
      },
      {
        question: 'What does `|` (pipe) do in a Linux shell?',
        options: [
          'Connects stdout of the left command to stdin of the right command',
          'Deletes both files',
          'Compresses a folder into a ZIP',
          'Switches user accounts',
        ],
        correctIndex: 0,
        explanation: 'Pipes stream text output directly from one utility into the next.',
      },
      {
        question: 'Why should private SSH keys be set to `chmod 600`?',
        options: [
          'To make SSH reject everyone including you',
          'To restrict access exclusively to the owner (OpenSSH refuses world-readable keys)',
          'To allow public downloads',
          'To disable encryption',
        ],
        correctIndex: 1,
        explanation: 'OpenSSH rejects private keys accessible by group or other users.',
      },
      {
        question: 'Which command removes accidentally tracked `backend/.env` from Git while keeping it locally?',
        options: ['rm backend/.env', 'git rm --cached backend/.env', 'git push --force', 'chmod 000 backend/.env'],
        correctIndex: 1,
        explanation: '`--cached` removes the file only from Git’s tracking index.',
      },
      {
        question: 'What is the safest way to undo a bad commit already merged to `main`?',
        options: ['git revert <sha>', 'git reset --hard', 'Delete the repository', 'Force-push an empty branch'],
        correctIndex: 0,
        explanation: 'Reverting creates a traceable undo commit without breaking teammates’ branch history.',
      },
    ],
  },

  'C & C++ Systems Programming': {
    lessonExtras: [
      {
        deepDive: `## Separate Compilation Scales Large Codebases
Header files (\`.hpp\`) declare interfaces with include guards (\`#pragma once\`), while source files (\`.cpp\`) hold definitions so unchanged files don't recompile during incremental builds.`,
        check: {
          question: 'Which compilation stage resolves symbols across multiple object (.o) files into one executable?',
          options: ['Preprocessor', 'Assembler', 'Linker', 'Formatter'],
          correctIndex: 2,
          explanation: 'The linker connects function/variable references across object files and libraries.',
        },
      },
      {
        deepDive: `## Const Correctness
Passing large structs by \`const T&\` avoids copying bytes while guaranteeing the callee cannot accidentally mutate the caller's data.`,
        check: {
          question: 'What is a dangling pointer in C/C++?',
          options: [
            'A pointer holding the address of memory that has already been freed or gone out of scope',
            'A pointer initialized to nullptr',
            'A pointer to a global constant',
            'An array of strings',
          ],
          correctIndex: 0,
          explanation: 'Dereferencing a dangling pointer causes undefined behavior and hard-to-trace crashes.',
        },
      },
      {
        deepDive: `## Valgrind & Sanitizers in CI
Running your test suite with **AddressSanitizer (ASan)** and **UndefinedBehaviorSanitizer (UBSan)** in CI catches silent out-of-bounds reads and integer overflows long before users hit them.`,
        check: {
          question: 'Which compiler flag enables AddressSanitizer in GCC/Clang to detect memory leaks and use-after-free bugs?',
          options: ['-O0', '-fsanitize=address', '-Wall-only', '-no-std'],
          correctIndex: 1,
          explanation: '`-fsanitize=address` instruments memory accesses to catch overflows, leaks, and use-after-free errors.',
        },
      },
      {
        deepDive: `## Prefer make_unique Over raw new
\`std::make_unique<Widget>(args...)\` is exception-safe and keeps raw \`new\` completely out of application code.`,
        check: {
          question: 'Which smart pointer breaks circular reference cycles between two `std::shared_ptr` owners?',
          options: ['std::weak_ptr', 'void*', 'std::array', 'malloc()'],
          correctIndex: 0,
          explanation: '`std::weak_ptr` observes a shared object without incrementing its strong reference count.',
        },
      },
      {
        deepDive: `## Avoiding Hidden Copies in Range Loops
Write \`for (const auto& item : items)\` instead of \`for (auto item : items)\` when iterating over vectors of strings or large structs so you read by reference instead of cloning each element.`,
        check: {
          question: 'Why does `std::vector` typically outperform `std::list` in real benchmarks?',
          options: [
            'Contiguous memory layout maximizes CPU cache locality',
            'std::list is not part of C++',
            'std::vector skips bounds completely',
            'std::vector stores elements on disk',
          ],
          correctIndex: 0,
          explanation: 'Modern CPUs prefetch contiguous arrays into cache lines far faster than chasing scattered heap pointers.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which smart pointer expresses exclusive ownership of a heap resource?',
        options: ['std::unique_ptr', 'std::shared_ptr', 'std::weak_ptr', 'raw void*'],
        correctIndex: 0,
        explanation: 'std::unique_ptr enforces single ownership and frees the resource deterministically on scope exit.',
      },
      {
        question: 'What does RAII stand for in C++?',
        options: [
          'Resource Acquisition Is Initialization',
          'Random Access Integer Indexing',
          'Runtime API Isolation Interface',
          'Recursive Array Iteration Input',
        ],
        correctIndex: 0,
        explanation: 'RAII ties resource ownership directly to object scope and destructors.',
      },
      {
        question: 'Why should you avoid returning a pointer to a local stack variable?',
        options: [
          'It compiles slower',
          'Its stack frame is destroyed on return, leaving a dangling pointer',
          'Local variables cannot be integers',
          'Stack memory is read-only',
        ],
        correctIndex: 1,
        explanation: 'Accessing stack memory after the function returns is undefined behavior.',
      },
      {
        question: 'Which loop avoids copying strings unnecessarily when iterating over `std::vector<std::string>`?',
        options: [
          'for (auto s : vec)',
          'for (const auto& s : vec)',
          'for (std::string s = vec)',
          'while (vec)',
        ],
        correctIndex: 1,
        explanation: 'Iterating by `const auto&` borrows each element without allocating copies.',
      },
      {
        question: 'What does `std::move` actually do?',
        options: [
          'Immediately copies bytes across threads',
          'Casts an object to an rvalue reference to enable transferring internal resources instead of copying',
          'Deletes the variable from RAM',
          'Encrypts the object',
        ],
        correctIndex: 1,
        explanation: '`std::move` itself moves nothing—it permits move constructors/assignments to steal buffers.',
      },
    ],
  },

  'Data Structures & Algorithms': {
    lessonExtras: [
      {
        deepDive: `## Rule of Thumb for Time Limits
Most online judges and backend latency budgets handle roughly **~10⁷–10⁸ simple operations per second**:
- \`n = 100\` → \`O(n³)\` fits easily.
- \`n = 10⁴\` → aim for \`O(n log n)\` or better.
- \`n = 10⁵–10⁶\` → requires \`O(n log n)\` or \`O(n)\`.`,
        check: {
          question: 'Which growth rate scales the best as input size n becomes very large?',
          options: ['O(n²)', 'O(n log n)', 'O(log n)', 'O(2^n)'],
          correctIndex: 2,
          explanation: 'Logarithmic time grows very slowly—even for n = 1,000,000, log2(n) is only about 20 steps.',
        },
      },
      {
        deepDive: `## When Sliding Window Applies
Whenever a problem asks for the **longest/shortest contiguous subarray or substring** satisfying a monotonic condition (like "at most K distinct characters"), expand the right edge and shrink the left edge in \`O(n)\` total time.`,
        check: {
          question: 'Using a hash map to solve Two Sum improves time complexity from O(n²) down to:',
          options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'],
          correctIndex: 1,
          explanation: 'Each element is visited once with O(1) average complement lookup.',
        },
      },
      {
        deepDive: `## Overflow-Safe Midpoint
Always compute \`mid = lo + (hi - lo) // 2\` (especially in C++/Java) to avoid signed integer overflow when \`lo + hi\` exceeds \`INT_MAX\`.`,
        check: {
          question: 'Which two parts are mandatory in every terminating recursive function?',
          options: [
            'A base case and a recursive step shrinking toward it',
            'A hash map and a mutex',
            'Two nested loops',
            'A global variable',
          ],
          correctIndex: 0,
          explanation: 'Without a base case and progress toward it, recursion overflows the call stack.',
        },
      },
      {
        deepDive: `## Top-K Trick
To find the **K largest** items in a stream of \`n\` numbers, maintain a **min-heap of size K** (\`O(n log K)\` time, \`O(K)\` space) instead of sorting the entire stream!`,
        check: {
          question: 'Which tree traversal visits nodes of a Binary Search Tree in sorted ascending order?',
          options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
          correctIndex: 1,
          explanation: 'Inorder (Left → Root → Right) yields sorted keys on a valid BST.',
        },
      },
      {
        deepDive: `## Recognizing DP Signals
Ask two questions:
1. **Optimal substructure:** Does the best answer depend on best answers to smaller subproblems?
2. **Overlapping subproblems:** Does plain recursion solve the exact same state repeatedly?
If both are yes, memoization or tabulation applies cleanly.`,
        check: {
          question: 'Which graph traversal guarantees the shortest path in an unweighted graph?',
          options: ['DFS', 'BFS', 'Inorder traversal', 'Selection sort'],
          correctIndex: 1,
          explanation: 'BFS explores nodes in increasing distance layers from the source.',
        },
      },
    ],
    quiz: [
      {
        question: 'What is the time complexity of binary search on a sorted array of n items?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 1,
        explanation: 'Binary search halves the search space on each comparison, giving O(log n) time.',
      },
      {
        question: 'Which data structure is best suited for implementing BFS?',
        options: ['Stack', 'Queue', 'Min-heap only', 'Adjacency matrix only'],
        correctIndex: 1,
        explanation: 'A FIFO queue visits vertices strictly level by level.',
      },
      {
        question: 'To find the K largest elements in a huge stream, which structure uses only O(K) extra space?',
        options: ['Sorting the entire stream', 'A min-heap of size K', 'A linked list', 'A full matrix'],
        correctIndex: 1,
        explanation: 'The smallest of the top K sits at the min-heap root for instant eviction.',
      },
      {
        question: 'Which two properties indicate a problem fits Dynamic Programming?',
        options: [
          'Unsorted strings and random numbers',
          'Optimal substructure and overlapping subproblems',
          'Strict FIFO ordering only',
          'Constant input size',
        ],
        correctIndex: 1,
        explanation: 'Caching pays off when subproblems recur and combine into global optima.',
      },
      {
        question: 'Why does Dijkstra’s algorithm require non-negative edge weights?',
        options: [
          'Negative weights cannot be stored in RAM',
          'Once a node is popped as settled, a negative edge later could offer an even shorter path',
          'It only runs on trees',
          'Queues reject negative numbers',
        ],
        correctIndex: 1,
        explanation: 'Dijkstra assumes path costs never decrease when extending a path.',
      },
    ],
  },

  'Full-Stack React & Node.js': {
    lessonExtras: [
      {
        deepDive: `## Idempotency & Clean Status Codes
- \`GET\`, \`PUT\`, and \`DELETE\` should be **idempotent** (repeating them leaves server state unchanged).
- Expose a tiny \`GET /api/health\` endpoint reporting both app uptime and database connectivity for monitors and deploy checks.`,
        check: {
          question: 'Where should Express 404 and centralized error-handling middleware be mounted?',
          options: [
            'Before express.json()',
            'After all API route mounts',
            'Inside React index.js',
            'After restarting Node',
          ],
          correctIndex: 1,
          explanation: 'Express executes middleware in registration order, so fallbacks and error handlers go last.',
        },
      },
      {
        deepDive: `## Guarding Against Stale Nested Data
When you update or delete a parent document (like deleting a \`Course\`), cascade cleanup its dependent \`Enrollment\` and \`Certificate\` records cleanly so dashboards never render broken orphan rows.`,
        check: {
          question: 'Why add a compound unique index on `{ user: 1, course: 1 }` in an Enrollment collection?',
          options: [
            'To allow unlimited duplicate enrollments',
            'To prevent the same user enrolling in the same course twice even under concurrent requests',
            'To sort courses alphabetically',
            'To disable Mongoose validation',
          ],
          correctIndex: 1,
          explanation: 'Database-level unique indexes eliminate check-then-insert race conditions.',
        },
      },
      {
        deepDive: `## Session Security Hygiene
- Keep JWT secrets strictly in environment variables (never committed to Git).
- Always re-verify user existence and role from the DB inside middleware so revoked admins or deleted users lose access immediately.`,
        check: {
          question: 'What role should public `POST /api/auth/register` always assign to newly created accounts?',
          options: [
            'Whatever `req.body.role` asks for',
            'Always the lowest-privilege `user` role',
            'Always `admin`',
            'Leave undefined',
          ],
          correctIndex: 1,
          explanation: 'Trusting client-supplied roles allows trivial privilege escalation.',
        },
      },
      {
        deepDive: `## Validating Input Shapes Early
Explicitly cast and trim strings, validate email regexes, clamp numeric bounds (\`0..100\`), and check \`mongoose.Types.ObjectId.isValid(id)\` before querying to avoid ugly CastErrors.`,
        check: {
          question: 'Which HTTP status code best matches a MongoDB duplicate key (11000) conflict on registration?',
          options: ['200 OK', '409 Conflict', '503 Service Unavailable', '302 Found'],
          correctIndex: 1,
          explanation: '409 Conflict indicates the request conflicts with existing resource state (such as a taken email).',
        },
      },
      {
        deepDive: `## Clean UX During Session Hydration
Show a subtle loading indicator while \`GET /api/auth/me\` resolves on refresh instead of immediately flashing \`/login\` and bouncing the user back once the token validates.`,
        check: {
          question: 'Why should frontend API calls read the backend URL from `REACT_APP_API_URL` instead of hardcoding `http://localhost:5000`?',
          options: [
            'So the same build works seamlessly across local, staging, and production deployments',
            'Hardcoded URLs are banned in Chrome',
            'Environment variables bypass CORS',
            'It doubles JSON parsing speed',
          ],
          correctIndex: 0,
          explanation: 'Environment-configured API base URLs allow deploying without editing source code.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which HTTP status code represents missing or invalid authentication credentials?',
        options: ['200 OK', '301 Moved', '401 Unauthorized', '404 Not Found'],
        correctIndex: 2,
        explanation: '401 indicates the request lacks valid authentication credentials.',
      },
      {
        question: 'Which HTTP status code represents an authenticated user lacking admin permission?',
        options: ['201 Created', '400 Bad Request', '403 Forbidden', '409 Conflict'],
        correctIndex: 2,
        explanation: '403 means identity is known, but role/permissions forbid access.',
      },
      {
        question: 'Why mark `password` with `select: false` in a Mongoose schema?',
        options: [
          'It prevents hashing',
          'It prevents accidental leaks of password hashes in normal queries',
          'It skips saving passwords to MongoDB',
          'It allows plaintext comparisons',
        ],
        correctIndex: 1,
        explanation: '`select: false` omits the hash unless explicitly requested with `.select("+password")`.',
      },
      {
        question: 'Why should CORS middleware be configured before route handlers in Express?',
        options: [
          'So preflight OPTIONS and API responses include CORS headers before routes terminate',
          'Because MongoDB requires CORS',
          'To skip JSON parsing',
          'To disable HTTPS',
        ],
        correctIndex: 0,
        explanation: 'Express runs middleware sequentially; registering CORS after routes means it never runs.',
      },
      {
        question: 'What prevents duplicating enrollments if a user double-clicks "Enroll"?',
        options: [
          'Only disabling the button temporarily',
          'A unique compound index `{ user: 1, course: 1 }` in MongoDB plus idempotent handler logic',
          'Using console.log()',
          'Clearing localStorage',
        ],
        correctIndex: 1,
        explanation: 'Server idempotency and database unique constraints protect against race conditions.',
      },
    ],
  },

  'Data Science with Python': {
    lessonExtras: [
      {
        deepDive: `## Notebook Hygiene
Before sharing an analysis, run **Kernel → Restart & Run All** to confirm zero hidden state from deleted cells.`,
        check: {
          question: 'Why should raw data files never be overwritten during cleaning?',
          options: [
            'So you can always reproduce, audit, or rerun transforms cleanly from the original source',
            'Because Python cannot read modified files',
            'To increase disk usage',
            'CSVs cannot be overwritten on Linux',
          ],
          correctIndex: 0,
          explanation: 'Immutable raw inputs guarantee reproducibility and safe recovery from transformation mistakes.',
        },
      },
      {
        deepDive: `## Chaining Clean Transforms
Using \`.assign()\`, \`.query()\`, and \`.groupby(..., as_index=False)\` produces concise, readable pipelines without brittle \`SettingWithCopyWarning\` bugs.`,
        check: {
          question: 'Which Pandas method helps summarize missing values across every column?',
          options: ['df.isna().sum()', 'df.dtypes.pop()', 'df.sample()', 'df.to_csv()'],
          correctIndex: 0,
          explanation: '`isna()` marks nulls as True (1) and `.sum()` counts them column by column.',
        },
      },
      {
        deepDive: `## Interquartile Range (IQR) for Outliers
Pair median with **IQR (75th − 25th percentile)** to spot skewed distributions and extreme outliers far more robustly than mean ± standard deviation.`,
        check: {
          question: 'When a dataset contains extreme high outliers, which measure of center stays most representative?',
          options: ['Mean', 'Median', 'Maximum', 'Sum'],
          correctIndex: 1,
          explanation: 'The median depends on middle rank rather than exact magnitudes.',
        },
      },
      {
        deepDive: `## Sanity-Checking Metrics
Ask *"What could make this metric rise without actual user improvement?"* (Goodhart's Law) before optimizing dashboards blindly.`,
        check: {
          question: 'What is Simpson’s Paradox?',
          options: [
            'A trend seen in aggregated data that reverses when split into underlying subgroups',
            'A syntax error in NumPy',
            'An SQL join type',
            'A Matplotlib theme',
          ],
          correctIndex: 0,
          explanation: 'Aggregating imbalanced cohorts can mask or reverse true subgroup relationships.',
        },
      },
      {
        deepDive: `## Designing Accessible Charts
Never rely on red-vs-green color alone—pair color differences with distinct labels, patterns, or markers so color-blind readers get the exact same story.`,
        check: {
          question: 'Which chart rule avoids exaggerating tiny differences between categories?',
          options: [
            'Always start bar chart y-axes at zero',
            'Use 3D pie charts',
            'Hide axis labels',
            'Invert the x-axis randomly',
          ],
          correctIndex: 0,
          explanation: 'Truncating bar baselines distorts visual length comparisons dramatically.',
        },
      },
    ],
    quiz: [
      {
        question: 'Which Pandas call counts missing values in every column?',
        options: ['df.isna().sum()', 'df.describe()', 'df.tail()', 'df.columns'],
        correctIndex: 0,
        explanation: 'df.isna() yields booleans for missing entries and .sum() totals them column by column.',
      },
      {
        question: 'Why are NumPy operations much faster than plain Python `for` loops?',
        options: [
          'They run inside the browser DOM',
          'They use contiguous typed C arrays and vectorized operations',
          'They skip math precision completely',
          'They delete unused rows',
        ],
        correctIndex: 1,
        explanation: 'Vectorized C loops avoid per-element Python bytecode and boxing overhead.',
      },
      {
        question: 'Which chart is best suited for tracking monthly active learners over time?',
        options: ['Pie chart', 'Line chart', '3D cone chart', 'Single KPI box'],
        correctIndex: 1,
        explanation: 'Line charts naturally highlight trends and seasonality across ordered time.',
      },
      {
        question: 'What happens if you blindly call `df.fillna(0)` on a quiz scores column?',
        options: [
          'It improves statistical accuracy',
          'Missing unattempted quizzes drag down average scores unfairly',
          'It deletes duplicate emails',
          'It creates indexes automatically',
        ],
        correctIndex: 1,
        explanation: 'Replacing "not attempted" with 0 changes the meaning of the metric.',
      },
      {
        question: 'Why should bar charts normally start at a baseline of zero?',
        options: [
          'To keep visual bar heights proportional to actual values',
          'Because CSS requires zero margins',
          'To hide large outliers',
          'Matplotlib crashes otherwise',
        ],
        correctIndex: 0,
        explanation: 'Readers compare bars by length, so a non-zero baseline misleads visually.',
      },
    ],
  },
};
