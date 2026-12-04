/* English lesson script and theory: vibe-coding-2-2 (translation of data/scripts/vibe-coding/2-2.js; q — check questions). */
Content.script("vibe-coding-2-2", {
 "lead": "As soon as a form appears on a site, it stops being just a storefront: now it accepts data from people. That means you need to decide where this data goes, how to check it and how to protect it. In this lesson we look at how to give AI a task for a form that works reliably and doesn’t turn into a security hole.",
 "hook": "The request form on the landing page looks great, the first requests arrive — and then you notice that some are empty, some are filled with spam, and the page code shows the key for your mailing service. The assistant did exactly what was asked: “add a request form.” Nobody asked it about anything else.",
 "learn": [
  "Design a form: fields, required ones, error and success messages",
  "Set a task for validating data both in the browser and on the server",
  "Choose where to send the data and keep access keys out of the page code"
 ],
 "s": [
  [
   "Every field is a question",
   "Every extra field lowers the chance the form will be completed. Before asking the AI, write out the fields and for each answer: why it’s needed and what you’ll do with it. For a request, a name and one contact method are often enough. Mark which fields are required, which format is allowed and what the person will see after submitting. That is the spec for the form."
  ],
  [
   "The four states of a form",
   "A form has more than its initial look. There’s an error state, when a field is filled in incorrectly; submitting, when the data is sent and you have to wait; success; and a network or server failure. If you don’t mention them in the task, the assistant often builds only the initial look. Ask explicitly: disable the button while submitting, show a clear error next to the field, don’t erase input on failure."
  ],
  [
   "Validation in the browser",
   "Data validation in the browser makes a form convenient: the person immediately sees the email was entered with a mistake. Start with HTML’s built-in features: the right field types, the required attribute, a length limit. They work without extra code. Write error messages in plain language: not “invalid input” but “enter a phone number in the format +1 followed by ten digits.”"
  ],
  [
   "Server-side validation is mandatory",
   "Browser validation is easy to bypass: anyone can send data directly, skipping your page. So all checks must be repeated where the data is received — on the server or in the service that stores it. Say so directly in the task: “repeat validation on the server and don’t trust data from the browser.” This is one of the most common omissions in AI-written code."
  ],
  [
   "Where the data goes",
   "There are several paths. A ready-made form service: the page sends data to it, and it forwards it to your email — fast and with no server of your own. Your own handler, such as a hosting provider’s serverless function. Or a database, which we’ll cover in detail in the backend module. For a first project, choose the simplest path that solves the task, and tell the assistant directly which one."
  ],
  [
   "Keys and access",
   "Keys for email services, CRMs or databases with write access must not be put in page code: anything sent to the browser can be read by any visitor. Such keys live on the server, in environment variables, and the page calls your handler. If a service specifically issues a public key for the browser, make sure its permissions are limited and it doesn’t allow reading other people’s data."
  ],
  [
   "Spam and personal data",
   "Bots quickly find an open form. Simple measures: a hidden honeypot field that people don’t see but bots fill in; server-side rate limiting; a captcha if there’s still a lot of spam. And remember that a name and phone number are personal data: collect only what’s needed, store it where only you have access, and state next to the form how you use it."
  ]
 ],
 "sx": [
  [
   "Checking the form by hand",
   "After every edit, go through a short set of actions. Submit an empty form. Enter a deliberately wrong email. Paste very long text. Click the button twice in a row. Turn off the internet and try to submit. Then make sure the request actually arrived where it should. Later this set can become automated tests — a separate lesson covers them."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "An HTML form with built-in validation",
   "text": "<form action=\"/api/lead\" method=\"post\">\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\" required maxlength=\"80\">\n\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n\n  <!-- bot trap: the field is hidden from people via CSS -->\n  <input name=\"website\" class=\"hp\" tabindex=\"-1\" autocomplete=\"off\">\n\n  <button type=\"submit\">Send request</button>\n</form>"
  },
  {
   "kind": "split",
   "title": "A form task: short vs complete",
   "bad": "Add a request form to the page.",
   "good": "Request form: name (required, up to 80 characters) and email (required).\nSubmit to our handler /api/lead; the service key is server-only, from an environment variable.\nValidation in the browser and again on the server.\nStates: field error, submitting, success, network failure.\nSpam protection: a hidden honeypot field.",
   "note": "Each line of the second version settles a decision the assistant would otherwise make itself."
  },
  {
   "kind": "table",
   "title": "Form states to describe in the task",
   "head": [
    "State",
    "What the user sees"
   ],
   "rows": [
    [
     "Field error",
     "A hint next to the field, input not erased"
    ],
    [
     "Submitting",
     "Button disabled, an indicator shown"
    ],
    [
     "Success",
     "A clear message and what happens next"
    ],
    [
     "Failure",
     "A request to retry, data still in the fields"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a tutor booking form",
  "before": "The form sent data directly to the mailing service, the key was in the page code, and validation was browser-only. A few days later a stream of spam and empty requests began.",
  "after": "They revoked the key, issued a new one and moved it into an environment variable of a serverless function. They asked the assistant to repeat validation on the server, add a honeypot field and the submitting and error states.",
  "result": "Empty requests disappeared, spam dropped noticeably, and the key is no longer in the browser. A set of five manual checks is now run after every form edit."
 },
 "err": [
  "Validating data only in the browser and trusting everything that reaches the server",
  "Putting an email service or database key in the page code",
  "Describing only the form’s look in the task, forgetting submitting, success and failure",
  "Collecting extra personal data “just in case”"
 ],
 "why": "A form is the boundary between your app and the outside world, and anything can come from outside. Browser validation serves convenience, server validation serves protection, and keys on the server keep outsiders from acting on your behalf. These requirements must be stated explicitly: by default the model aims for a visible result.",
 "q": [
  [
   "Why is server-side validation mandatory?",
   [
    "Browsers can’t validate form data; only servers can",
    "Browser checks are easy to bypass by sending data directly",
    "The server checks data more accurately than the browser",
    "Without server-side checks the form won’t submit"
   ],
   1,
   "Don’t trust data from the browser."
  ],
  [
   "Where should a mailing-service key live?",
   [
    "In the page code, but in a separate script file",
    "In a config file committed to the repo",
    "On the server, in an environment variable",
    "In the form’s hidden field that the user can’t see"
   ],
   2,
   "Anything sent to the browser can be read by any visitor."
  ],
  [
   "Which form states should a task describe besides the initial look?",
   [
    "Only successful submission",
    "Only the dark theme and the phone layout",
    "Only the loading state",
    "Field error, submitting, success and failure"
   ],
   3,
   "Otherwise the assistant often builds only the initial look."
  ],
  [
   "What is a honeypot field?",
   [
    "A hidden field people don’t see but bots fill in",
    "A required email field the form won’t send without",
    "A field for re-entering the email",
    "A check through an external service that a human sent the form"
   ],
   0,
   "It’s a simple, invisible anti-spam measure."
  ]
 ]
}, "en");
