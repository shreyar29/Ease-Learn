const makeLessons = (entries) =>
  entries.map(([title, duration, content], idx) => ({
    title,
    duration,
    order: idx + 1,
    content: content.trim(),
  }));

module.exports = [
  {
    title: 'Programming Fundamentals with Python',
    category: 'Core CS & Programming',
    level: 'Beginner',
    duration: '6 weeks',
    weeks: 6,
    instructor: 'Rohan Kulkarni',
    accent: 'cobalt',
    iconKey: 'code',
    skills: ['Python 3', 'Logic & Loops', 'Functions', 'File I/O'],
    prerequisites: 'No prior coding experience required.',
    outcomes: [
      'Write clean Python scripts using variables, loops, and conditionals',
      'Organize logic into reusable functions and data structures',
      'Read/write files and handle runtime errors gracefully',
      'Build a CLI task manager capstone project',
    ],
    summary:
      'Build rock-solid programming intuition with Python—variables, control flow, functions, collections, and clean problem solving.',
    description:
      'Start your computer science journey by writing clean, readable Python programs from day one—covering computational thinking, debugging, functions, collections, and file handling.',
    lessons: makeLessons([
      [
        'How Programs Execute & Python Setup',
        '12 min',
        `## How Python Runs Your Code
When you run a Python file, CPython does not talk directly to your CPU like C does. It executes a two-step pipeline:
- **Compilation to bytecode:** Your human-readable \`.py\` source is parsed and compiled into platform-independent bytecode (cached inside \`__pycache__/*.pyc\`).
- **Interpretation by the Python VM:** The Python Virtual Machine steps through those bytecode instructions one by one, managing memory and dynamic types at runtime.

## Setting Up a Clean Environment
Always isolate project dependencies using a virtual environment so packages from one project never break another.

\`\`\`bash
python --version
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\\Scripts\\activate
python hello.py
\`\`\`

## Common Beginner Mistakes
- Running scripts with a different Python version than where packages were installed.
- Installing global packages instead of activating \`.venv\`.
- Naming your file \`random.py\` or \`json.py\`, which shadows Python's standard library modules.

> Key Takeaway: Python trades raw C-level speed for fast iteration, readability, and a rich standard library—making it ideal for learning fundamentals and shipping real software quickly.`,
      ],
      [
        'Variables, Data Types & Expressions',
        '15 min',
        `## Variables Are Labels, Not Boxes
In Python, a variable name is a reference pointing to an object living in memory. You do not declare a type ahead of time—Python attaches the type to the **value**, not the name.

## Core Built-In Types
- \`int\` — arbitrary-precision whole numbers (\`42\`, \`-7\`)
- \`float\` — IEEE 754 decimal numbers (\`3.14\`, \`0.1 + 0.2\`)
- \`str\` — immutable Unicode text (\`"Ease-Learn"\`)
- \`bool\` — logical values (\`True\`, \`False\`)
- \`NoneType\` — explicit absence of a value (\`None\`)

\`\`\`python
course_name = "Python Fundamentals"
modules = 5
hours_per_module = 1.5
total_hours = modules * hours_per_module

print(f"{course_name}: {total_hours:.1f} hrs total")
print(type(total_hours))  # <class 'float'>
\`\`\`

## Watch Out for Division & Truthiness
- Use \`/\` for true division (\`5 / 2 == 2.5\`) and \`//\` for floor division (\`5 // 2 == 2\`).
- Empty values (\`0\`, \`""\`, \`[]\`, \`{}\`, \`None\`) evaluate to \`False\` in boolean contexts; non-empty values evaluate to \`True\`.

> Key Takeaway: Choose descriptive \`snake_case\` variable names and prefer f-strings (\`f"..."\`) for clean, readable formatting.`,
      ],
      [
        'Conditionals, Loops & Control Flow',
        '18 min',
        `## Branching With if / elif / else
Python uses **indentation (4 spaces)** instead of curly braces to define code blocks. Conditions are checked top to bottom; the first branch that evaluates to \`True\` runs.

## Repeating Work With Loops
- Use \`for\` when iterating over a known sequence or range.
- Use \`while\` when repeating until a condition changes.
- Use \`break\` to exit early and \`continue\` to skip to the next iteration.

\`\`\`python
scores = [92, 68, 75, 49, 88]
passed = []

for score in scores:
    if score >= 70:
        passed.append(score)
    elif score >= 60:
        print(f"Close attempt: {score}% — review and retry")

# Concise equivalent using a list comprehension
honor_roll = [s for s in scores if s >= 85]
print("Passed:", passed, "Honor:", honor_roll)
\`\`\`

## Avoiding Infinite Loops & Off-by-One Bugs
- \`range(0, 5)\` produces \`0, 1, 2, 3, 4\` (the stop value is always **exclusive**).
- In every \`while\` loop, verify that the loop condition moves closer to \`False\` on every pass.

> Key Takeaway: Prefer \`for item in items:\` over manual index counters unless you actually need the index—if you do, use \`enumerate(items)\`.`,
      ],
      [
        'Lists, Tuples, Sets & Dictionaries',
        '20 min',
        `## Choosing the Right Built-In Collection
Picking the right data structure turns messy, slow code into a few crisp lines:
- **\`list\`** — ordered, mutable sequence (\`["html", "css"]\`). Best when order and duplicates matter.
- **\`tuple\`** — ordered, **immutable** sequence (\`(1920, 1080)\`). Ideal for fixed records and safe dictionary keys.
- **\`set\`** — unordered collection of **unique** items. Instant \`in\` membership checks and set unions/intersections.
- **\`dict\`** — key-value hash map offering **O(1) average lookup** by key.

\`\`\`python
students = ["Asha", "Ben", "Asha", "Carlos"]
unique_students = set(students)

progress = {"Asha": 80, "Ben": 55}
progress["Carlos"] = 100

for name, pct in progress.items():
    print(f"{name}: {pct}%")

# Safe lookup with default instead of KeyError
print(progress.get("Diana", 0))
\`\`\`

## Subtle Gotchas
- Modifying a \`list\` while iterating over it can skip elements—build a new list or iterate over a copy (\`items[:]\`).
- Accessing \`d["missing"]\` raises \`KeyError\`; prefer \`d.get("missing", default)\` when a key is optional.

> Key Takeaway: Whenever you write nested loops just to "check if X exists," replace the inner list with a \`set\` or \`dict\`.`,
      ],
      [
        'Functions, Scope & Error Handling',
        '18 min',
        `## Writing Focused, Reusable Functions
A function should do one clear job, take explicit inputs, and return a clear result. Avoid scattering hidden global state across your codebase.

- **Local vs. global scope (LEGB rule):** Python looks up names in Local → Enclosing → Global → Built-in order.
- **Default arguments:** Never use mutable defaults like \`def add(x, items=[])\`—use \`items=None\` and create the list inside the function.

\`\`\`python
def calculate_grade(score: int, passing: int = 70) -> str:
    if not 0 <= score <= 100:
        raise ValueError(f"Score must be 0..100, got {score}")
    if score >= 90:
        return "A"
    return "Pass" if score >= passing else "Retry"

try:
    raw = "84"
    print(calculate_grade(int(raw)))
except ValueError as err:
    print(f"Invalid input: {err}")
\`\`\`

## Handling Errors Deliberately
- Catch **specific** exceptions (\`ValueError\`, \`FileNotFoundError\`), never a bare \`except:\` that swallows bugs silently.
- Use \`with open(...) as f:\` context managers so files always close cleanly even if an error occurs mid-read.

> Key Takeaway: Small pure functions are far easier to test, debug, and reuse than one 200-line script.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which Python collection provides O(1) average key-value lookups?',
        options: ['list', 'tuple', 'dict', 'str'],
        correctIndex: 2,
        explanation: 'Dictionaries use hash tables for constant-time average key lookups.',
      },
      {
        question: 'Which keyword creates a reusable function in Python?',
        options: ['func', 'def', 'fn', 'lambda_def'],
        correctIndex: 1,
        explanation: 'Python defines named functions using the def keyword.',
      },
    ],
  },
  {
    title: 'Web Development Bootcamp',
    category: 'Web & Full-Stack',
    level: 'Beginner',
    duration: '8 weeks',
    weeks: 8,
    instructor: 'Ananya Verma',
    accent: 'cobalt',
    iconKey: 'globe',
    skills: ['HTML5', 'CSS Grid', 'JavaScript', 'React'],
    prerequisites: 'Basic computer literacy.',
    outcomes: [
      'Craft semantic, accessible HTML5 pages',
      'Build responsive layouts with Flexbox and CSS Grid',
      'Transform application state with modern JavaScript',
      'Ship multi-view apps using React components and hooks',
    ],
    summary:
      'Build responsive, accessible web apps from scratch with modern HTML, CSS, JavaScript, and React.',
    description:
      'Master semantic HTML landmarks, responsive Flexbox and CSS Grid layouts, modern ES6+ JavaScript, and composable React interfaces.',
    lessons: makeLessons([
      [
        'HTML & Semantic Structure',
        '12 min',
        `## Why Semantics Matter
Semantic HTML describes the **meaning** of your content—not just how it looks. Screen readers, keyboard users, and search engines rely directly on your element choices.

## Core Landmark Elements
- \`<header>\`, \`<nav>\`, \`<main>\`, \`<section>\`, \`<article>\`, \`<aside>\`, \`<footer>\`
- Use exactly one \`<h1>\` per page and step down logically (\`<h2>\` → \`<h3>\`) without skipping levels for font size.
- Use \`<button type="button">\` for actions and \`<a href>\` for navigation—never attach click handlers to plain \`<div>\` or \`<span>\` tags.

\`\`\`html
<article class="course-card">
  <h2>Web Development Bootcamp</h2>
  <p>Build responsive apps with HTML, CSS, and React.</p>
  <button type="button">Enroll Free</button>
</article>
\`\`\`

## Accessible Forms
Always connect every \`<input>\` to a \`<label htmlFor="...">\` so clicking the label focuses the input and assistive tools announce its purpose.

> Key Takeaway: If you stripped away all CSS, your page should still read like a clean, navigable document.`,
      ],
      [
        'Modern CSS Layouts with Flex & Grid',
        '16 min',
        `## One-Dimensional vs. Two-Dimensional Layout
Modern CSS removes the need for brittle floats or fixed pixel hacks:
- **Flexbox** excels at **1D alignment**—navbars, toolbars, button rows, and centering content along a single axis.
- **CSS Grid** excels at **2D structure**—dashboards, bento layouts, and responsive card catalogs with rows *and* columns.

\`\`\`css
/* Responsive card grid with zero media-query boilerplate */
.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.navbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
\`\`\`

## Scoping & Design Tokens
- Always apply \`box-sizing: border-box\` so padding never unexpectedly expands card widths.
- Store brand colors, borders, and spacing in CSS custom properties (\`--brand-blue: #0066cc\`).
- Avoid styling bare global tags like \`button { width: 100%; }\` inside page stylesheets—scope classes to avoid leaking styles into other routes.

> Key Takeaway: Use \`minmax()\` + \`clamp()\` fluid sizing first, then add clean breakpoints for phone (\`< 680px\`) and tablet (\`< 1024px\`).`,
      ],
      [
        'JavaScript Fundamentals & Array Methods',
        '18 min',
        `## Declarative Data Transformations
In modern JavaScript (and especially React), avoid mutating arrays in place. Instead, reach for pure array methods that express *what* you want rather than manual index loops:
- **\`map()\`** — transforms each element into a new array of the same length.
- **\`filter()\`** — returns a new array keeping only elements matching your predicate.
- **\`reduce()\`** — folds an array into a single value (sum, average, grouped object).
- **\`find()\`** — returns the first matching item (or \`undefined\`).

\`\`\`javascript
const enrollments = [
  { title: "Python", score: 92, done: true },
  { title: "SQL", score: 65, done: false },
  { title: "React", score: 88, done: true },
];

const completedTitles = enrollments
  .filter((c) => c.done)
  .map((c) => c.title);

const avgScore = Math.round(
  enrollments.reduce((sum, c) => sum + c.score, 0) / enrollments.length
);
\`\`\`

## Modern Syntax Habits
- Default to \`const\`; only use \`let\` when a value genuinely needs reassignment.
- Use optional chaining (\`user?.name\`) and nullish coalescing (\`val ?? "Default"\`) to guard against missing fields safely.

> Key Takeaway: Immutable transformations prevent subtle UI bugs where components fail to detect that data changed.`,
      ],
      [
        'Async JS, Fetch & DOM Events',
        '17 min',
        `## Understanding Promises & async/await
Network requests take time. JavaScript handles them asynchronously without freezing the browser tab using **Promises**. \`async/await\` lets you write asynchronous flows that read top to bottom.

\`\`\`javascript
async function loadCourses() {
  try {
    const res = await fetch("http://localhost:5000/api/courses");
    if (!res.ok) {
      throw new Error(\`Request failed (\${res.status})\`);
    }
    const data = await res.json();
    return data.courses;
  } catch (err) {
    console.error("Failed to load courses:", err.message);
    throw err;
  }
}
\`\`\`

## Important fetch() Gotcha
\`fetch()\` does **not** reject on HTTP \`404\` or \`500\` responses—it only rejects on network failures! Always check \`if (!res.ok)\` before trusting the response body.

## Clean Event Handling
Use \`e.preventDefault()\` inside form \`onSubmit\` handlers so the browser doesn't trigger a full page reload, and cancel stale requests using \`AbortController\` or an \`active\` flag during React unmounts.

> Key Takeaway: Every API call in a real app needs three handled paths: **loading**, **success/empty**, and **error with recovery**.`,
      ],
      [
        'React Components, Props & State',
        '22 min',
        `## Thinking in Components
React builds complex UIs by composing small, focused functions that turn **state + props** into JSX. Whenever state changes, React re-renders only what needs updating.

## Core Hooks You Use Every Day
- **\`useState\`** — local component state (inputs, active tabs, toggles).
- **\`useEffect\`** — synchronizing with external systems (fetching APIs, event listeners, timers). Always return a cleanup function for listeners/timers!
- **\`useMemo\` / \`useCallback\`** — stabilizing derived values or callbacks passed to effects and children.
- **\`useContext\`** — sharing app-wide state like authentication without prop-drilling through 6 layers.

\`\`\`jsx
function LessonToggle({ completed, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={completed}
    >
      {completed ? "Completed" : "Mark Complete"}
    </button>
  );
}
\`\`\`

## Common Pitfalls
- Never mutate state directly (\`items.push(x)\` will not trigger a re-render—use \`setItems(prev => [...prev, x])\`).
- Always pass stable unique \`key\` props (like \`course._id\`), never array index for reorderable lists.

> Key Takeaway: Lift state up only as high as needed, derive what you can instead of duplicating state, and handle empty/error states explicitly.`,
      ],
    ]),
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
    ],
  },
  {
    title: 'SQL & Relational Databases',
    category: 'Data, DB & AI',
    level: 'Beginner',
    duration: '5 weeks',
    weeks: 5,
    instructor: 'Neha Deshmukh',
    accent: 'cyan',
    iconKey: 'database',
    skills: ['SQL', 'PostgreSQL', 'Joins', 'Normalization'],
    prerequisites: 'None—ideal first database course.',
    outcomes: [
      'Design normalized relational schemas with clear constraints',
      'Write fluent SELECT, JOIN, GROUP BY, and CTE queries',
      'Safeguard data integrity with ACID transactions',
      'Speed up frequent reads using B-tree indexes',
    ],
    summary:
      'Model relational schemas cleanly, write expressive SQL queries, aggregate analytics, and optimize lookups with indexes.',
    description:
      'Learn relational modeling, normalization, complex JOINs, CTEs, window functions, ACID transactions, and introductory query indexing.',
    lessons: makeLessons([
      [
        'Relational Modeling & Keys',
        '14 min',
        `## Designing Tables That Prevent Bad Data
Relational databases store data in structured tables linked by keys so facts are stored **once** instead of duplicated everywhere.

## Core Key & Normalization Concepts
- **Primary Key (PK):** Uniquely identifies every row in a table (e.g., \`id\`).
- **Foreign Key (FK):** References a primary key in another table to enforce referential integrity.
- **Normalization (1NF → 3NF):** Split repeating groups and duplicated attributes (like storing a full course description on every enrollment row) into dedicated tables.

\`\`\`sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(120) NOT NULL
);

CREATE TABLE enrollments (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INT NOT NULL,
  UNIQUE (user_id, course_id)
);
\`\`\`

> Key Takeaway: Constraints (\`NOT NULL\`, \`UNIQUE\`, \`FOREIGN KEY\`) guard your data inside the database itself—even when multiple apps write to it.`,
      ],
      [
        'Filtering, Sorting & Aggregations',
        '16 min',
        `## Logical Execution Order Matters
SQL reads in one order but **executes** in another:
\`FROM\` → \`WHERE\` → \`GROUP BY\` → \`HAVING\` → \`SELECT\` → \`ORDER BY\` → \`LIMIT\`.

- Use **\`WHERE\`** to filter individual rows *before* grouping.
- Use **\`HAVING\`** to filter aggregated groups *after* \`GROUP BY\`.

\`\`\`sql
SELECT
  category,
  COUNT(*) AS course_count,
  ROUND(AVG(weeks), 1) AS avg_weeks
FROM courses
WHERE is_published = true
GROUP BY category
HAVING COUNT(*) >= 2
ORDER BY course_count DESC;
\`\`\`

## Watch Out for NULL
In SQL, \`NULL\` means *unknown*, not zero or empty string. Comparing \`col = NULL\` always evaluates to unknown—always use \`IS NULL\` or \`IS NOT NULL\`.

> Key Takeaway: Memorize the SQL execution order—it immediately explains why column aliases from \`SELECT\` can't be used inside \`WHERE\`.`,
      ],
      [
        'Mastering INNER, LEFT & Self Joins',
        '19 min',
        `## Combining Normalized Tables Safely
- **\`INNER JOIN\`:** Returns only rows with matching keys in *both* tables.
- **\`LEFT JOIN\`:** Keeps **all** rows from the left table; unmatched right columns become \`NULL\`. Essential for finding items with zero related rows (e.g., courses with 0 enrollments).
- **Self Join:** Joins a table to itself—perfect for hierarchies like \`employees.manager_id → employees.id\`.

\`\`\`sql
SELECT c.title, COUNT(e.id) AS enrolled_count
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id, c.title
ORDER BY enrolled_count DESC;
\`\`\`

## Subtle LEFT JOIN Trap
Placing a filter on the *right* table inside \`WHERE\` (e.g. \`WHERE e.status = 'active'\`) silently turns a \`LEFT JOIN\` into an \`INNER JOIN\`! Put right-table conditions inside the \`ON\` clause instead.

> Key Takeaway: Always verify whether unmatched rows belong in your result before choosing \`INNER\` vs. \`LEFT JOIN\`.`,
      ],
      [
        'Subqueries, CTEs & Window Functions',
        '20 min',
        `## Writing Readable Multi-Step Queries
**Common Table Expressions (\`WITH\`)** break complex nested subqueries into named, readable steps. **Window functions (\`OVER()\`)** compute rankings or running totals *without* collapsing rows like \`GROUP BY\`.

\`\`\`sql
WITH course_scores AS (
  SELECT course_id, user_id, best_quiz_score
  FROM enrollments
  WHERE quiz_attempts > 0
)
SELECT
  course_id,
  user_id,
  best_quiz_score,
  RANK() OVER (PARTITION BY course_id ORDER BY best_quiz_score DESC) AS rank_in_course
FROM course_scores;
\`\`\`

## When to Use Each
- Use **\`GROUP BY\`** when you want one summary row per group.
- Use **window functions** (\`ROW_NUMBER\`, \`RANK\`, \`LAG\`, \`SUM OVER\`) when you need both row-level detail *and* group-level comparisons.

> Key Takeaway: Named CTEs turn intimidating wall-of-text SQL into clean, auditable steps.`,
      ],
      [
        'Transactions & Indexing Basics',
        '16 min',
        `## ACID Transactions
When multiple writes must succeed or fail together (like creating a certificate *and* marking an enrollment complete), wrap them in a transaction:
- **Atomicity:** All steps commit, or all roll back.
- **Consistency:** Constraints stay valid before and after.
- **Isolation:** Concurrent transactions don't corrupt each other.
- **Durability:** Committed data survives crashes.

\`\`\`sql
BEGIN;
UPDATE enrollments SET is_completed = true WHERE id = 42;
INSERT INTO certificates (user_id, course_id, code) VALUES (7, 3, 'EL-2025-AB12');
COMMIT;
\`\`\`

## B-Tree Indexes: Fast Reads, Costlier Writes
Without an index, the database performs a full **sequential scan** across every row. An index builds a sorted tree for fast \`O(log n)\` lookups on \`WHERE\`, \`JOIN\`, and \`ORDER BY\` columns—at the cost of extra disk space and slightly slower writes.

> Key Takeaway: Use \`EXPLAIN ANALYZE\` to verify whether your query actually uses an index before guessing.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which JOIN keeps all rows from the left table even when no match exists on the right?',
        options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'NATURAL DELETE'],
        correctIndex: 1,
        explanation: 'LEFT JOIN preserves every row from the left table, filling unmatched right columns with NULL.',
      },
    ],
  },
  {
    title: 'Linux & Git Essentials',
    category: 'Cloud, DevOps & Security',
    level: 'Beginner',
    duration: '4 weeks',
    weeks: 4,
    instructor: 'Vikram Rao',
    accent: 'emerald',
    iconKey: 'terminal',
    skills: ['Bash', 'Linux CLI', 'Git Workflows', 'SSH'],
    prerequisites: 'No terminal experience needed.',
    outcomes: [
      'Navigate, search, and automate tasks in the Linux shell',
      'Manage file permissions, processes, and SSH connections',
      'Use Git branching, rebasing, and pull requests cleanly',
      'Recover confidently from merge conflicts and bad commits',
    ],
    summary:
      'Work confidently in the command line, manage permissions and processes, and collaborate smoothly with Git branches and pull requests.',
    description:
      'Build daily engineering fluency navigating filesystems, piping CLI tools, writing shell scripts, and maintaining clean Git histories.',
    lessons: makeLessons([
      [
        'Linux Filesystem & Core CLI Commands',
        '13 min',
        `## Navigating the Single-Root Hierarchy
Everything in Linux starts from \`/\` (root):
- \`/home\` — user directories and personal projects
- \`/etc\` — system configuration files
- \`/var/log\` — application and system logs
- \`/tmp\` — temporary files cleared on reboot

\`\`\`bash
pwd                  # print current working directory
ls -la               # list all files including hidden (.env, .gitignore)
mkdir -p app/src     # create nested directories safely
cp -r src backup/    # copy directory recursively
\`\`\`

## Staying Safe on the Command Line
Always double-check your path before running \`rm -rf\`—there is no Recycle Bin on the CLI. Use \`ls\` first with the same glob pattern to verify what matches.

> Key Takeaway: Tab-completion prevents typos and saves thousands of keystrokes every week.`,
      ],
      [
        'Pipes, Redirection & Text Processing',
        '15 min',
        `## Composing Small Tools Into Powerful Pipelines
Linux shines through the Unix philosophy: write small tools that do one job well and connect them via standard streams (\`stdin\`, \`stdout\`, \`stderr\`):
- \`|\` pipes output of one command into the input of the next.
- \`>\` overwrites a file; \`>>\` appends to a file.
- \`2>&1\` merges error messages into standard output.

\`\`\`bash
# Count ERROR lines inside recent server logs
grep -i "error" server.log | wc -l

# Inspect top 5 largest items in current folder
du -sh * | sort -hr | head -n 5
\`\`\`

> Key Takeaway: \`grep\`, \`sort\`, \`uniq\`, \`cut\`, and \`wc\` solve 90% of day-to-day log inspection in seconds.`,
      ],
      [
        'Permissions, Processes & SSH',
        '17 min',
        `## Understanding rwx Permissions
Every file has three permission groups: **owner**, **group**, and **others**, each with Read (\`4\`), Write (\`2\`), and Execute (\`1\`).
- \`chmod 644 config.json\` → owner read/write, everyone else read-only.
- \`chmod 600 ~/.ssh/id_ed25519\` → private key readable **only** by you.

\`\`\`bash
ps aux | grep node      # inspect running Node processes
ss -tlnp                # see which processes listen on ports
ssh user@server-ip      # connect securely using SSH keys
\`\`\`

> Key Takeaway: Never run apps or copy random files with \`chmod 777\`—apply the least privilege needed.`,
      ],
      [
        'Git Fundamentals, Branches & Merges',
        '18 min',
        `## The Three Git Areas
Git tracks snapshots across three places: **Working Directory** → **Staging Area (Index)** → **Local Repository**, synced with a **Remote** (like GitHub).

\`\`\`bash
git status
git checkout -b feat/course-search
git add src/pages/AllCourses.jsx
git commit -m "Add live search filter to course catalog"
git push -u origin feat/course-search
\`\`\`

## Good Commit Hygiene
- Keep commits focused on one logical change.
- Always check \`git status\` and \`git diff --staged\` so secrets like \`.env\` or huge \`node_modules/\` never sneak into history.

> Key Takeaway: Branches are cheap and safe—create a new branch for every feature or fix instead of committing straight to \`main\`.`,
      ],
      [
        'Pull Requests, Conflicts & Clean History',
        '15 min',
        `## Handling Merge Conflicts Calmly
A conflict simply means two branches edited the same lines. Git marks them clearly:

\`\`\`text
<<<<<<< HEAD
const limit = 20;
=======
const limit = 50;
>>>>>>> feat/pagination
\`\`\`

Keep the right code, remove the markers, run your tests, then \`git add\` and \`git commit\`.

## Undoing Mistakes Safely
- \`git restore file.js\` discards unstaged local edits.
- \`git revert <commit>\` creates a new safe undo commit on shared branches (never force-push rewritten history to \`main\`).

> Key Takeaway: Small, well-described pull requests get reviewed faster and rarely cause painful merge conflicts.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which command displays the current branch and uncommitted changes in Git?',
        options: ['git status', 'git init', 'git push', 'git clone'],
        correctIndex: 0,
        explanation: 'git status summarizes staged, unstaged, and untracked files along with the active branch.',
      },
    ],
  },
  {
    title: 'C & C++ Systems Programming',
    category: 'Core CS & Programming',
    level: 'Intermediate',
    duration: '8 weeks',
    weeks: 8,
    instructor: 'Siddharth Iyer',
    accent: 'navy',
    iconKey: 'cpu',
    skills: ['C / C++20', 'Pointers', 'Memory', 'STL'],
    prerequisites: 'Basic programming logic in any language.',
    outcomes: [
      'Reason accurately about stack, heap, and pointer arithmetic',
      'Eliminate leaks using RAII and smart pointers',
      'Write generic, fast code using STL containers and algorithms',
      'Compile, profile, and debug native executables cleanly',
    ],
    summary:
      'Understand how software meets hardware with pointers, stack vs. heap memory, RAII, smart pointers, and the modern C++ STL.',
    description:
      'Build deep control over performance and memory management using modern C++20, RAII, smart pointers, and STL containers.',
    lessons: makeLessons([
      [
        'Compilation Pipeline & Memory Model',
        '16 min',
        `## From Source Code to Native Binary
Compiling C/C++ passes through four distinct stages:
1. **Preprocessor:** Expands \`#include\` headers and \`#define\` macros.
2. **Compiler:** Translates source into assembly instructions.
3. **Assembler:** Emits binary object files (\`.o\`).
4. **Linker:** Resolves cross-file symbols and libraries into one executable.

\`\`\`bash
g++ -std=c++20 -Wall -Wextra -O2 main.cpp -o app
./app
\`\`\`

## Stack vs. Heap
- **Stack:** Automatic lifetime, blazingly fast allocation, fixed small size.
- **Heap:** Dynamic lifetime for large or runtime-sized objects; requires disciplined cleanup.

> Key Takeaway: Always compile with \`-Wall -Wextra\`—compiler warnings catch undefined behavior before your program ever runs.`,
      ],
      [
        'Pointers, References & Arrays',
        '21 min',
        `## Addresses vs. Values
- A **pointer** (\`int* p = &x;\`) holds a memory address, can be reassigned, and can be \`nullptr\`.
- A **reference** (\`int& r = x;\`) is a non-null alias bound once to an existing object.

\`\`\`cpp
int value = 10;
int* ptr = &value;
*ptr = 25;         // mutates value through its address

int& ref = value;
ref += 5;          // value is now 30
\`\`\`

## Avoiding Dangling Pointers
Never return a pointer or reference to a **local stack variable**—that memory becomes invalid the instant the function returns!

> Key Takeaway: Prefer references (\`const T&\`) in function parameters when null isn't a valid option.`,
      ],
      [
        'Dynamic Allocation & Avoiding Leaks',
        '19 min',
        `## Classic Pitfalls of Manual Memory
Raw \`new\`/\`delete\` or \`malloc\`/\`free\` make it easy to leak memory when an early return or exception skips cleanup—or corrupt memory via **use-after-free** and **double-free**.

## Catch Bugs Automatically With Sanitizers
\`\`\`bash
g++ -std=c++20 -g -fsanitize=address,undefined main.cpp -o app
./app
\`\`\`

AddressSanitizer (ASan) immediately flags buffer overflows, leaks, and use-after-free crashes with exact line numbers.

> Key Takeaway: If you see raw \`new\` and \`delete\` in modern C++, pause and ask whether a container or smart pointer should own it instead.`,
      ],
      [
        'Classes, RAII & Smart Pointers',
        '20 min',
        `## Resource Acquisition Is Initialization (RAII)
RAII binds resource lifetime (heap memory, file handles, mutex locks) directly to an object's scope: acquire in the constructor, release automatically in the destructor.

\`\`\`cpp
#include <memory>

auto buffer = std::make_unique<int[]>(1024); // exclusive owner
auto shared = std::make_shared<int>(42);     // reference-counted owner
\`\`\`

## Choosing Smart Pointers
- **\`std::unique_ptr\`** — default choice for single exclusive ownership (zero overhead).
- **\`std::shared_ptr\`** — when multiple owners share lifetime.
- **\`std::weak_ptr\`** — breaks circular reference cycles between \`shared_ptr\` objects.

> Key Takeaway: RAII guarantees cleanup even when exceptions unwind the call stack.`,
      ],
      [
        'STL Containers, Iterators & Move Semantics',
        '22 min',
        `## Reach for std::vector First
\`std::vector\` stores elements **contiguously** in memory, making CPU cache prefetching dramatically faster than pointer-chasing linked lists.

\`\`\`cpp
#include <algorithm>
#include <vector>

std::vector<int> scores{92, 65, 88, 74};
std::sort(scores.begin(), scores.end(), std::greater<int>());
\`\`\`

## Move Semantics
\`std::move\` transfers ownership of internal heap buffers (like a vector's array) instead of deep-copying millions of bytes.

> Key Takeaway: Master \`vector\`, \`unordered_map\`, \`string_view\`, and \`<algorithm>\`—they cover most high-performance C++ workloads.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which smart pointer expresses exclusive ownership of a heap resource?',
        options: ['std::unique_ptr', 'std::shared_ptr', 'std::weak_ptr', 'raw void*'],
        correctIndex: 0,
        explanation: 'std::unique_ptr enforces single ownership and frees the resource deterministically on scope exit.',
      },
    ],
  },
  {
    title: 'Data Structures & Algorithms',
    category: 'Core CS & Programming',
    level: 'Intermediate',
    duration: '10 weeks',
    weeks: 10,
    instructor: 'Priya Menon',
    accent: 'indigo',
    iconKey: 'layers',
    skills: ['Big-O', 'Trees & Graphs', 'Dynamic Programming', 'Greedy'],
    prerequisites: 'Comfort with Python, Java, or C++.',
    outcomes: [
      'Analyze algorithms accurately with Big-O notation',
      'Implement stacks, queues, linked lists, heaps, and hash maps',
      'Traverse and solve problems on trees and graphs (BFS/DFS/Dijkstra)',
      'Break down overlapping subproblems using dynamic programming',
    ],
    summary:
      'Master core CS problem solving—arrays, hash maps, trees, graphs, sorting, and dynamic programming with complexity analysis.',
    description:
      'Analyze time and space tradeoffs, pick the optimal data structure, and break down classic algorithmic problems systematically.',
    lessons: makeLessons([
      [
        'Asymptotic Analysis & Big-O Intuition',
        '15 min',
        `## Measuring How Code Scales
Wall-clock time changes across laptops—**Big-O notation** measures how operations grow as input size \`n\` grows:
- **\`O(1)\`** — constant (hash map lookup, array index read)
- **\`O(log n)\`** — logarithmic (binary search, balanced BST)
- **\`O(n)\`** — linear (single loop over array)
- **\`O(n log n)\`** — efficient sorting (merge sort, timsort)
- **\`O(n²)\`** — nested loops over all pairs (slow past ~10⁴ items)

> Key Takeaway: Drop constants and lower-order terms, and always analyze **space complexity** alongside time complexity.`,
      ],
      [
        'Arrays, Two Pointers & Hash Maps',
        '19 min',
        `## Trading Space for Speed
A brute-force pair search takes \`O(n²)\`. Storing seen values in a hash map cuts it cleanly to \`O(n)\` time and \`O(n)\` space.

\`\`\`python
def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return [seen[need], i]
        seen[n] = i
    return []
\`\`\`

## Two-Pointer & Sliding-Window Patterns
Use left/right pointers on sorted arrays or contiguous subarrays to maintain invariants in a single \`O(n)\` pass without extra hash maps.

> Key Takeaway: Before nesting two loops, ask: "Can a hash map or sliding window answer this in one pass?"`,
      ],
      [
        'Recursion, Sorting & Binary Search',
        '21 min',
        `## Writing Bug-Free Recursion
Every recursive function needs two things: a clear **base case** that stops recursion, and a **recursive step** that strictly shrinks the problem size.

## Binary Search Invariant
\`\`\`python
def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
\`\`\`

> Key Takeaway: Binary search works on *any* monotonic yes/no predicate—not just sorted arrays!`,
      ],
      [
        'Trees, Heaps & Priority Queues',
        '22 min',
        `## Hierarchical Data
- **Binary Search Tree (BST):** Left subtree < node < right subtree → \`O(log n)\` search when balanced.
- **Traversals:** Inorder (sorted output on BST), Preorder (copy/serialize), Postorder (delete bottom-up), Level-order (BFS queue).
- **Binary Heap (Priority Queue):** Instant \`O(1)\` min/max peek and \`O(log n)\` push/pop—powers task schedulers, top-K queries, and Dijkstra's algorithm.

> Key Takeaway: Whenever a problem asks for "top K" or "repeatedly pick the smallest/largest," think Heap.`,
      ],
      [
        'Graphs & Dynamic Programming Patterns',
        '26 min',
        `## Choosing BFS vs. DFS
- **BFS (Queue):** Guarantees the **shortest path** in unweighted graphs.
- **DFS (Stack/Recursion):** Ideal for cycle detection, connected components, and topological sort.
- **Dijkstra (Heap):** Shortest path when edge weights are non-negative.

## Dynamic Programming in 3 Steps
When recursion recomputes identical subproblems:
1. Define the **state** (\`dp[i]\` meaning).
2. Write the **transition** from smaller states.
3. Cache results (**memoization**) or fill iteratively (**tabulation**).

> Key Takeaway: Most hard DP problems are just recursion with a cache added.`,
      ],
    ]),
    quiz: [
      {
        question: 'What is the time complexity of binary search on a sorted array of n items?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 1,
        explanation: 'Binary search halves the search space on each comparison, giving O(log n) time.',
      },
    ],
  },
  {
    title: 'Full-Stack React & Node.js',
    category: 'Web & Full-Stack',
    level: 'Intermediate',
    duration: '10 weeks',
    weeks: 10,
    instructor: 'Ananya Verma',
    accent: 'cobalt',
    iconKey: 'globe',
    skills: ['React', 'Express', 'REST APIs', 'JWT Auth'],
    prerequisites: 'Web Development Bootcamp or equivalent JS/React basics.',
    outcomes: [
      'Design clean, versioned REST APIs with Express',
      'Implement bcrypt hashing, JWT auth, and RBAC middleware',
      'Persist structured documents with Mongoose and MongoDB',
      'Connect React Context, forms, and live API error states',
    ],
    summary:
      'Build complete production-ready web applications—REST APIs, authentication, database modeling, validation, and deployment.',
    description:
      'Connect React front-ends to Express and MongoDB backends with secure JWT auth, RBAC middleware, and clean error handling.',
    lessons: makeLessons([
      [
        'REST Architecture & Express Middleware',
        '17 min',
        `## Designing Predictable REST APIs
Map nouns to URLs and actions to HTTP methods:
- \`GET /api/courses\` → \`200 OK\`
- \`POST /api/courses\` → \`201 Created\`
- \`PUT /api/courses/:id\` → \`200 OK\`
- \`DELETE /api/courses/:id\` → \`200 OK\` / \`204 No Content\`

## Middleware Ordering Matters
In Express, middleware executes strictly top to bottom. Always register **CORS and JSON parsing *before* routes**, and register **404 + error handlers *after* routes**.

> Key Takeaway: Consistent status codes (\`400\`, \`401\`, \`403\`, \`404\`, \`409\`, \`500\`) make frontend error handling trivial.`,
      ],
      [
        'MongoDB Schemas & Relationships',
        '19 min',
        `## Embed vs. Reference
- **Embed** when child data belongs strictly to one parent and is loaded together (e.g., \`lessons[]\` and \`quiz[]\` inside a \`Course\`).
- **Reference (\`ObjectId\`)** when records grow unboundedly or are queried independently (e.g., \`Enrollment\` linking \`User\` and \`Course\`).

## Compound Unique Indexes
\`\`\`javascript
enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });
\`\`\`
This prevents duplicate enrollments directly at the database level—even under race conditions.

> Key Takeaway: Design your MongoDB documents around how your UI actually reads and writes them.`,
      ],
      [
        'Secure Auth: Hashing, JWT & RBAC',
        '22 min',
        `## Never Store Plaintext Passwords
Hash passwords with a slow, salted algorithm like **bcrypt** inside a Mongoose \`pre('save')\` hook, and mark the field \`select: false\` so queries never accidentally return hashes to clients.

## Bearer JWT & Role Checks
1. Verify signature using \`process.env.JWT_SECRET\` (never hardcoded!).
2. Re-load the user from the DB so deleted accounts lose access immediately.
3. Enforce \`requireAdmin\` on the **server**—hiding a button in React is UI polish, not security.

> Key Takeaway: Force \`role: 'user'\` during public signup so callers can never self-promote to admin.`,
      ],
      [
        'API Validation & Centralized Error Handling',
        '16 min',
        `## Treat Every Request Body as Untrusted
Validate types, lengths, email format, and MongoDB ObjectIds before querying. Whitelist allowed fields instead of blindly running \`Model.create(req.body)\`.

## Clean Error Middleware
Map known errors cleanly in one centralized handler:
- Mongoose \`ValidationError\` → \`400 Bad Request\`
- Duplicate key \`11000\` → \`409 Conflict\`
- Unexpected server crash → log internally, return generic \`500\` message (never raw stack traces).

> Key Takeaway: Returning sanitized error messages protects internals while giving users clear next steps.`,
      ],
      [
        'Connecting React State to Live APIs',
        '20 min',
        `## One Central API Client
Wrap \`fetch\` in a tiny helper (\`src/api/client.js\`) that reads \`REACT_APP_API_URL\`, attaches \`Authorization: Bearer <token>\`, parses JSON safely, and turns HTTP errors into readable \`Error\` objects.

## Hydrating Sessions on Refresh
Keep the JWT in \`localStorage\`, call \`GET /api/auth/me\` inside \`AuthContext\` on mount, and wait for \`loading\` to finish before redirecting guarded routes.

> Key Takeaway: Never fall back to fake user names when an API call fails—surface clear loading, empty, and retry states.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which HTTP status code best represents an unauthorized request missing a valid token?',
        options: ['200 OK', '301 Moved', '401 Unauthorized', '404 Not Found'],
        correctIndex: 2,
        explanation: '401 indicates missing or invalid authentication credentials.',
      },
    ],
  },
  {
    title: 'Data Science with Python',
    category: 'Data, DB & AI',
    level: 'Intermediate',
    duration: '8 weeks',
    weeks: 8,
    instructor: 'Rohan Kulkarni',
    accent: 'cyan',
    iconKey: 'chart',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Statistics'],
    prerequisites: 'Python basics and high-school algebra.',
    outcomes: [
      'Clean, reshape, and aggregate tabular data using Pandas',
      'Perform fast vectorized numerical analysis with NumPy',
      'Apply summary statistics and confidence intervals accurately',
      'Communicate clear takeaways with Matplotlib visualizations',
    ],
    summary:
      'Clean, explore, analyze, and visualize real-world datasets with Python, Pandas, NumPy, and practical statistical thinking.',
    description:
      'Turn raw datasets into defensible insights using Pandas transformations, NumPy statistics, and honest data visualizations.',
    lessons: makeLessons([
      [
        'Reproducible Python Analysis Workflows',
        '13 min',
        `## Structuring Data Projects Cleanly
A great analysis can be re-run cleanly by any teammate:
- Keep \`data/raw/\` **read-only**—never overwrite original exports.
- Put cleaning transforms in reusable Python scripts/functions.
- Pin library versions in \`requirements.txt\` and document assumptions right beside each metric.

> Key Takeaway: If you cannot re-run your notebook top-to-bottom after restarting the kernel, the results aren't reproducible yet.`,
      ],
      [
        'Data Cleaning & Exploration in Pandas',
        '18 min',
        `## First 5 Minutes With Any New Dataset
\`\`\`python
import pandas as pd

df = pd.read_csv("enrollments.csv")
df.info()                # shapes, dtypes, non-null counts
df.isna().sum()          # missing values per column
df = df.drop_duplicates()

summary = df.groupby("category")["score"].agg(["count", "mean", "median"])
\`\`\`

## Deliberate Missing-Data Choices
Decide *why* values are missing before dropping rows or filling with median/zero—silent \`fillna(0)\` can wreck averages!

> Key Takeaway: Dirty data produces confident-looking wrong answers; always inspect before aggregating.`,
      ],
      [
        'Vectorized Math & Stats with NumPy',
        '16 min',
        `## Why Vectorization Beats Python Loops
NumPy stores homogeneous numeric arrays contiguously in C memory and executes SIMD operations across entire arrays at once.

\`\`\`python
import numpy as np

scores = np.array([62, 74, 81, 88, 95, 100])
print(scores.mean(), np.median(scores), np.percentile(scores, 90))
\`\`\`

## Mean vs. Median
When salaries, latencies, or prices contain extreme outliers, the **mean** gets dragged heavily—always report the **median** (p50) and upper percentiles (p90/p95).

> Key Takeaway: Always check the full distribution, not just a single average.`,
      ],
      [
        'Feature Exploration & Correlation Pitfalls',
        '17 min',
        `## Correlation Does Not Imply Causation
Two variables often move together because of a hidden **confounding variable** (e.g., ice cream sales and sunburns both spike in summer).

## Simpson's Paradox
A trend visible across combined groups can *reverse* once you split by subgroup (like comparing course completion rates across Beginner vs. Professional cohorts).

> Key Takeaway: Segment metrics by meaningful cohorts before jumping to conclusions.`,
      ],
      [
        'Designing Honest, Clear Charts',
        '15 min',
        `## Match the Chart to the Question
- **Bar chart:** Compare discrete categories (start y-axis at **zero**!).
- **Line chart:** Show trends over continuous time.
- **Histogram / box plot:** Show distribution shape and outliers.
- **Scatter plot:** Reveal relationships between two numeric variables.

> Key Takeaway: Title charts with the insight ("Quiz pass rate rises 18% after Module 2"), label units clearly, and remove distracting chartjunk.`,
      ],
    ]),
    quiz: [
      {
        question: 'Which Pandas call counts missing values in every column?',
        options: ['df.isna().sum()', 'df.describe()', 'df.tail()', 'df.columns'],
        correctIndex: 0,
        explanation: 'df.isna() yields booleans for missing entries and .sum() totals them column by column.',
      },
    ],
  },
];
