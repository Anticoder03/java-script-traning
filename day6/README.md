# JavaScript 5-Day Course — 30 MCQs, Quiz Server & Interview Questions

This project is based on the material in this folder:

| Source | Topics |
| --- | --- |
| `day1/index.js` | `var`, `let`, `const`, hoisting |
| `day2/index.js` | Assignment, arithmetic and comparison operators |
| `day2/decision-making.js` | `if` / `else if` / `else`, `switch...case`, `for`, `while`, `do...while` |
| `day3/index.html`, `day3/script.js`, `day3/event.js` | DOM selection (`getElementById`, `getElementsByClassName`, `querySelector`), `innerText`, `style`, `addEventListener`, `dblclick`, inline `onclick` |
| `day4/index.html`, `day4/script.js` | Form fields and validation (name required, age 18–140) |
| `day5/index.html`, `day5/script.js` | Event propagation, capture phase (`true` third argument) |
| `assignments/first.txt` | HTML, CSS (selectors, navbar, Flexbox/Grid) and JavaScript (calculator, grades, multiplication tables, To-Do List) |

---

## 1. How to Run the Quiz Server

Requirements: **Node.js** (v18+ recommended). No npm packages need to be installed — it uses only Node's built-in modules.

```bash
cd "D:\java script ten"
node server.js
# or: npm start
```

Open **http://localhost:3000** in your browser.

Optional environment variables: `PORT` (default `3000`), `HOST` (default `0.0.0.0`).

### What the server does

- Serves the interactive 30-MCQ quiz in the browser (`/`).
- Grades each submission **on the server** using `mcqs.js` (answers are never sent to the browser).
- **Prints the full result to the terminal console**: participant name, score, percentage, correct/incorrect/unanswered counts, and a per-question PASS/FAIL/SKIP breakdown.
- **Shows results to users**: a score + answer review appears right after submission, and the **Results** tab lists all captured submissions.
- Persists submissions to `results.json` so results survive a server restart.

### API endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Quiz web page |
| `GET` | `/api/mcqs` | 30 questions and options (without answers) |
| `POST` | `/api/submit` | Submit `{ "name": "...", "answers": { "1": 2, ... } }`; grades, logs to console, stores, and returns the result with explanations |
| `GET` | `/api/results` | All captured submissions (newest first; optional `?limit=50`) |

Example submission with `curl`:

```bash
curl -X POST http://localhost:3000/api/submit ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Ashish\",\"answers\":{\"1\":2,\"2\":1}}"
```

### Project files

```
mcqs.js           # The 30 questions, correct answers, and explanations (shared by server & docs)
server.js         # Node.js HTTP server: quiz, grading, console logging, results API
public/index.html # Quiz and results UI
public/styles.css # Styles for the UI
public/app.js     # Frontend logic: rendering, progress, submission, review
results.json      # Created automatically when the first result is submitted
README.md         # This file: all 30 MCQs + 20 interview questions
```

---

## 2. All 30 Multiple Choice Questions (with Answers)

### Day 1 — Variables & Hoisting

**Q1. Which keyword declares a variable that can be both redeclared and reassigned?**
- A. `let`
- B. `const`
- C. `var`
- D. `static`

**Answer: C — `var`**
Explanation: `day1/index.js` notes: `var -> can be redeclared and reassigned`.

**Q2. Which keyword allows a variable to be reassigned but NOT redeclared in the same scope?**
- A. `var`
- B. `let`
- C. `const`
- D. `function`

**Answer: B — `let`**
Explanation: `day1/index.js`: `let -> can be reassigned but not redeclared`; a second `let b = 23;` throws a SyntaxError.

**Q3. After `const pi = 3.14;`, what happens when you run `pi = 123;`?**
- A. `pi` becomes `123`
- B. Nothing happens
- C. It throws a `TypeError` because `const` cannot be reassigned
- D. It prints `undefined`

**Answer: C**
Explanation: `const` prevents both redeclaration and reassignment. `day1/index.js`: `pi = 123; -> show an error because const cannot be reassigned`.

**Q4. As demonstrated in `day1/index.js`, what does hoisting mean?**
- A. Moving a variable declaration to the top of its scope before execution
- B. Deleting unused variables
- C. Converting a string into a number
- D. Running a loop in reverse order

**Answer: A**
Explanation: `day1/index.js`: `hoisting -> means moving the variable declaration to the top of the scope`.

**Q5. What is logged by `console.log(roll_no); var roll_no = 101;` in `day1/index.js`?**
- A. `101`
- B. `undefined`
- C. `ReferenceError`
- D. `null`

**Answer: B — `undefined`**
Explanation: The `var` declaration is hoisted and initialized to `undefined`; the assignment `101` only runs at the second line, which then logs `101`.

### Day 2 — Operators

**Q6. What does the statement `x += 20;` mean?**
- A. `x = 20`
- B. `x = x + 20`
- C. `x = x * 20`
- D. `x += 20` is invalid JavaScript

**Answer: B — `x = x + 20`**
Explanation: Compound assignment operators combine an operation with assignment (`+=`, `-=`, `*=`).

**Q7. Which arithmetic operator returns the remainder of a division?**
- A. `/`
- B. `*`
- C. `%`
- D. `--`

**Answer: C — `%`**
Explanation: The modulus operator (`a % b` in `day2/index.js`) returns the remainder.

**Q8. If `let a = 10;`, what does `console.log(a++);` print first?**
- A. `11`
- B. `10`
- C. `undefined`
- D. `9`

**Answer: B — `10`**
Explanation: Postfix `a++` returns the original value first, then increments `a` to `11`. In contrast, prefix `++a` increments first and then returns `11`.

**Q9. Given `let a = 10; let b = "10";`, what is the value of `a == b`?**
- A. `true`
- B. `false`
- C. `undefined`
- D. `TypeError`

**Answer: A — `true`**
Explanation: Loose equality (`==`) converts types before comparing, so `"10"` becomes `10`.

**Q10. Given `let a = 10; let b = "10";`, what is the value of `a === b`?**
- A. `true`
- B. `false`
- C. `10`
- D. `NaN`

**Answer: B — `false`**
Explanation: Strict equality (`===`) checks both value **and** data type (`day2/index.js`: "it checks both value and data type").

### Day 2 — Decision Making & Loops

**Q11. What does `if (10 > 15) { console.log("10 is greater than 15"); } else { console.log("10 is not greater than 15"); }` print?**
- A. `10 is greater than 15`
- B. `10 is not greater than 15`
- C. Nothing
- D. `SyntaxError`

**Answer: B**
Explanation: `10 > 15` is `false`, so the `else` branch runs (`day2/decision-making.js`).

**Q12. Which construct is best suited for checking `week = "Sunday"` against several fixed day values, as shown in `day2/decision-making.js`?**
- A. `while` loop
- B. `switch...case`
- C. `do...while` loop
- D. `const` declaration

**Answer: B — `switch...case`**
Explanation: A `switch` compares one value against multiple `case` labels with an optional `default`.

**Q13. What is the role of `break` inside a `switch` case?**
- A. Restart the switch from the first case
- B. Exit the switch and prevent execution from falling through to later cases
- C. Delete the matched variable
- D. Convert the case value to a string

**Answer: B**
Explanation: Without `break`, control falls through into subsequent `case` blocks until a `break` or the end of the `switch`.

**Q14. How many times does the body of `for (let a = 1; a <= 12; a++)` execute?**
- A. 10 times
- B. 11 times
- C. 12 times
- D. 13 times

**Answer: C — 12 times**
Explanation: `a` runs from `1` through `12` inclusive (`day2/decision-making.js`).

**Q15. Which loop guarantees its body executes at least once even if the condition is initially false?**
- A. `for`
- B. `while`
- C. `do...while`
- D. `switch`

**Answer: C — `do...while`**
Explanation: `do...while` checks the condition after the first execution of the body.

**Q16. In `let c = 0; while (c <= 20) { ... c++; }`, at which value of `c` does the loop condition become false?**
- A. `c = 19`
- B. `c = 20`
- C. `c = 21`
- D. `c = 0`

**Answer: C — `c = 21`**
Explanation: The loop body runs for `c = 0..20`; after incrementing to `21`, `21 <= 20` is `false`.

### Day 3 — DOM & Events

**Q17. What does `document.getElementById("pera")` return in `day3/script.js`?**
- A. All elements with class `pera`
- B. The single element whose `id` is `pera` (or `null` if none exists)
- C. The text inside the paragraph
- D. An array of all paragraphs

**Answer: B**
Explanation: `getElementById` returns one `Element` object or `null`.

**Q18. What does `document.getElementsByClassName("heading")[0]` select in `day3/index.html`?**
- A. The first element with class `heading`
- B. The element with `id="heading"`
- C. Every heading tag (`<h1>` to `<h6>`)
- D. The last element with class `heading`

**Answer: A**
Explanation: `getElementsByClassName` returns a collection of all matches; index `[0]` is the first one — `"this is a heading"`.

**Q19. Which method selects the first element matching any CSS selector such as `".heading"` or `"#pera"`?**
- A. `document.querySelector()`
- B. `document.getElementById()`
- C. `document.getElementByClass()`
- D. `document.findElement()`

**Answer: A — `document.querySelector()`**
Explanation: `day3/script.js` comments show `document.querySelector(".heading")` and `document.querySelector("#pera")`; `querySelectorAll()` returns all matches.

**Q20. What is the effect of `p.innerText = "this is a pera";` in `day3/script.js`?**
- A. It changes the visible text inside the paragraph element
- B. It changes the paragraph's `id`
- C. It deletes the paragraph from the DOM
- D. It adds a new paragraph after `p`

**Answer: A**
Explanation: `innerText` sets the visible text of an element (without interpreting HTML tags).

**Q21. What does `p.style.color = "red";` do?**
- A. Changes the paragraph's background to red
- B. Sets an inline CSS `color` style of red on the paragraph
- C. Adds a class named `red` to the paragraph
- D. Logs a red message to the console

**Answer: B**
Explanation: The `style` property sets inline CSS declarations on the element (`background-color` would change the background).

**Q22. Which event is registered in `btn.addEventListener("dblclick", ...)` in `day3/event.js`?**
- A. A single click
- B. A double click
- C. A keypress
- D. Page load

**Answer: B — a double click**
Explanation: On double click, the button's text changes to `"double clicked"`.

**Q23. In `day3/index.html`, `<button id="btn" onclick="changeText()">` is an example of:**
- A. An inline HTML event handler attribute
- B. A CSS selector
- C. A form validation rule
- D. A JavaScript hoisting technique

**Answer: A**
Explanation: The `onclick` attribute calls the global `changeText()` function directly when clicked; it changes the first `.heading` element's text.

### Day 4 — Form Validation

**Q24. According to `day4/script.js`, what are validations?**
- A. Rules to check the data entered by the user in form fields
- B. Styles applied to input fields
- C. Methods to sort form fields
- D. Animations played on form submit

**Answer: A**
Explanation: `day4/script.js`: `validations are rule to check the data entered by user in form fields.`

**Q25. In `day4/script.js`, what error message appears when the name field is left empty?**
- A. `Please enter your age`
- B. `Please enter your name`
- C. `You are not eligible to vote`
- D. `Name is too short`

**Answer: B — `Please enter your name`**
Explanation: When `usr_name.value === ""`, `name_error.textContent` is set to that message in red.

**Q26. For which age values does `day4/script.js` display `"You are not eligible to vote"`?**
- A. `age < 18` or `age > 140`
- B. `age <= 18` or `age >= 140`
- C. `age < 18` only
- D. `age > 100` only

**Answer: A**
Explanation: The code checks `age.value < 18 || age.value > 140`; ages 18 through 140 (inclusive) are accepted.

### Day 5 — Event Propagation

**Q27. What does the third argument `true` in `addEventListener("click", fn, true)` do in `day5/script.js`?**
- A. Runs the listener only once
- B. Registers the listener for the capture phase (top-down from ancestor to target)
- C. Prevents the default browser action
- D. Delays the event by one second

**Answer: B**
Explanation: The third parameter is `useCapture`; `true` (or `{ capture: true }`) listens during the capturing phase from the outermost ancestor down to the target.

**Q28. With all three listeners registered in capture mode (`container` > `main` > `btn`), what is logged FIRST when the button is clicked?**
- A. `btn clicked`
- B. `Main clicked`
- C. `Container clicked`
- D. Nothing is logged

**Answer: C — `Container clicked`**
Explanation: Capture phase goes top-down: `#container` → `#main` → `#btn`. In bubble phase (default) the order would be reversed: `btn clicked`, `Main clicked`, `Container clicked`.

### Assignment — HTML & CSS

**Q29. In the assignment's "responsive card layout using CSS Flexbox or Grid", which value enables a CSS Grid container?**
- A. `display: flex`
- B. `display: grid`
- C. `position: grid`
- D. `float: grid`

**Answer: B — `display: grid`**
Explanation: `display: grid` creates a grid container; `display: flex` creates a flex container.

**Q30. In the student registration form (name, email, password, gender, skills), which markup collects the password as masked input?**
- A. `<input type="text" name="password">`
- B. `<input type="password" name="password">`
- C. `<textarea name="password"></textarea>`
- D. `<label type="password">password</label>`

**Answer: B — `<input type="password" name="password">`**
Explanation: `type="password"` obscures the typed characters.

---

## 3. 20 JavaScript Interview Questions (with Answers)

These are based directly on the concepts practised in `day1`–`day5` and `assignments/first.txt`.

**1. What is the difference between `var`, `let`, and `const`?**
`var` is function-scoped, can be redeclared and reassigned, and is hoisted with an initial value of `undefined`. `let` is block-scoped, can be reassigned, cannot be redeclared in the same scope, and is hoisted but stays in the temporal dead zone until its declaration is reached. `const` is block-scoped and cannot be redeclared or reassigned (though properties of a const object can be mutated). Example from `day1/index.js`: `const pi = 3.14; pi = 123;` throws a `TypeError`.

**2. What is hoisting? How does it behave for `var` vs `let`/`const`?**
Hoisting means JavaScript processes variable/function declarations before executing code, effectively moving declarations to the top of their scope. `console.log(roll_no); var roll_no = 101;` logs `undefined` instead of throwing a `ReferenceError` because the `var` declaration is hoisted and initialized to `undefined`. `let` and `const` are also hoisted but are not initialized until the declaration line; accessing them earlier throws a `ReferenceError` (temporal dead zone).

**3. Explain the difference between `==` and `===` with an example.**
`==` (loose equality) performs type coercion before comparing; `===` (strict equality) requires both the same value and the same type. With `let a = 10; let b = "10";` from `day2/index.js`, `a == b` is `true` while `a === b` is `false`. Prefer `===` to avoid subtle bugs.

**4. What are assignment operators? Give examples used in `day2/index.js`.**
They assign a value to a variable, often combining another operation: `x = 10` (simple), `x += 20` (same as `x = x + 20`), `x -= 5` (`x = x - 5`), `x *= 2` (`x = x * 2`), and similarly `/=`, `%=`, `**=`.

**5. What is the difference between `a++` and `++a` (and `--a` vs `a--`)?**
Postfix `a++` returns the current value and then increments; prefix `++a` increments first and then returns the new value. So with `a = 10`, `console.log(a++)` prints `10` (then `a` is `11`). With `b = 3`, `console.log(--b)` prints `2` (decrement first, then print).

**6. When would you use `if...else if...else` vs `switch...case`?**
Use `if...else` for ranges, boolean conditions, or complex expressions (e.g., `age < 18 || age > 140` in `day4/script.js`). Use `switch` when comparing one expression against many discrete constant values, such as `week === "Monday"`, `"Tuesday"`, `"Wednesday"` in `day2/decision-making.js`. `switch` uses strict (`===`) comparison and supports a `default` fallback.

**7. Why is `break` important in a `switch` statement? What happens without it?**
`break` terminates the `switch` after a matching case. Without it, execution "falls through" into subsequent `case` blocks (intentional fall-through is possible but rarely desired). The `default` case handles values that match no `case`.

**8. Compare `for`, `while`, and `do...while` loops.**
`for (init; condition; update)` is best when the number of iterations is known, e.g. `for (let a = 1; a <= 12; a++)` prints the 12-times table. `while (condition)` repeats while a condition holds, e.g. `let c = 0; while (c <= 20) { ... c++; }`. `do...while` checks the condition after the body, so the body always runs at least once.

**9. How do you avoid an infinite loop in a `while` loop?**
Ensure the loop condition can eventually become `false` by updating the controlling variable inside the body. In `while (c <= 20) { console.log(c); c++; }`, omitting `c++` would keep `c <= 20` true forever and freeze the browser/tab.

**10. What is the DOM, and how do you select elements in it?**
The Document Object Model is the tree representation of an HTML page that JavaScript can read and modify. Common selectors (from `day3/script.js`):
`document.getElementById("pera")` → single element by `id`;
`document.getElementsByClassName("heading")[0]` → first element of a live `HTMLCollection` by class;
`document.querySelector(".heading")` / `document.querySelector("#pera")` → first element matching any CSS selector;
`document.querySelectorAll("p")` → static `NodeList` of all matches.

**11. What is the difference between `innerText`, `textContent`, and `innerHTML`?**
`innerText` gets/sets the visible rendered text (respects CSS visibility and layout); `textContent` gets/sets all text including hidden elements and is faster; `innerHTML` parses the string as HTML, which can introduce XSS risks if user input is inserted without escaping. `day3/script.js` uses `p.innerText = "this is a pera"` and `p.style.color = "red"`.

**12. What is the difference between `getElementsByClassName()` and `querySelectorAll()`?**
`getElementsByClassName()` returns a **live** `HTMLCollection` that updates as the DOM changes and accepts only a class name. `querySelectorAll()` returns a **static** `NodeList` snapshot and accepts any CSS selector. Both are zero-indexed; `getElementsByClassName("heading")[0]` picks the first match.

**13. `addEventListener()` vs inline `onclick`: which is better and why?**
`addEventListener(type, handler)` is preferred: it separates HTML from JavaScript (unobtrusive JS), allows multiple listeners on the same element/event without overwriting each other, supports capture/once/passive options, and works cleanly with `removeEventListener`. Inline `onclick="changeText()"` (as in `day3/index.html`) mixes markup with behaviour and permits only one handler per attribute. `day3/event.js` uses `btn.addEventListener("dblclick", ...)`, and `day4/script.js` uses `btn.addEventListener("click", function () { ... })`.

**14. What is the difference between `click` and `dblclick`, and how do you register both?**
`click` fires on a single press/release; `dblclick` fires on two rapid clicks on the same element. Register them via `btn.addEventListener("click", fn)` and `btn.addEventListener("dblclick", fn2)` (in `day3/event.js`, `dblclick` changes the button text to `"double clicked"`).

**15. What is form validation? How did `day4/script.js` validate the form?**
Validation checks user-entered data against rules before accepting it. `day4/script.js` listens for a click on `#btn`, checks `usr_name.value === ""` → shows `"Please enter your name"` in `#name-error`, checks `age.value === ""` → shows `"Please enter your age"`, else checks `age.value < 18 || age.value > 140` → shows `"You are not eligible to vote"`, and colours error text red. It also logs the entered values to the console.

**16. Why can `age.value < 18` be surprising, and how should you handle it?**
HTML input values are strings. Comparisons like `"25" < 18` rely on implicit type coercion to numbers (which works for valid numeric strings but can misbehave for empty strings or non-numeric input). Convert explicitly with `Number(age.value)` or `parseInt(age.value, 10)` and check `Number.isNaN(...)` before comparing. Also note that `&&`/`||` use short-circuit evaluation.

**17. Explain event bubbling and capturing using the `day5` nested `div` example.**
`day5/index.html` nests `#btn` inside `#main` inside `#container`. Event propagation has three phases: capture (outermost → target), target, and bubble (target → outermost). Passing `true` as the third argument to `addEventListener("click", fn, true)` registers the handler in the **capture** phase, so clicking the button logs `"Container clicked"` → `"Main clicked"` → `"btn clicked"`. Without `true` (bubble phase, default), the order is reversed: `"btn clicked"` → `"Main clicked"` → `"Container clicked"`.

**18. What is the difference between `event.target` and `event.currentTarget` in an event listener?**
`event.target` is the element that originally triggered the event (e.g. `#btn`), while `event.currentTarget` is the element whose listener is currently executing (e.g. `#container` during capturing/bubbling). This is useful for event delegation on a parent element.

**19. How would you build the To-Do List application from the assignment?**
Use an `<input>` for the task text, a `<button>` (or `submit` event on a `<form>`) to add items, and a `<ul>` container. On add, validate the input, create an `<li>` with the task text plus "Complete" and "Delete" buttons using `document.createElement`. Use a single delegated `click` listener on the `<ul>` with `event.target` to toggle a `completed` CSS class (line-through styling) or remove the `<li>` with `.remove()`. Keep state in an array and re-render, or manipulate the DOM directly.

**20. How would you create the responsive card layout from the assignment using Flexbox or Grid?**
Give the card container `display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px;` so cards automatically wrap to fit the viewport, or use `display: flex; flex-wrap: wrap; gap: 20px;` with `flex: 1 1 240px;` on each card. Add media queries for narrower screens and use semantic HTML (`<section>`, `<article>`) with CSS classes/hover effects for styling.
