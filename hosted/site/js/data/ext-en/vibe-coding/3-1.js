/* English lesson continuation (+5 min): vibe-coding-3-1 (translation of data/ext/vibe-coding/3-1.js). */
Content.ext("vibe-coding-3-1", {
 "s": [
  [
   "Keys in lists",
   "When React renders a list, each element needs a key — the key attribute by which the framework recognizes the element between renders. The key must be stable and unique, such as a task id. AI often uses the array index instead. While the list only grows at the bottom, this is unnoticeable, but on deletion, sorting or inserting at the top, checkmarks and typed text can jump to a neighboring element. If you see an index key in a changing list, ask for it to be replaced with an id."
  ],
  [
   "Controlled inputs",
   "An input field in React is usually made controlled: its value is stored in state, and every keystroke updates that state. Then you always know what’s in the field and can clear it after submitting. An error you meet in AI code is mixing approaches: a value is set but there’s no change handler, and the field stops responding to typing. If a field won’t type, first check the value and onChange pair."
  ],
  [
   "Local and shared state",
   "Not all state needs to be lifted up. Whether a dropdown is open, whether the cursor is hovering, what text is being typed before submitting — these concern only one component, and such state is better kept inside it. Lift only what several components need. If the assistant moved everything into the common parent, the parent swells, and any small change re-renders the whole screen. Ask: who else needs this data?"
  ],
  [
   "Loading data: three states",
   "When data comes from a server, a component has three states: loading, an error occurred, data received. There’s also a fourth case — the data arrived but the list is empty. If you describe only the last one in the task, the assistant often builds only that, and on a slow network a person sees an empty screen. Ask explicitly: an indicator while loading, a clear message with a retry button on error, and a separate message for an empty list."
  ],
  [
   "Persisting across reloads",
   "To keep data from disappearing after a page refresh, it can be stored in localStorage — the browser’s storage. This is a fitting case for an effect: syncing state with external storage. But remember the limits. The data lives only in this browser on this device, the user can erase it, and any script on the page can see it. So no passwords, tokens or other people’s personal data — only what’s fine to lose or show."
  ],
  [
   "Props through many levels",
   "When data is needed by a component deep inside, it has to be passed through several intermediate components that don’t need it themselves. This is called prop drilling. Across two or three levels it’s normal and even clearer. But if the chain gets long, React offers context — a way to make data available to a whole branch of components. Ask the assistant to explain why it chose context or a library, and don’t accept complexity without a reason."
  ]
 ],
 "walk": {
  "title": "Walkthrough: editing a task on double-click",
  "task": "In a task list app we need to add editing: double-clicking a title turns it into an input field, Enter saves, Escape cancels. The list is kept in the parent component TaskApp, and each task is shown by the TaskItem component.",
  "steps": [
   [
    "Assign responsibilities",
    "We describe to the assistant who does what. TaskItem receives the task and an onRename function, knows itself whether it’s currently being edited, and keeps a text draft. TaskApp keeps the list and can rename a task by id. Edit mode is local state: nobody but the task itself needs it, so there’s no reason to lift it up."
   ],
   [
    "Specify an immutable update",
    "Separately we write how to update the list: create a new array where the task with the given id has the new title and the rest stay the same. Without this sentence the assistant may change the title right in the object from state, and the screen won’t update. We check that the list uses a key based on the task id, not the index: otherwise during editing the field might end up on the wrong task."
   ],
   [
    "Think through the edges",
    "We add rules for unusual cases. An empty title after trimming spaces isn’t saved and restores the previous one. Clicking outside the field saves, like Enter. Escape restores the original title unchanged. If the title didn’t change, the list update isn’t called. These rules become the done criteria we’ll later check the work against."
   ],
   [
    "Read the AI code",
    "Having received the edits, we look for familiar problems. Is there a useEffect that copies the title into the draft on every render? It’s most likely unnecessary: the draft only needs to be set when editing starts. Is the input controlled, with a value and onChange pair? Did second copies of the list appear? If something is unclear, we ask about the specific line."
   ],
   [
    "Check against the scenario",
    "We run it and go through the scenarios: rename a task, cancel with Escape, erase the title entirely, rename a task and then delete a neighboring one and make sure the titles didn’t get mixed up. If the app saves to localStorage, we refresh the page and check the new title persisted. Then we record the changes with a commit."
   ]
  ]
 },
 "faq": [
  [
   "Do I have to use React?",
   "No. React is the most widespread option, and assistants write for it with particular confidence because they’ve seen many examples. But the ideas of components, props and state exist in other frameworks too, such as Vue and Svelte. A simple page doesn’t need a framework at all. Choose what’s already used in the project or the builder, and don’t switch frameworks mid-work."
  ],
  [
   "What are hooks, and why are there so many in the code?",
   "Hooks are React functions whose names start with use. They give a component capabilities: useState keeps state, useEffect performs actions in the outside world, and there are others. Hooks have a rule: they’re called only at the top level of a component, not inside conditions and loops. If the assistant broke this rule, React will issue a warning or an error, and it’s worth fixing rather than hiding."
  ],
  [
   "When do I need a separate state library?",
   "For a learning or small project, React’s built-in tools are usually enough: state in components, lifting state up and context. State libraries help when many screens work with the same data and it’s hard to pass around. If the assistant proposes a library on a small project, ask it to show a solution without one and compare. Most often the simple option is clearer and easier to check."
  ]
 ]
}, "en");
