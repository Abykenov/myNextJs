"use client";

import { createContext, useContext, useReducer, useState, type ReactNode } from "react";
import styles from "./page.module.css";

type Theme = "light" | "dark";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
} | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useWorkshopTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useWorkshopTheme must be used inside ThemeProvider");
  }
  return context;
}

function SectionTitle({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className={styles.sectionTitle}>
      <span className={styles.sectionNumber}>{number}</span>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2>{title}</h2>
        <p className={styles.sectionDescription}>{description}</p>
      </div>
    </div>
  );
}

function Code({ children }: { children: string }) {
  return <pre className={styles.code}><code>{children}</code></pre>;
}

function ComponentsDemo() {
  const [clicks, setClicks] = useState(0);

  function DemoButton() {
    return (
      <button className={styles.primaryButton} onClick={() => setClicks((n) => n + 1)}>
        Click me
      </button>
    );
  }

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeading}>
        <span className={styles.liveDot} />
        Live example
      </div>
      <div className={styles.componentPreview}>
        <div className={styles.previewIcon}>🧩</div>
        <div>
          <strong>My first component</strong>
          <p>A reusable button component.</p>
        </div>
        <DemoButton />
      </div>
      <p className={styles.demoResult}>Button clicked <strong>{clicks}</strong> times.</p>
    </div>
  );
}

function PropsDemo() {
  const [name, setName] = useState("Aida");
  const [age, setAge] = useState("20");

  function UserCard({ userName, userAge }: { userName: string; userAge: string }) {
    return (
      <div className={styles.userCard}>
        <div className={styles.avatar}>{userName.slice(0, 1).toUpperCase() || "?"}</div>
        <div>
          <strong>{userName || "Your name"}</strong>
          <p>Age: {userAge || "—"}</p>
        </div>
        <span className={styles.tag}>Student</span>
      </div>
    );
  }

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeading}><span className={styles.liveDot} /> Live example</div>
      <div className={styles.inputGrid}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Age
          <input value={age} onChange={(event) => setAge(event.target.value)} />
        </label>
      </div>
      <p className={styles.miniLabel}>CHILD COMPONENT RECEIVES PROPS</p>
      <UserCard userName={name} userAge={age} />
    </div>
  );
}

function StateDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeading}><span className={styles.liveDot} /> Live example</div>
      <div className={styles.counter}>
        <button className={styles.counterButton} onClick={() => setCount((c) => c - 1)} aria-label="Decrease">−</button>
        <div className={styles.counterValue}>
          <strong>{count}</strong>
          <span>click count</span>
        </div>
        <button className={styles.counterButton} onClick={() => setCount((c) => c + 1)} aria-label="Increase">+</button>
      </div>
      <button className={styles.textButton} onClick={() => setCount(0)}>Reset counter</button>
      <div className={styles.inputGrid}>
        <label>
          Try typing your name
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name..." />
        </label>
      </div>
      <p className={styles.greeting}>Hello, <strong>{name || "stranger"}</strong>!</p>
    </div>
  );
}

function ContextDemo() {
  const { theme, toggleTheme } = useWorkshopTheme();

  return (
    <div className={`${styles.demoBox} ${theme === "dark" ? styles.darkDemo : ""}`}>
      <div className={styles.demoHeading}><span className={styles.liveDot} /> Shared theme example</div>
      <div className={styles.themePreview}>
        <div>
          <strong>{theme === "light" ? "Light theme" : "Dark theme"}</strong>
          <p>This component reads the theme from context.</p>
        </div>
        <button className={styles.primaryButton} onClick={toggleTheme}>
          Switch to {theme === "light" ? "dark" : "light"}
        </button>
      </div>
      <p className={styles.demoResult}>Current context value: <strong>{theme}</strong></p>
    </div>
  );
}

type CartState = { count: number };
type CartAction = { type: "add" } | { type: "remove" } | { type: "reset" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add":
      return { count: state.count + 1 };
    case "remove":
      return { count: Math.max(0, state.count - 1) };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

function ReducerDemo() {
  const [state, dispatch] = useReducer(cartReducer, { count: 0 });

  return (
    <div className={styles.demoBox}>
      <div className={styles.demoHeading}><span className={styles.liveDot} /> Shopping cart reducer</div>
      <div className={styles.cartDemo}>
        <div className={styles.cartIcon}>🛒</div>
        <div className={styles.cartCount}>
          <strong>{state.count}</strong>
          <span>items in cart</span>
        </div>
        <div className={styles.cartActions}>
          <button className={styles.primaryButton} onClick={() => dispatch({ type: "add" })}>+ Add</button>
          <button className={styles.secondaryButton} onClick={() => dispatch({ type: "remove" })}>− Remove</button>
          <button className={styles.textButton} onClick={() => dispatch({ type: "reset" })}>Reset</button>
        </div>
      </div>
      <p className={styles.demoResult}>Each button sends an action. The reducer decides the next state.</p>
    </div>
  );
}

type Todo = { id: number; text: string; done: boolean };
type TodoAction =
  | { type: "add"; text: string }
  | { type: "toggle"; id: number }
  | { type: "delete"; id: number };

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case "toggle":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case "delete":
      return state.filter((todo) => todo.id !== action.id);
    default:
      return state;
  }
}

function TodoPractice() {
  const [todos, dispatch] = useReducer(todoReducer, [
    { id: 1, text: "Learn components", done: true },
    { id: 2, text: "Practice props", done: false },
    { id: 3, text: "Build a mini app", done: false },
  ]);
  const [text, setText] = useState("");

  function addTodo() {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: "add", text: trimmed });
    setText("");
  }

  return (
    <div className={styles.todoBox}>
      <div className={styles.demoHeading}><span className={styles.liveDot} /> Your mini to-do app</div>
      <div className={styles.todoInput}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") addTodo();
          }}
          placeholder="Write a new task..."
          aria-label="New task"
        />
        <button className={styles.primaryButton} onClick={addTodo}>Add task</button>
      </div>
      <ul className={styles.todoList}>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label className={styles.todoLabel}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => dispatch({ type: "toggle", id: todo.id })}
              />
              <span className={todo.done ? styles.completed : ""}>{todo.text}</span>
            </label>
            <button
              className={styles.deleteButton}
              onClick={() => dispatch({ type: "delete", id: todo.id })}
              aria-label={`Delete ${todo.text}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.demoResult}>
        {todos.filter((todo) => todo.done).length} of {todos.length} tasks completed
      </p>
    </div>
  );
}

function WorkshopContent() {
  const lessons = [
    ["01", "Components", "#components"],
    ["02", "Props", "#props"],
    ["03", "useState", "#usestate"],
    ["04", "useContext", "#usecontext"],
    ["05", "useReducer", "#usereducer"],
    ["06", "Practice", "#practice"],
  ];

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <a className={styles.brand} href="#top"><span className={styles.brandMark}>R</span> React<span>Lab</span></a>
        <div className={styles.topbarRight}>
          <span className={styles.levelPill}>BEGINNER WORKSHOP</span>
          <a className={styles.githubLink} href="https://nextjs.org/docs" target="_blank" rel="noreferrer">Next.js docs ↗</a>
        </div>
      </header>

      <div className={styles.layout} id="top">
        <aside className={styles.sidebar}>
          <p className={styles.sidebarCaption}>YOUR ROADMAP</p>
          <nav>
            {lessons.map(([number, label, href]) => (
              <a href={href} key={number}>
                <span>{number}</span>{label}
              </a>
            ))}
          </nav>
          <div className={styles.sidebarNote}>
            <span>✦</span>
            <strong>Learn by doing</strong>
            <p>Try every example. Change the code and see what happens.</p>
          </div>
        </aside>

        <div className={styles.content}>
          <section className={styles.hero}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>REACT BASICS IN NEXT.JS APP ROUTER</p>
              <h1>Build your React<br /><span>foundation.</span></h1>
              <p className={styles.heroText}>
                Five essential ideas, explained with small examples you can try yourself.
                No experience needed — just curiosity.
              </p>
              <a className={styles.heroButton} href="#components">Start learning <span>↓</span></a>
            </div>
            <div className={styles.heroVisual} aria-hidden="true">
              <div className={styles.orbit orbitOne} />
              <div className={styles.orbit orbitTwo} />
              <div className={styles.reactLogo}>⚛</div>
              <span className={styles.floatTag}>React</span>
              <span className={styles.floatTag2}>Next.js</span>
              <span className={styles.floatTag3}>useState()</span>
            </div>
          </section>

          <section className={styles.roadmap}>
            <div>
              <p className={styles.eyebrow}>THE ROADMAP</p>
              <h2>Five ideas, in this order.</h2>
            </div>
            <div className={styles.roadmapGrid}>
              {[
                ["01", "Components", "The building blocks of your page"],
                ["02", "Props", "Data you pass into a component"],
                ["03", "useState", "A component’s own memory"],
                ["04", "useContext", "Share data without passing props"],
                ["05", "useReducer", "Many actions, one set of rules"],
              ].map(([n, title, text]) => (
                <a className={styles.roadmapItem} href={`#${title.toLowerCase()}`} key={n}>
                  <span>{n}</span><strong>{title}</strong><small>{text}</small>
                </a>
              ))}
            </div>
          </section>

          <section className={styles.setup}>
            <div className={styles.setupIcon}>⌘</div>
            <div>
              <p className={styles.eyebrow}>GET READY</p>
              <h3>Open your Next.js project</h3>
              <p>For a fresh practice project, run these commands in your terminal:</p>
              <Code>{`npx create-next-app@latest my-react-lesson\ncd my-react-lesson\nnpm run dev`}</Code>
              <p className={styles.smallNote}>In this existing project, open the files under <code>app/react-basics/</code>. This workshop page is a client component so its interactive demos can use React hooks.</p>
            </div>
          </section>

          <section className={styles.lesson} id="components">
            <SectionTitle number="01" eyebrow="THE BUILDING BLOCKS" title="Components" description="A component is a function that returns UI. Think LEGO: a big page is built from small, reusable pieces." />
            <div className={styles.lessonGrid}>
              <div className={styles.lessonText}>
                <p>Write <code>ProductCard</code> once, then use it four times — or four hundred. In Next.js, files such as <code>page.tsx</code> and <code>layout.tsx</code> are also components.</p>
                <div className={styles.tip}><strong>Three rules</strong><ul><li>The name starts with a capital letter.</li><li>It returns JSX.</li><li>You can reuse it anywhere.</li></ul></div>
              </div>
              <Code>{`// app/components/Button.tsx\nexport default function Button() {\n  return (\n    <button>Click me</button>\n  );\n}\n\n// app/page.tsx\nimport Button from "./components/Button";\n\nexport default function Home() {\n  return (\n    <main>\n      <h1>My shop</h1>\n      <Button />\n      <Button />\n    </main>\n  );\n}`}</Code>
            </div>
            <ComponentsDemo />
          </section>

          <section className={styles.lesson} id="props">
            <SectionTitle number="02" eyebrow="PASS DATA DOWN" title="Props" description="Props are inputs you pass from a parent component to a child component." />
            <div className={styles.lessonGrid}>
              <div className={styles.lessonText}>
                <p>The parent owns the data. The child receives it and displays it. Data flows in one direction: parent → child.</p>
                <div className={styles.tip}><strong>Remember</strong><ul><li>Props are read-only: don't change them inside the child.</li><li>They can be text, numbers, arrays, objects or functions.</li><li><code>children</code> is a special prop for content between tags.</li></ul></div>
              </div>
              <Code>{`// app/components/UserCard.tsx\ntype UserCardProps = {\n  name: string;\n  age: number;\n};\n\nexport default function UserCard({ name, age }: UserCardProps) {\n  return (\n    <section>\n      <h2>{name}</h2>\n      <p>Age: {age}</p>\n    </section>\n  );\n}\n\n// app/page.tsx\n<UserCard name="Aida" age={20} />`}</Code>
            </div>
            <PropsDemo />
          </section>

          <section className={styles.ruleBanner}>
            <span className={styles.ruleIcon}>!</span>
            <div><strong>Next.js App Router rule: hooks need “use client”</strong><p>Components are Server Components by default. Add <code>"use client";</code> at the top of a file when it needs state, context, event handlers or browser APIs.</p></div>
          </section>

          <section className={styles.lesson} id="usestate">
            <SectionTitle number="03" eyebrow="A COMPONENT'S MEMORY" title="useState" description="useState lets a component remember a value and update the screen when that value changes." />
            <div className={styles.lessonGrid}>
              <div className={styles.lessonText}>
                <p><code>useState(0)</code> sets the starting value. React gives you the current value and a setter function.</p>
                <div className={styles.definitionList}>
                  <div><strong>count</strong><span>The current value. Read it in JSX.</span></div>
                  <div><strong>setCount</strong><span>The function that updates the value.</span></div>
                  <div><strong>Re-render</strong><span>React runs the component again to show the new value.</span></div>
                </div>
              </div>
              <Code>{`"use client";\nimport { useState } from "react";\n\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>You clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>\n        +1\n      </button>\n    </div>\n  );\n}`}</Code>
            </div>
            <StateDemo />
            <div className={styles.tipWide}><strong>Three state rules</strong><span>Don't change state directly — use the setter.</span><span>For arrays and objects, create a new copy.</span><span>When the next value depends on the old one, use a function: <code>setCount(c =&gt; c + 1)</code>.</span></div>
          </section>

          <section className={styles.lesson} id="usecontext">
            <SectionTitle number="04" eyebrow="SHARE DATA THROUGH A TREE" title="useContext" description="Context helps components share a value without passing props through every level." />
            <div className={styles.contextCompare}>
              <div><p className={styles.miniLabel}>WITHOUT CONTEXT</p><div className={styles.flowNode}>App — has user</div><div className={styles.flowLine}>↓ passes user</div><div className={styles.flowNode}>Layout — passes it on</div><div className={styles.flowLine}>↓ passes user</div><div className={styles.flowNode}>Avatar — needs user</div><small>This is called prop drilling.</small></div>
              <div><p className={styles.miniLabel}>WITH CONTEXT</p><div className={styles.flowNode}>UserContext.Provider</div><div className={styles.flowLine}>↓ shared value</div><div className={styles.flowNode}>Any child can read it</div><div className={styles.flowLine}>↓ useContext()</div><div className={styles.flowNode}>Avatar — gets user</div><small>Middle components stay clean.</small></div>
            </div>
            <div className={styles.lessonGrid}>
              <div className={styles.lessonText}>
                <p>First create a context, then place a Provider around the components that need the value. A child reads it with <code>useContext</code>.</p>
                <div className={styles.tip}><strong>Good uses</strong><p>Theme, signed-in user, language (EN / RU / KG), or shopping cart.</p></div>
              </div>
              <Code>{`"use client";\nimport { createContext, useContext, useState } from "react";\n\nconst ThemeContext = createContext(null);\n\nfunction ThemeProvider({ children }) {\n  const [theme, setTheme] = useState("light");\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}\n\nfunction Header() {\n  const { theme, setTheme } = useContext(ThemeContext);\n  return (\n    <button onClick={() => setTheme("dark")}>\n      Now: {theme}\n    </button>\n  );\n}`}</Code>
            </div>
            <ContextDemo />
            <p className={styles.smallNote}>In a real app, put the provider in a separate client component and wrap <code>{`{children}`}</code> with it in <code>app/layout.tsx</code>. The layout itself can remain a Server Component.</p>
          </section>

          <section className={styles.lesson} id="usereducer">
            <SectionTitle number="05" eyebrow="STATE + RULES IN ONE PLACE" title="useReducer" description="useReducer is useful when many actions update the same state and you want all the rules in one function." />
            <div className={styles.reducerFlow}>
              <div><strong>dispatch(action)</strong><span>“This happened”</span></div><b>→</b>
              <div><strong>reducer(state, action)</strong><span>Apply the rules</span></div><b>→</b>
              <div><strong>New state</strong><span>React updates the UI</span></div>
            </div>
            <div className={styles.lessonGrid}>
              <div className={styles.lessonText}>
                <p>Think of a bank teller: you submit a request, the teller follows the rules, and the account balance changes. You don't edit the balance directly.</p>
                <div className={styles.tip}><strong>Two parts</strong><ul><li><code>state</code> — the data right now.</li><li><code>action</code> — what happened, often an object with a <code>type</code>.</li></ul></div>
              </div>
              <Code>{`// cartReducer.ts\nexport function cartReducer(state, action) {\n  switch (action.type) {\n    case "add":\n      return { count: state.count + 1 };\n    case "remove":\n      return { count: Math.max(0, state.count - 1) };\n    case "reset":\n      return { count: 0 };\n    default:\n      return state;\n  }\n}`}</Code>
            </div>
            <ReducerDemo />
            <p className={styles.smallNote}>The component says WHAT happened by dispatching an action. The reducer says HOW the state changes. Always return a new state; don't edit the old one.</p>
          </section>

          <section className={styles.compareSection}>
            <p className={styles.eyebrow}>QUICK DECISION GUIDE</p>
            <h2>Which one do I use?</h2>
            <div className={styles.compareTable}>
              <div className={styles.compareHeader}><span>Tool</span><span>What it is</span><span>Use it when…</span></div>
              {[
                ["Component", "Reusable piece of UI", "UI repeats or gets big"],
                ["Props", "Data from parent to child", "Same UI, different data"],
                ["useState", "A component's own memory", "One simple value changes"],
                ["useContext", "Shared data for a component tree", "Many levels need the same data"],
                ["useReducer", "State plus rules in one function", "Many actions change one state"],
              ].map((row) => <div className={styles.compareRow} key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span><span>{row[2]}</span></div>)}
            </div>
            <p className={styles.finalTip}>Start simple: components and props first, then useState. Reach for useContext or useReducer when the app needs them.</p>
          </section>

          <section className={styles.practice} id="practice">
            <div className={styles.practiceHeader}>
              <div><p className={styles.eyebrow}>YOUR TURN</p><h2>Build a mini to-do app.</h2><p>Try the working example below. Add tasks, mark them complete, and delete them.</p></div>
              <span className={styles.practiceBadge}>PRACTICE</span>
            </div>
            <TodoPractice />
            <div className={styles.checklist}>
              <strong>Your learning checklist</strong>
              <span>01 — Create a TodoItem component that takes a text prop.</span>
              <span>02 — Keep the list in state.</span>
              <span>03 — Add an input and an Add button.</span>
              <span>04 — Move add, toggle and delete into a todoReducer.</span>
              <span>05 — Bonus: add a light / dark theme with useContext.</span>
            </div>
          </section>

          <footer className={styles.footer}>
            <span className={styles.brand}><span className={styles.brandMark}>R</span> React<span>Lab</span></span>
            <p>One concept at a time. Keep building.</p>
            <a href="#top">Back to top ↑</a>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default function ReactBasicsPage() {
  return (
    <ThemeProvider>
      <WorkshopContent />
    </ThemeProvider>
  );
}
