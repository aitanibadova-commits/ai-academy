S({
 lead: "As soon as a form appears on a site, it stops being just a storefront: now it accepts data from people. That means you need to decide where this data goes, how to check it and how to protect it. In this lesson we look at how to give AI a task for a form that works reliably and doesn’t turn into a security hole.",
 hook: "The request form on the landing page looks great, the first requests arrive — and then you notice that some are empty, some are filled with spam, and the page code shows the key for your mailing service. The assistant did exactly what was asked: “add a request form.” Nobody asked it about anything else.",
 learn: [
  "Design a form: fields, required ones, error and success messages",
  "Set a task for validating data both in the browser and on the server",
  "Choose where to send the data and keep access keys out of the page code"
 ],
 s: [
  ["Every field is a question", "Every extra field lowers the chance the form will be completed. Before asking the AI, write out the fields and for each answer: why it’s needed and what you’ll do with it. For a request, a name and one contact method are often enough. Mark which fields are required, which format is allowed and what the person will see after submitting. That is the spec for the form."],
  ["The four states of a form", "A form has more than its initial look. There’s an error state, when a field is filled in incorrectly; submitting, when the data is sent and you have to wait; success; and a network or server failure. If you don’t mention them in the task, the assistant often builds only the initial look. Ask explicitly: disable the button while submitting, show a clear error next to the field, don’t erase input on failure."],
  ["Validation in the browser", "Data validation in the browser makes a form convenient: the person immediately sees the email was entered with a mistake. Start with HTML’s built-in features: the right field types, the required attribute, a length limit. They work without extra code. Write error messages in plain language: not “invalid input” but “enter a phone number in the format +1 followed by ten digits.”"],
  ["Server-side validation is mandatory", "Browser validation is easy to bypass: anyone can send data directly, skipping your page. So all checks must be repeated where the data is received — on the server or in the service that stores it. Say so directly in the task: “repeat validation on the server and don’t trust data from the browser.” This is one of the most common omissions in AI-written code."],
  ["Where the data goes", "There are several paths. A ready-made form service: the page sends data to it, and it forwards it to your email — fast and with no server of your own. Your own handler, such as a hosting provider’s serverless function. Or a database, which we’ll cover in detail in the backend module. For a first project, choose the simplest path that solves the task, and tell the assistant directly which one."],
  ["Keys and access", "Keys for email services, CRMs or databases with write access must not be put in page code: anything sent to the browser can be read by any visitor. Such keys live on the server, in environment variables, and the page calls your handler. If a service specifically issues a public key for the browser, make sure its permissions are limited and it doesn’t allow reading other people’s data."],
  ["Spam and personal data", "Bots quickly find an open form. Simple measures: a hidden honeypot field that people don’t see but bots fill in; server-side rate limiting; a captcha if there’s still a lot of spam. And remember that a name and phone number are personal data: collect only what’s needed, store it where only you have access, and state next to the form how you use it."]
 ],
 sx: [
  ["Checking the form by hand", "After every edit, go through a short set of actions. Submit an empty form. Enter a deliberately wrong email. Paste very long text. Click the button twice in a row. Turn off the internet and try to submit. Then make sure the request actually arrived where it should. Later this set can become automated tests — a separate lesson covers them."]
 ],
 viz: [
  {kind: "code", title: "An HTML form with built-in validation", text: '<form action="/api/lead" method="post">\n  <label for="name">Name</label>\n  <input id="name" name="name" required maxlength="80">\n\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required>\n\n  <!-- bot trap: the field is hidden from people via CSS -->\n  <input name="website" class="hp" tabindex="-1" autocomplete="off">\n\n  <button type="submit">Send request</button>\n</form>'},
  {kind: "split", title: "A form task: short vs complete", bad: "Add a request form to the page.", good: "Request form: name (required, up to 80 characters) and email (required).\nSubmit to our handler /api/lead; the service key is server-only, from an environment variable.\nValidation in the browser and again on the server.\nStates: field error, submitting, success, network failure.\nSpam protection: a hidden honeypot field.", note: "Each line of the second version settles a decision the assistant would otherwise make itself."},
  {kind: "table", title: "Form states to describe in the task", head: ["State", "What the user sees"], rows: [["Field error", "A hint next to the field, input not erased"], ["Submitting", "Button disabled, an indicator shown"], ["Success", "A clear message and what happens next"], ["Failure", "A request to retry, data still in the fields"]]}
 ],
 cs: {
  title: "Example: a tutor booking form",
  before: "The form sent data directly to the mailing service, the key was in the page code, and validation was browser-only. A few days later a stream of spam and empty requests began.",
  after: "They revoked the key, issued a new one and moved it into an environment variable of a serverless function. They asked the assistant to repeat validation on the server, add a honeypot field and the submitting and error states.",
  result: "Empty requests disappeared, spam dropped noticeably, and the key is no longer in the browser. A set of five manual checks is now run after every form edit."
 },
 err: [
  "Validating data only in the browser and trusting everything that reaches the server",
  "Putting an email service or database key in the page code",
  "Describing only the form’s look in the task, forgetting submitting, success and failure",
  "Collecting extra personal data “just in case”"
 ],
 why: "A form is the boundary between your app and the outside world, and anything can come from outside. Browser validation serves convenience, server validation serves protection, and keys on the server keep outsiders from acting on your behalf. These requirements must be stated explicitly: by default the model aims for a visible result.",
 q: [
  ["Why is server-side validation mandatory?", ["Browsers can’t validate", "Browser checks are easy to bypass by sending data directly", "It makes the form prettier", "Hosting providers require it"], 1, "Don’t trust data from the browser."],
  ["Where should a mailing-service key live?", ["In the page’s HTML", "On the server, in an environment variable", "In a comment in the code", "In the form’s hidden field"], 1, "Anything sent to the browser can be read by any visitor."],
  ["Which form states should a task describe besides the initial look?", ["Only success", "Field error, submitting, success and failure", "Only the dark theme", "None"], 1, "Otherwise the assistant often builds only the initial look."],
  ["What is a honeypot field?", ["A required email field", "A hidden field people don’t see but bots fill in", "A field for passwords", "A captcha"], 1, "It’s a simple, invisible anti-spam measure."]
 ]
});
X({
 s: [
  ["Normalize the data", "People enter the same thing differently: with trailing spaces, capital letters in an email, phone numbers in different formats. If you save it as is, it’s hard to find duplicates and contact people later. Ask the assistant to normalize data on the server before saving: trim spaces at the edges, lowercase emails, store phone numbers in one format. It’s important that this processing happens on the server, not just in the browser, or it’s just as easy to bypass."],
  ["Input must not become code", "If text from a form is later shown on a page, such as in a list of reviews, it must not be inserted as HTML markup. Otherwise someone can submit a script in a field, and it will run for other visitors. This attack is called cross-site scripting, or XSS. React outputs text safely by default; the dangerous places are where markup is inserted directly, for example via innerHTML. If you see that in AI code, ask whether it can be avoided."],
  ["Double submission", "A person clicked the button, the response is delayed, and they click again. The result is two identical requests. Disabling the button while submitting solves most cases, but not all: the page can be reloaded or the request resent. Ask the assistant to also add simple server-side protection: for example, not accepting an identical request with the same contact within a short time. Test it by clicking the button twice in a row and reloading the page."],
  ["Save first, then notify", "A common scheme: a request arrives, and the server sends you an email or a messenger message. If the notification fails, the request must not be lost. So the order is: first save the data where it’s stored, then send the notification, and log a notification failure. State this directly in the task. By default the assistant may link these steps so that an email service error loses the request entirely."],
  ["Errors for people and for you", "On failure, the user should see a clear phrase: “couldn’t send, please try again or write to us.” Technical details — a database error message, a file path, a service name — must not be shown: they give the person nothing but hint to an attacker how the server works. Their place is in the server log. Ask the assistant to separate these two kinds of messages and check that no details leak out on failure."],
  ["Test data", "When testing a form, don’t use real contacts of strangers and don’t send test requests to clients’ work email. For email there are specially reserved domains like example.com that belong to no one. If the form is already connected to production storage, agree on marking test requests or set up a separate test environment. That way you won’t confuse testing with real requests or pollute the data."]
 ],
 walk: {
  title: "Walkthrough: a repair request form with a photo",
  task: "An appliance repair technician wants clients to submit requests from the site: name, phone, description of the fault and one photo. Requests should reach him as a notification and be stored so none get lost. Outsiders must not be able to see clients’ data and photos.",
  steps: [
   ["Fields and limits", "We write out the fields: name up to eighty characters, phone required, description up to a thousand characters, photo optional. For the photo we set limits right away: images only, one file, a reasonable size. In the task we write that these same limits are checked on the server, since a browser limit is easy to bypass and a file of any type and size can be sent."],
   ["Decide where to store", "We ask the assistant which options suit a small project: the hosting provider’s file storage, a ready-made form service with attachments, or cloud storage. There’s one requirement: files must not sit at a public link that can be guessed. We choose the simplest option that gives closed access, tell the assistant the choice explicitly, and set the storage keys only in the server’s environment variables."],
   ["Server-side file checks", "A file name extension guarantees nothing: a renamed file is easy to pass off as an image. We ask it to check the actual content type and size on the server, save the file under a new random name and reject everything else with a clear message. Separately we ask it not to show the user the technical reasons for rejection but to write them to the log."],
   ["Processing order", "We describe the sequence: validate the data, normalize the phone number, save the request and photo, then send the technician a notification. If the notification fails, the request is still saved and the failure is logged. We add form states: submitting with a disabled button, success with the text “the technician will contact you,” error with input preserved."],
   ["Try to abuse it", "We test more than the normal scenario. We submit a text file renamed as an image. We try an oversized file. We click submit twice. We paste a piece of HTML into the description and see how it appears in the notification. We make sure a photo can’t be opened by direct link without access. Every problem found goes to the assistant with a description of the steps."]
  ]
 },
 faq: [
  ["Do I need a captcha from the start?", "Not necessarily. A captcha gets in people’s way too, so start with invisible measures: a honeypot field and server-side rate limiting. These are often enough for a small site. If spam still comes, add a captcha. Many captcha services can work without challenges for most visitors. The key for verifying a captcha response is secret and stored only on the server."],
  ["Where do I store requests if I don’t have my own database?", "For a first project, a ready-made form service that stores requests and forwards them by email will do, or a spreadsheet your serverless function writes to. What matters is that only you have access and the key is on the server. When requests grow or you need complex logic, move to a database. We’ll cover databases in detail in the backend module."],
  ["How do I make sure server-side validation really works?", "You need to send data bypassing the form. Ask the assistant to write a terminal command that sends a request straight to your handler with empty or invalid fields. If the server accepts such a request, there’s no server-side validation. Another way is to remove the required attribute from a field in the developer tools and submit the form. Do such checks only on your own site."]
 ]
});
Q([
 ["Почему проверка на сервере обязательна?", ["Браузеры не умеют проверять данные", "Проверку в браузере легко обойти, отправив данные напрямую", "Так форма красивее", "Этого требуют хостинги"], 1, "Не доверяйте данным, пришедшим из браузера."],
 ["Где должен храниться ключ сервиса рассылок?", ["В HTML страницы", "На сервере, в переменной окружения", "В комментарии в коде", "В скрытом поле формы"], 1, "Всё, что отправлено в браузер, может прочитать любой посетитель."],
 ["Какие состояния формы описать в задаче, кроме исходного вида?", ["Только успех", "Ошибку в поле, отправку, успех и сбой", "Только тёмную тему", "Никакие"], 1, "Иначе ассистент нередко сделает только исходный вид."],
 ["Что такое поле-ловушка?", ["Обязательное поле email", "Скрытое поле, которое люди не видят, а боты заполняют", "Поле для пароля", "Капча"], 1, "Это простая невидимая мера против спама."]
]);
