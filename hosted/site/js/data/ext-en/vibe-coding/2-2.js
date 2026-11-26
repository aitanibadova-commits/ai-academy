/* English lesson continuation (+5 min): vibe-coding-2-2 (translation of data/ext/vibe-coding/2-2.js). */
Content.ext("vibe-coding-2-2", {
 "s": [
  [
   "Normalize the data",
   "People enter the same thing differently: with trailing spaces, capital letters in an email, phone numbers in different formats. If you save it as is, it’s hard to find duplicates and contact people later. Ask the assistant to normalize data on the server before saving: trim spaces at the edges, lowercase emails, store phone numbers in one format. It’s important that this processing happens on the server, not just in the browser, or it’s just as easy to bypass."
  ],
  [
   "Input must not become code",
   "If text from a form is later shown on a page, such as in a list of reviews, it must not be inserted as HTML markup. Otherwise someone can submit a script in a field, and it will run for other visitors. This attack is called cross-site scripting, or XSS. React outputs text safely by default; the dangerous places are where markup is inserted directly, for example via innerHTML. If you see that in AI code, ask whether it can be avoided."
  ],
  [
   "Double submission",
   "A person clicked the button, the response is delayed, and they click again. The result is two identical requests. Disabling the button while submitting solves most cases, but not all: the page can be reloaded or the request resent. Ask the assistant to also add simple server-side protection: for example, not accepting an identical request with the same contact within a short time. Test it by clicking the button twice in a row and reloading the page."
  ],
  [
   "Save first, then notify",
   "A common scheme: a request arrives, and the server sends you an email or a messenger message. If the notification fails, the request must not be lost. So the order is: first save the data where it’s stored, then send the notification, and log a notification failure. State this directly in the task. By default the assistant may link these steps so that an email service error loses the request entirely."
  ],
  [
   "Errors for people and for you",
   "On failure, the user should see a clear phrase: “couldn’t send, please try again or write to us.” Technical details — a database error message, a file path, a service name — must not be shown: they give the person nothing but hint to an attacker how the server works. Their place is in the server log. Ask the assistant to separate these two kinds of messages and check that no details leak out on failure."
  ],
  [
   "Test data",
   "When testing a form, don’t use real contacts of strangers and don’t send test requests to clients’ work email. For email there are specially reserved domains like example.com that belong to no one. If the form is already connected to production storage, agree on marking test requests or set up a separate test environment. That way you won’t confuse testing with real requests or pollute the data."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a repair request form with a photo",
  "task": "An appliance repair technician wants clients to submit requests from the site: name, phone, description of the fault and one photo. Requests should reach him as a notification and be stored so none get lost. Outsiders must not be able to see clients’ data and photos.",
  "steps": [
   [
    "Fields and limits",
    "We write out the fields: name up to eighty characters, phone required, description up to a thousand characters, photo optional. For the photo we set limits right away: images only, one file, a reasonable size. In the task we write that these same limits are checked on the server, since a browser limit is easy to bypass and a file of any type and size can be sent."
   ],
   [
    "Decide where to store",
    "We ask the assistant which options suit a small project: the hosting provider’s file storage, a ready-made form service with attachments, or cloud storage. There’s one requirement: files must not sit at a public link that can be guessed. We choose the simplest option that gives closed access, tell the assistant the choice explicitly, and set the storage keys only in the server’s environment variables."
   ],
   [
    "Server-side file checks",
    "A file name extension guarantees nothing: a renamed file is easy to pass off as an image. We ask it to check the actual content type and size on the server, save the file under a new random name and reject everything else with a clear message. Separately we ask it not to show the user the technical reasons for rejection but to write them to the log."
   ],
   [
    "Processing order",
    "We describe the sequence: validate the data, normalize the phone number, save the request and photo, then send the technician a notification. If the notification fails, the request is still saved and the failure is logged. We add form states: submitting with a disabled button, success with the text “the technician will contact you,” error with input preserved."
   ],
   [
    "Try to abuse it",
    "We test more than the normal scenario. We submit a text file renamed as an image. We try an oversized file. We click submit twice. We paste a piece of HTML into the description and see how it appears in the notification. We make sure a photo can’t be opened by direct link without access. Every problem found goes to the assistant with a description of the steps."
   ]
  ]
 },
 "faq": [
  [
   "Do I need a captcha from the start?",
   "Not necessarily. A captcha gets in people’s way too, so start with invisible measures: a honeypot field and server-side rate limiting. These are often enough for a small site. If spam still comes, add a captcha. Many captcha services can work without challenges for most visitors. The key for verifying a captcha response is secret and stored only on the server."
  ],
  [
   "Where do I store requests if I don’t have my own database?",
   "For a first project, a ready-made form service that stores requests and forwards them by email will do, or a spreadsheet your serverless function writes to. What matters is that only you have access and the key is on the server. When requests grow or you need complex logic, move to a database. We’ll cover databases in detail in the backend module."
  ],
  [
   "How do I make sure server-side validation really works?",
   "You need to send data bypassing the form. Ask the assistant to write a terminal command that sends a request straight to your handler with empty or invalid fields. If the server accepts such a request, there’s no server-side validation. Another way is to remove the required attribute from a field in the developer tools and submit the form. Do such checks only on your own site."
  ]
 ]
}, "en");
