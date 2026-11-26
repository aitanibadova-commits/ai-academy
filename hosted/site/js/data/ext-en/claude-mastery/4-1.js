/* English lesson continuation (+5 min): claude-mastery-4-1 (translation of data/ext/claude-mastery/4-1.js). */
Content.ext("claude-mastery-4-1", {
 "s": [
  [
   "A dialog in code: a list that grows",
   "We already know the API remembers nothing. In practice it looks like this: the program holds a messages list. You add the user’s line to it, send the request, and append the model’s answer to the same list with the assistant role. The user’s next line goes at the end again, and the whole list goes into the new request. If the dialog gets long, decide in advance what to do: trim the oldest lines or ask the model to compress the start of the conversation into a short summary and substitute it for the history."
  ],
  [
   "Data apart from the instruction",
   "When someone else’s text goes into the request — a review, an email, a piece of a contract — separate it from your instruction with explicit markup. A convenient way is tags in angle brackets: the instruction on top, and the review text inside a review tag. Then the model won’t confuse your task with the material to work on. This is especially important when the text itself contains phrases like “do this” or “reply”: without markup, the model may take them as a command."
  ],
  [
   "A response convenient for a program",
   "A script needs more than a nice paragraph; it needs the answer broken into fields. A simple way to start is to ask, in the system instruction, for an answer strictly in JSON format with the listed fields, and show an example. Then the program parses the answer and checks that all fields are present. If parsing fails, that’s no reason to crash: log the case and retry the request or set the item aside. We’ll cover a more reliable way through tools in the next lesson."
  ],
  [
   "Streaming",
   "By default the response arrives whole when the model has finished. If you turn on streaming mode, the text arrives in chunks as it’s generated. For a chat interface this greatly improves perceived speed: a person starts reading right away. For a background script that writes results to a spreadsheet, streaming usually isn’t needed — it’s simpler to wait for the full answer. For very long answers, streaming helps in scripts too: the connection doesn’t sit idle and you don’t hit a timeout."
  ],
  [
   "Not just text",
   "The content field in a user message can be not a string but a list of blocks. Besides text blocks, there are image blocks and document blocks, such as a PDF. So a script can send a scanned invoice and ask it to extract the details. Block order matters: usually the image or document goes first, then the question about it. Check the documentation for which file formats are currently supported."
  ],
  [
   "Sampling settings",
   "Besides the required fields, a request has parameters that affect the character of the answer. The best known is temperature: the lower it is, the more even and predictable the answers; the higher, the more varied. For data extraction and classification it’s sensible to keep it low; for generating ideas, higher. There are also stop sequences: strings at which the model ends its answer. Check the documentation for which parameters the chosen model supports."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a script for analyzing reviews from a spreadsheet",
  "task": "Customer reviews are in a CSV file, one per row. For each we need the topic, the sentiment and a short gist, with the result saved to a new file. The script must survive network errors and not lose reviews on which something went wrong.",
  "steps": [
   [
    "Prepare the environment",
    "We create a separate virtual environment for the project and install the official library. We put the key in the ANTHROPIC_API_KEY environment variable, and if we use a file for it, we immediately add it to git’s ignore list. We move the model name into a setting at the top of the script. Before running, we make sure the variable is visible in the terminal where the script will run."
   ],
   [
    "Debug one review",
    "Before writing a loop, we send one request with one review. In system go the rules: which topics are allowed, how to determine sentiment, an answer strictly in JSON with the fields topic, sentiment, summary. We put the review in the user message inside a review tag. We print the answer, stop_reason and usage until the result is stable on five or six different reviews."
   ],
   [
    "Write a loop with checks",
    "We read the file row by row and send a separate request for each review. We parse the answer as JSON and check: all fields present, the topic from the allowed list. If stop_reason is max_tokens or parsing failed, we don’t write the review to the results but send it to a separate file for manual review. That way no row disappears silently."
   ],
   [
    "Add resilience",
    "We wrap the request in error handling. Temporary failures and overload responses are survived with a retry and a growing pause, and after several failures the review goes to the problem file. An authentication error isn’t retried; instead the script stops right away with a clear message: most likely the key variable isn’t visible. Results are written to the file as work proceeds, not at the end."
   ],
   [
    "Look at the result",
    "After the run we open three files: results, problems and the token log. We read a dozen results by eye and compare them with the original reviews. We look at what ended up in problems: if there are many similar cases, we fix the instruction, not the code. The total tokens from the log help us understand what a regular run will cost."
   ]
  ]
 },
 "faq": [
  [
   "Python or TypeScript — which to choose to start?",
   "Whichever language you find easier to write and maintain. There are official libraries for both, and they work the same way: the same request with model, max_tokens, system and messages, the same response with content, stop_reason and usage. Python is more often chosen for one-off scripts and spreadsheet work, TypeScript for embedding in a web service. The principles from the lesson carry over unchanged."
  ],
  [
   "Where do I get the exact model name for the model field?",
   "Anthropic’s documentation has a current list of models with their identifiers, and the developer console is handy for trying them in a sandbox. Don’t copy the name from old articles and other people’s code: models are updated, and old ones are retired over time. That’s why the name is kept in one program setting and changed in one place, and after a change you run your test examples."
  ],
  [
   "Why do I get different answers to the same request?",
   "The model generates text with an element of randomness, so wording differs from run to run. If you need consistency, lower the temperature and give a clear format and an example answer. But don’t expect complete sameness and don’t build program logic on it. Check not the exact text but what matters: fields present, values allowed, facts matching the source data."
  ],
  [
   "How do I avoid overspending while debugging?",
   "Debug on a small sample, not the whole file at once. Set a reasonable max_tokens for the expected answer length. Log usage from the first request so you see spending rather than learning about it from the bill. In the developer console you can set spending limits for the account. And don’t run a loop over a thousand rows until the script has run without errors on a dozen."
  ]
 ]
}, "en");
