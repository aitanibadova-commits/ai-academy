/* English lesson continuation (+5 min): ai-analytics-4-1 (translation of data/ext/ai-analytics/4-1.js). */
Content.ext("ai-analytics-4-1", {
 "s": [
  [
   "A schema in one minute",
   "You don’t need to retype the table structure by hand. Most databases have system views describing columns, such as information_schema.columns. Ask the model to write a query that outputs table names, columns and their types for the needed schema in compact form. Run it once, save the result and use it as the basis of your standing context. Keep only the tables really needed for your questions, and add comments on non-obvious fields."
  ],
  [
   "Show real values",
   "The schema says status is text, but not which text. The database may hold 'Paid' with a capital letter, while the model writes 'paid', and the query returns nothing. For each categorical field, run a simple grouping with a count and paste the result into the prompt. It takes a minute and removes a whole class of errors: the model sees the exact spelling, rare values and empty strings you might have forgotten."
  ],
  [
   "Let the model ask",
   "If a question is ambiguous, it helps to allow the model to ask questions. Add to the prompt: if the question contains terms or conditions that can be understood in different ways, first ask clarifying questions and don’t write the query. The model will ask whether to count refunds, which date defines the month, whether to include test customers. Each such question marks a place where, without it, the query would silently pick a default."
  ],
  [
   "A plan in words first",
   "For a complex question, ask first not for SQL but for a step-by-step plan in plain language. For example: find each customer’s first purchase, select those whose first purchase was in January, check whether they bought in February. A plan is easy to read and fix even if you don’t know window functions. When the plan is right, ask for a query where each plan step is a separate block with a clear name."
  ],
  [
   "How to report an error",
   "If a query fails, don’t write “doesn’t work” to the model. Copy the full error text from the database and the line it points to. If the query ran but the result is strange, show a few result rows and describe what you expected: “March shows zero orders, though the CRM has hundreds.” Specifics let the model look for the cause rather than rewriting the query at random and risking breaking what already worked."
  ],
  [
   "Comments in the query",
   "Ask the model to write short comments in the query for each block: what it does and which definition it uses. A comment like “paid order: status = paid, refunds not subtracted” will save you and colleagues a lot of time a month later. Banning SELECT with an asterisk and using clear table aliases also makes the query readable. Such a query can be handed for review to someone who never saw your conversation with the model."
  ]
 ],
 "walk": {
  "title": "Walkthrough: repeat purchases by new customers",
  "task": "The marketing team asks: what share of each month’s new customers made a repeat purchase within thirty days of their first? The data is the orders and customers tables in an analytics database. We need a query we can trust and a clear results table.",
  "steps": [
   [
    "Agree on terms",
    "First we clarify definitions with the requester and write them down. A new customer of the month is someone whose first paid order fell in that month. A repeat purchase is any subsequent paid order made no later than thirty days after the first. The month is counted in local time. Without these sentences, the model picks its own definitions, and marketing’s number won’t match ours."
   ],
   [
    "Assemble the prompt",
    "Into the prompt go the dialect, the schema of both tables with comments, real values of the status field from a grouping and our definitions. We phrase the question with a result format: month of first purchase, number of new customers, number who returned, share. We add rules: periods as half-open intervals, division without integer rounding, assumptions after the query."
   ],
   [
    "Ask for a plan, then the query",
    "First we ask for a plan in words. We expect three steps: find each customer’s first paid order, find the next paid order for each, group by month of first purchase. We check the plan for substitutions: for example, the “next order” must not count the first order itself. When the plan is right, we ask for a query with WITH blocks following the plan’s steps."
   ],
   [
    "Read the assumptions",
    "In its answer the model lists assumptions. We check each: does it count thirty days from the date or from the exact time of the first order, what does it do with customers who have two orders on the same day, does it include cancelled ones. The last month needs separate attention: customers from its end haven’t had thirty days yet, so its share will be understated. We ask for that month to be flagged or excluded."
   ],
   [
    "First run and a manual check",
    "We run it on one month with read-only permissions. We take two or three customers from the result, one who returned and one who didn’t, and look at all their orders with a simple query. If by hand each comes out the same as in the report, we run it for the full period. We’ll cover the order of checking in more detail in the lesson on verifying queries."
   ]
  ]
 },
 "faq": [
  [
   "Can I connect the model directly to the database?",
   "There are tools that give a model database access: it looks at the schema, writes and runs queries itself. It’s convenient but requires the same rules as for a person. Read-only, only the needed schemas, no personal data without permission, sign-off from security. And even then, check the numbers that go into a report the same way as with a manual run."
  ],
  [
   "What if the database has hundreds of tables?",
   "Don’t give the model the whole schema: it will drown in similar names and pick the wrong table. For each working topic, assemble a set of a few tables with comments: sales, customers, marketing. If you don’t know which tables are needed, describe the question and give only the list of names with a one-line description, ask the model to choose candidates, and only then give their full structure."
  ],
  [
   "Why does the model write different queries for the same question?",
   "Model answers aren’t deterministic, and one SQL task can be solved many ways. That’s fine if all variants calculate the same thing. It’s dangerous when variants give different numbers: it means ambiguity remains in the question. Such a situation is a good reason to clarify definitions. And for regular tasks, save the verified query and reuse it rather than generating it anew."
  ]
 ]
}, "en");
