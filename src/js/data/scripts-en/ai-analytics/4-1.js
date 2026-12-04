/* English lesson script and theory: ai-analytics-4-1 (translation of data/scripts/ai-analytics/4-1.js; q — check questions). */
Content.script("ai-analytics-4-1", {
 "lead": "Turning a question in plain language into an SQL query is one of the tasks language models handle best. But a syntactically correct query doesn’t mean a correct answer. The model doesn’t know your tables, your database’s dialect or what you call an “active customer.” In this lesson we learn to give the model the schema and definitions so the query answers exactly your question.",
 "hook": "You write in the chat: “SQL: revenue by month for last year.” The model confidently produces a query with a sales table and a revenue field. You don’t have those: you have orders with amount and status, and cancelled orders don’t count as revenue. You fix the names, run it — and get a number that doesn’t match the financial report.",
 "learn": [
  "Give the model the table schema, SQL dialect and business definitions in a compact form",
  "Phrase a question with an explicit period, filters and result format",
  "Read the resulting query and find the model’s assumptions before running it"
 ],
 "s": [
  [
   "A schema instead of guesses",
   "The model writes a query against the tables it knows about. If you didn’t give a schema, it will invent a plausible one. So start the prompt with the structure: table names, columns with types, primary keys and relationships. The easiest way is to paste CREATE TABLE output or a short list like orders: id, customer_id, created_at, status, amount. A comment on non-obvious fields saves the most errors."
  ],
  [
   "The database dialect",
   "SQL in PostgreSQL, MySQL, ClickHouse, BigQuery and other databases shares a core but differs in details: date handling, truncating to a month, string functions, limiting rows. State the dialect in the first line of the prompt. Otherwise the model picks the most common variant, and the query fails on a function your database doesn’t have — or, worse, quietly calculates differently."
  ],
  [
   "A dictionary of business terms",
   "“Revenue,” “active customer,” “new user” mean something different in every company. Is revenue paid orders or all orders, with or without refunds? Is active someone who logged in or who bought, and within what window? Write the definitions down once and add them to the prompt next to the schema. If there’s no definition, ask the model to state how it understood the term before writing the query."
  ],
  [
   "A question with boundaries",
   "A good question to the data contains a period, filters, a breakdown and a result format. Not “revenue for last year” but “revenue from paid orders for 2025 by month; columns: month, revenue, order count; sorted by month.” Specify the time zone if dates are stored in UTC but the report is needed in local time: an order at midnight can slide into the neighboring month."
  ],
  [
   "Ask for assumptions",
   "Add to the prompt: “after the query, list the assumptions you made.” The model will write, for example, that it treats status = 'paid' as the sign of payment and doesn’t account for refunds. Each assumption is a question for you: is this true in your data? That’s faster than reading the query line by line, and it catches meaning errors that syntax won’t reveal."
  ],
  [
   "Period boundaries",
   "A common silent error is BETWEEN with dates. The condition created_at BETWEEN '2025-01-01' AND '2025-12-31' on a field with a time component drops almost the whole last day of the year. A half-open interval is more reliable: greater than or equal to the start of the period and strictly less than the start of the next. Ask the model always to write periods this way — this rule is worth adding to your standing prompt template."
  ],
  [
   "Running safely",
   "Run queries written by the model with read-only permissions — on a replica or in an analytics warehouse, not on the production database. For the first run, add LIMIT or a narrow period to see that the result makes sense and not to load the database. Never give the model passwords or connection strings: they aren’t needed to write a query."
  ]
 ],
 "sx": [
  [
   "Standing context",
   "If you write queries against the same database every day, move the schema, dialect and term dictionary into standing context: project instructions in Claude, custom instructions or a project in ChatGPT, a Gem in Gemini. Then every new question is one line, and the model always relies on your definitions. Update the schema when tables change, or the model will confidently reference deleted fields."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A prompt template for a query from text",
   "text": "Dialect: PostgreSQL.\nSchema:\n  orders(id PK, customer_id FK, created_at timestamp UTC,\n         status text: 'paid' | 'cancelled' | 'refunded', amount numeric)\n  customers(id PK, region text, created_at timestamp)\nDefinitions: revenue = sum of amount where status = 'paid'.\nQuestion: revenue and order count by month for 2025.\nFormat: month, revenue, orders; sorted by month.\nRules: periods as half-open intervals, no SELECT *.\nAfter the query, list your assumptions."
  },
  {
   "kind": "code",
   "title": "The result: a query with a half-open date interval",
   "text": "SELECT\n  date_trunc('month', created_at) AS month,\n  SUM(amount)                    AS revenue,\n  COUNT(*)                       AS orders\nFROM orders\nWHERE status = 'paid'\n  AND created_at >= '2025-01-01'\n  AND created_at <  '2026-01-01'\nGROUP BY 1\nORDER BY 1;"
  },
  {
   "kind": "table",
   "title": "What the model will fill in if you don’t say",
   "head": [
    "Missing from the prompt",
    "What the model does",
    "The risk"
   ],
   "rows": [
    [
     "No schema",
     "Invents tables and fields",
     "The query won’t run"
    ],
    [
     "No dialect",
     "Uses popular syntax",
     "An error or different date handling"
    ],
    [
     "No definitions",
     "Calculates “as usual”",
     "The number won’t match the report"
    ],
    [
     "No time zone",
     "Groups in UTC",
     "Orders slide into the neighboring month"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: monthly revenue for the finance team",
  "before": "An analyst asked for “revenue by month for last year” without a schema. The model invented a sales table; after manually fixing names the query worked, but it included cancelled orders, and the number diverged from the financial report.",
  "after": "He built a template: dialect, the schema of two tables with a comment on statuses, the revenue definition and the half-open interval rule. In response the model gave a query and a list of assumptions, including that dates are counted in UTC.",
  "result": "The UTC assumption turned out to matter: finance counts in local time. The query was fixed, the total for one month was reconciled with the financial report, and the template became shared across the team."
 },
 "err": [
  "Not giving a schema — the model writes a query against invented tables",
  "Not stating the dialect — date functions don’t match your database",
  "Leaving a business term undefined, such as “revenue” or “active”",
  "Running the model’s first query on the production database without LIMIT and read-only permissions"
 ],
 "why": "SQL is a precise language, while a plain-language question isn’t. There’s always a gap between them, which the model fills with the most common variants from its training data. The schema, dialect and term dictionary narrow this gap to your real tables and rules, and the list of assumptions makes the remaining guesses visible.",
 "q": [
  [
   "What happens if you don’t give the model a schema?",
   [
    "It will refuse to write the query and ask for the schema",
    "It will write standard SQL with no table names",
    "It invents plausible tables and fields",
    "It will guess the fields from a typical schema for the industry"
   ],
   2,
   "Paste CREATE TABLE output or a short column list."
  ],
  [
   "Why can BETWEEN with dates be dangerous?",
   [
    "It runs slowly and doesn’t use indexes on the date field",
    "BETWEEN excludes both ends of the range",
    "It counts duplicates whenever dates repeat across different rows of the table",
    "On a field with time, the last day of the period is almost entirely dropped"
   ],
   3,
   "Use a half-open interval: start inclusive, next period’s start exclusive."
  ],
  [
   "The model wrote an SQL query and added an assumption: “status = 'paid' means payment”. What should you do with it?",
   [
    "Delete it: the assumptions list only lengthens the answer",
    "Run the query: the model has already checked this itself",
    "Check it against your data and rules before running",
    "Ask for a query that has no assumptions at all"
   ],
   2,
   "This catches meaning errors syntax won’t reveal: refunds, cancelled orders, time zones."
  ],
  [
   "Where should a model-written query first be run?",
   [
    "Straight on the production database without limits, to see the full result",
    "With read-only permissions, with LIMIT or a narrow period",
    "On a database copy the model asks you to export",
    "In a test database filled with data the model made up"
   ],
   1,
   "Never give the model passwords or connection strings."
  ]
 ]
}, "en");
