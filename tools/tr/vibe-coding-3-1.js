S({
 lead: "When an app grows beyond one page, the code needs to be split into parts. Modern frontends are built from components — reusable blocks of interface — and whatever changes while the app runs is kept in state. Understanding these two ideas helps you give AI precise tasks and find the cause when the interface behaves strangely.",
 hook: "You add an “open only” filter to a task list — and the task counter in the header stops updating. You ask the assistant to fix the counter — the filter breaks. An hour later the code has three copies of one list in different places, and they disagree with each other.",
 learn: [
  "Split an interface into components and describe to AI what each one receives and shows",
  "Decide where state should live and what can simply be calculated from it",
  "Spot typical state errors in AI code: duplicates, unnecessary effects, in-place mutations"
 ],
 s: [
  ["A component is a piece of interface", "A component is a function that receives data and returns part of the interface: a product card, a button, a list. In React — the most widespread framework, and the one AI assistants most often work with — a component looks like a function returning markup. A good rule: if a block repeats or can be described in one sentence, it’s a candidate for a separate component."],
  ["Props are inputs", "A component receives data through props — parameters passed by the parent component. A task card receives a title and a done flag and knows nothing about the list as a whole. When describing a task to AI, name the props explicitly: “the TaskItem component receives task and onToggle, shows the title and a checkbox.” That way the assistant makes the component independent and easy to check."],
  ["State is what changes", "State is data that changes while a person works with the app: the task list, the text in an input field, whether a menu is open. When state changes, React re-renders the components that depend on it. The main rule: every piece of data should have one source of truth. If the task list is stored in two places, sooner or later the copies will diverge."],
  ["Where to keep state", "Keep state in the nearest common parent of the components that need it. If the task list is needed by both the list itself and the counter in the header, it should live above both and be passed to them through props. This is called lifting state up. When data is needed at different ends of a large app, the assistant may suggest a shared context or a state library, but it’s worth starting simple."],
  ["Calculate, don’t store", "A common mistake in AI code is storing in state what can be calculated. The number of open tasks, a filtered list, a total sum are computed from the main list on every render. If you store them separately, you have to keep them in sync by hand, and one day that breaks. Ask the assistant: “remove from state everything that can be calculated from other data.”"],
  ["Careful with effects", "React has useEffect — a mechanism for actions outside rendering: a server request, a subscription, a timer. AI often uses effects where a simple calculation would do, for example to update a filtered list. This causes extra re-renders and sometimes an infinite loop. When you see an effect, ask: what external thing does it synchronize the component with? If the answer is “nothing,” the effect is most likely unnecessary."],
  ["Don’t mutate data in place", "State in React is updated by creating a new value, not changing the old one. If code adds an element with push to an array from state, React may not notice the change, and the screen won’t update. The right way is to create a new array containing both the old elements and the new one. When reading AI code, look for direct mutations of arrays and objects from state."]
 ],
 sx: [
  ["How to ask for a component to be split", "When a component has grown to hundreds of lines, ask: “split this component into several without changing behavior; describe which props each receives and where state lives; afterward, check that the project builds.” The requirement not to change behavior and a short description of the new structure make such a refactoring — restructuring code without changing how it works — checkable."]
 ],
 viz: [
  {kind: "code", title: "One source of truth and computed values", text: 'function TaskApp() {\n  const [tasks, setTasks] = useState([]);\n  const [onlyOpen, setOnlyOpen] = useState(false);\n\n  // computed during render, not stored separately\n  const openCount = tasks.filter(t => !t.done).length;\n  const visible = onlyOpen ? tasks.filter(t => !t.done) : tasks;\n\n  const add = title => setTasks(prev =>\n    [...prev, { id: crypto.randomUUID(), title, done: false }]);\n\n  return <TaskList tasks={visible} openCount={openCount} onAdd={add} />;\n}'},
  {kind: "split", title: "State: duplicates vs one source", bad: "const [tasks, setTasks] = useState([]);\nconst [openTasks, setOpenTasks] = useState([]);\nconst [count, setCount] = useState(0);\n// three copies to sync by hand", good: "const [tasks, setTasks] = useState([]);\nconst openTasks = tasks.filter(t => !t.done);\nconst count = openTasks.length;\n// one source, the rest is computed", note: "The fewer copies of data, the fewer places they can diverge."},
  {kind: "table", title: "What to check in AI components", head: ["Sign in the code", "What to ask the assistant"], rows: [["The same data stored twice", "What’s the source of truth here?"], ["useEffect with no outside world", "What does it synchronize the component with?"], ["push or editing an object from state", "Why not a new value?"], ["A component of hundreds of lines", "How to split it without changing behavior?"]]}
 ],
 cs: {
  title: "Example: a counter that lagged behind",
  before: "In a shopping list app, the filter and the counter kept their own copies of the list, updated by an effect. After deleting an item, the counter showed the old number until the page was reloaded.",
  after: "They asked the assistant to keep a single list in the common parent and compute the filtered list and the counter during render, removing the unnecessary effect. They checked the scenario: add, mark, delete.",
  result: "The component’s code got shorter, the counter and filter always match the list, and new features are easier to add because data changes in one place."
 },
 err: [
  "Storing the same data in several states and syncing them by hand",
  "Keeping in state what’s computed from other data: totals, filters, counters",
  "Accepting useEffect where an ordinary calculation during render is enough",
  "Mutating an array or object from state in place and wondering why the screen didn’t update"
 ],
 why: "An interface in React is a function of state: when data changes, components re-render. If data has one source of truth and everything derived is computed, the screen can’t diverge from the data. Errors appear where the truth is stored in several places and synced by hand.",
 q: [
  ["What should every piece of data in state have?", ["Two backups", "One source of truth", "Its own effect", "A separate component"], 1, "If data is stored in two places, the copies will eventually diverge."],
  ["Where should state needed by two sibling components live?", ["In each of them separately", "In their nearest common parent", "In a global variable", "In localStorage only"], 1, "This is called lifting state up."],
  ["Should a filtered list be kept in its own state?", ["Yes, always", "No — compute it from the main list during render", "Only with useEffect", "Only in a separate file"], 1, "Derived values stored separately must be synced by hand and eventually break."],
  ["Why might the screen not update after push into a state array?", ["push is too slow", "React may not notice an in-place change; a new array is needed", "Arrays can’t be in state", "The browser blocks it"], 1, "State is updated by creating a new value."]
 ]
});
X({
 s: [
  ["Keys in lists", "When React renders a list, each element needs a key — the key attribute by which the framework recognizes the element between renders. The key must be stable and unique, such as a task id. AI often uses the array index instead. While the list only grows at the bottom, this is unnoticeable, but on deletion, sorting or inserting at the top, checkmarks and typed text can jump to a neighboring element. If you see an index key in a changing list, ask for it to be replaced with an id."],
  ["Controlled inputs", "An input field in React is usually made controlled: its value is stored in state, and every keystroke updates that state. Then you always know what’s in the field and can clear it after submitting. An error you meet in AI code is mixing approaches: a value is set but there’s no change handler, and the field stops responding to typing. If a field won’t type, first check the value and onChange pair."],
  ["Local and shared state", "Not all state needs to be lifted up. Whether a dropdown is open, whether the cursor is hovering, what text is being typed before submitting — these concern only one component, and such state is better kept inside it. Lift only what several components need. If the assistant moved everything into the common parent, the parent swells, and any small change re-renders the whole screen. Ask: who else needs this data?"],
  ["Loading data: three states", "When data comes from a server, a component has three states: loading, an error occurred, data received. There’s also a fourth case — the data arrived but the list is empty. If you describe only the last one in the task, the assistant often builds only that, and on a slow network a person sees an empty screen. Ask explicitly: an indicator while loading, a clear message with a retry button on error, and a separate message for an empty list."],
  ["Persisting across reloads", "To keep data from disappearing after a page refresh, it can be stored in localStorage — the browser’s storage. This is a fitting case for an effect: syncing state with external storage. But remember the limits. The data lives only in this browser on this device, the user can erase it, and any script on the page can see it. So no passwords, tokens or other people’s personal data — only what’s fine to lose or show."],
  ["Props through many levels", "When data is needed by a component deep inside, it has to be passed through several intermediate components that don’t need it themselves. This is called prop drilling. Across two or three levels it’s normal and even clearer. But if the chain gets long, React offers context — a way to make data available to a whole branch of components. Ask the assistant to explain why it chose context or a library, and don’t accept complexity without a reason."]
 ],
 walk: {
  title: "Walkthrough: editing a task on double-click",
  task: "In a task list app we need to add editing: double-clicking a title turns it into an input field, Enter saves, Escape cancels. The list is kept in the parent component TaskApp, and each task is shown by the TaskItem component.",
  steps: [
   ["Assign responsibilities", "We describe to the assistant who does what. TaskItem receives the task and an onRename function, knows itself whether it’s currently being edited, and keeps a text draft. TaskApp keeps the list and can rename a task by id. Edit mode is local state: nobody but the task itself needs it, so there’s no reason to lift it up."],
   ["Specify an immutable update", "Separately we write how to update the list: create a new array where the task with the given id has the new title and the rest stay the same. Without this sentence the assistant may change the title right in the object from state, and the screen won’t update. We check that the list uses a key based on the task id, not the index: otherwise during editing the field might end up on the wrong task."],
   ["Think through the edges", "We add rules for unusual cases. An empty title after trimming spaces isn’t saved and restores the previous one. Clicking outside the field saves, like Enter. Escape restores the original title unchanged. If the title didn’t change, the list update isn’t called. These rules become the done criteria we’ll later check the work against."],
   ["Read the AI code", "Having received the edits, we look for familiar problems. Is there a useEffect that copies the title into the draft on every render? It’s most likely unnecessary: the draft only needs to be set when editing starts. Is the input controlled, with a value and onChange pair? Did second copies of the list appear? If something is unclear, we ask about the specific line."],
   ["Check against the scenario", "We run it and go through the scenarios: rename a task, cancel with Escape, erase the title entirely, rename a task and then delete a neighboring one and make sure the titles didn’t get mixed up. If the app saves to localStorage, we refresh the page and check the new title persisted. Then we record the changes with a commit."]
  ]
 },
 faq: [
  ["Do I have to use React?", "No. React is the most widespread option, and assistants write for it with particular confidence because they’ve seen many examples. But the ideas of components, props and state exist in other frameworks too, such as Vue and Svelte. A simple page doesn’t need a framework at all. Choose what’s already used in the project or the builder, and don’t switch frameworks mid-work."],
  ["What are hooks, and why are there so many in the code?", "Hooks are React functions whose names start with use. They give a component capabilities: useState keeps state, useEffect performs actions in the outside world, and there are others. Hooks have a rule: they’re called only at the top level of a component, not inside conditions and loops. If the assistant broke this rule, React will issue a warning or an error, and it’s worth fixing rather than hiding."],
  ["When do I need a separate state library?", "For a learning or small project, React’s built-in tools are usually enough: state in components, lifting state up and context. State libraries help when many screens work with the same data and it’s hard to pass around. If the assistant proposes a library on a small project, ask it to show a solution without one and compare. Most often the simple option is clearer and easier to check."]
 ]
});
Q([
 ["Что должно быть у каждого кусочка данных в состоянии?", ["Две резервные копии", "Один источник правды", "Собственный эффект", "Отдельный компонент"], 1, "Если данные хранятся в двух местах, копии рано или поздно разойдутся."],
 ["Где хранить состояние, которое нужно двум соседним компонентам?", ["В каждом из них отдельно", "В их ближайшем общем родителе", "В глобальной переменной", "Только в localStorage"], 1, "Это называют подъёмом состояния."],
 ["Нужно ли хранить отфильтрованный список в отдельном состоянии?", ["Да, всегда", "Нет — вычислять его из основного списка при отрисовке", "Только через useEffect", "Только в отдельном файле"], 1, "Производные значения, хранимые отдельно, приходится синхронизировать вручную, и однажды это ломается."],
 ["Почему экран может не обновиться после push в массив из состояния?", ["push слишком медленный", "React может не заметить изменение на месте; нужен новый массив", "Массивы нельзя хранить в состоянии", "Браузер это блокирует"], 1, "Состояние обновляют, создавая новое значение."]
]);
