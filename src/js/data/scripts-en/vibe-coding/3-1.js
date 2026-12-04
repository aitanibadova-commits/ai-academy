/* English lesson script and theory: vibe-coding-3-1 (translation of data/scripts/vibe-coding/3-1.js; q — check questions). */
Content.script("vibe-coding-3-1", {
 "lead": "When an app grows beyond one page, the code needs to be split into parts. Modern frontends are built from components — reusable blocks of interface — and whatever changes while the app runs is kept in state. Understanding these two ideas helps you give AI precise tasks and find the cause when the interface behaves strangely.",
 "hook": "You add an “open only” filter to a task list — and the task counter in the header stops updating. You ask the assistant to fix the counter — the filter breaks. An hour later the code has three copies of one list in different places, and they disagree with each other.",
 "learn": [
  "Split an interface into components and describe to AI what each one receives and shows",
  "Decide where state should live and what can simply be calculated from it",
  "Spot typical state errors in AI code: duplicates, unnecessary effects, in-place mutations"
 ],
 "s": [
  [
   "A component is a piece of interface",
   "A component is a function that receives data and returns part of the interface: a product card, a button, a list. In React — the most widespread framework, and the one AI assistants most often work with — a component looks like a function returning markup. A good rule: if a block repeats or can be described in one sentence, it’s a candidate for a separate component."
  ],
  [
   "Props are inputs",
   "A component receives data through props — parameters passed by the parent component. A task card receives a title and a done flag and knows nothing about the list as a whole. When describing a task to AI, name the props explicitly: “the TaskItem component receives task and onToggle, shows the title and a checkbox.” That way the assistant makes the component independent and easy to check."
  ],
  [
   "State is what changes",
   "State is data that changes while a person works with the app: the task list, the text in an input field, whether a menu is open. When state changes, React re-renders the components that depend on it. The main rule: every piece of data should have one source of truth. If the task list is stored in two places, sooner or later the copies will diverge."
  ],
  [
   "Where to keep state",
   "Keep state in the nearest common parent of the components that need it. If the task list is needed by both the list itself and the counter in the header, it should live above both and be passed to them through props. This is called lifting state up. When data is needed at different ends of a large app, the assistant may suggest a shared context or a state library, but it’s worth starting simple."
  ],
  [
   "Calculate, don’t store",
   "A common mistake in AI code is storing in state what can be calculated. The number of open tasks, a filtered list, a total sum are computed from the main list on every render. If you store them separately, you have to keep them in sync by hand, and one day that breaks. Ask the assistant: “remove from state everything that can be calculated from other data.”"
  ],
  [
   "Careful with effects",
   "React has useEffect — a mechanism for actions outside rendering: a server request, a subscription, a timer. AI often uses effects where a simple calculation would do, for example to update a filtered list. This causes extra re-renders and sometimes an infinite loop. When you see an effect, ask: what external thing does it synchronize the component with? If the answer is “nothing,” the effect is most likely unnecessary."
  ],
  [
   "Don’t mutate data in place",
   "State in React is updated by creating a new value, not changing the old one. If code adds an element with push to an array from state, React may not notice the change, and the screen won’t update. The right way is to create a new array containing both the old elements and the new one. When reading AI code, look for direct mutations of arrays and objects from state."
  ]
 ],
 "sx": [
  [
   "How to ask for a component to be split",
   "When a component has grown to hundreds of lines, ask: “split this component into several without changing behavior; describe which props each receives and where state lives; afterward, check that the project builds.” The requirement not to change behavior and a short description of the new structure make such a refactoring — restructuring code without changing how it works — checkable."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "One source of truth and computed values",
   "text": "function TaskApp() {\n  const [tasks, setTasks] = useState([]);\n  const [onlyOpen, setOnlyOpen] = useState(false);\n\n  // computed during render, not stored separately\n  const openCount = tasks.filter(t => !t.done).length;\n  const visible = onlyOpen ? tasks.filter(t => !t.done) : tasks;\n\n  const add = title => setTasks(prev =>\n    [...prev, { id: crypto.randomUUID(), title, done: false }]);\n\n  return <TaskList tasks={visible} openCount={openCount} onAdd={add} />;\n}"
  },
  {
   "kind": "split",
   "title": "State: duplicates vs one source",
   "bad": "const [tasks, setTasks] = useState([]);\nconst [openTasks, setOpenTasks] = useState([]);\nconst [count, setCount] = useState(0);\n// three copies to sync by hand",
   "good": "const [tasks, setTasks] = useState([]);\nconst openTasks = tasks.filter(t => !t.done);\nconst count = openTasks.length;\n// one source, the rest is computed",
   "note": "The fewer copies of data, the fewer places they can diverge."
  },
  {
   "kind": "table",
   "title": "What to check in AI components",
   "head": [
    "Sign in the code",
    "What to ask the assistant"
   ],
   "rows": [
    [
     "The same data stored twice",
     "What’s the source of truth here?"
    ],
    [
     "useEffect with no outside world",
     "What does it synchronize the component with?"
    ],
    [
     "push or editing an object from state",
     "Why not a new value?"
    ],
    [
     "A component of hundreds of lines",
     "How to split it without changing behavior?"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a counter that lagged behind",
  "before": "In a shopping list app, the filter and the counter kept their own copies of the list, updated by an effect. After deleting an item, the counter showed the old number until the page was reloaded.",
  "after": "They asked the assistant to keep a single list in the common parent and compute the filtered list and the counter during render, removing the unnecessary effect. They checked the scenario: add, mark, delete.",
  "result": "The component’s code got shorter, the counter and filter always match the list, and new features are easier to add because data changes in one place."
 },
 "err": [
  "Storing the same data in several states and syncing them by hand",
  "Keeping in state what’s computed from other data: totals, filters, counters",
  "Accepting useEffect where an ordinary calculation during render is enough",
  "Mutating an array or object from state in place and wondering why the screen didn’t update"
 ],
 "why": "An interface in React is a function of state: when data changes, components re-render. If data has one source of truth and everything derived is computed, the screen can’t diverge from the data. Errors appear where the truth is stored in several places and synced by hand.",
 "q": [
  [
   "What should every piece of data in state have?",
   [
    "A backup copy in localStorage",
    "One source of truth",
    "Its own effect for syncing",
    "A separate component to display it"
   ],
   1,
   "If data is stored in two places, the copies will eventually diverge."
  ],
  [
   "Where should state needed by two sibling components live?",
   [
    "In each of them separately, synced with effects",
    "In a global variable on the window object",
    "In their nearest common parent",
    "In localStorage only"
   ],
   2,
   "This is called lifting state up."
  ],
  [
   "Should a filtered list be kept in its own state?",
   [
    "Yes, to avoid recalculating it every time",
    "Only with a useEffect that recalculates it whenever the main list changes",
    "Yes, but in a separate context",
    "No — compute it from the main list during render"
   ],
   3,
   "Derived values stored separately must be synced by hand and eventually break."
  ],
  [
   "Why might the screen not update after push into a state array?",
   [
    "React may not notice an in-place change; a new array is needed",
    "push only takes effect after the next click",
    "Arrays can’t be kept in state, only objects and simple values",
    "State only updates once per second"
   ],
   0,
   "State is updated by creating a new value."
  ]
 ]
}, "en");
