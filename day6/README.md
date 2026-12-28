# JavaScript Questions

## Multiple Choice Questions (30)

### Day 1 - Variables & Hoisting

**Q1. Which keyword declares a variable that can be both redeclared and reassigned?**
- A. `let`
- B. `const`
- C. `var`
- D. `static`

**Q2. Which keyword allows a variable to be reassigned but NOT redeclared in the same scope?**
- A. `var`
- B. `let`
- C. `const`
- D. `function`

**Q3. After `const pi = 3.14;`, what happens when you run `pi = 123;`?**
- A. `pi` becomes `123`
- B. Nothing happens
- C. It throws a `TypeError` because `const` cannot be reassigned
- D. It prints `undefined`

**Q4. As demonstrated in `day1/index.js`, what does hoisting mean?**
- A. Moving a variable declaration to the top of its scope before execution
- B. Deleting unused variables
- C. Converting a string into a number
- D. Running a loop in reverse order

**Q5. What is logged by `console.log(roll_no); var roll_no = 101;` in `day1/index.js`?**
- A. `101`
- B. `undefined`
- C. `ReferenceError`
- D. `null`

### Day 2 - Operators

**Q6. What does the statement `x += 20;` mean?**
- A. `x = 20`
- B. `x = x + 20`
- C. `x = x * 20`
- D. `x += 20` is invalid JavaScript

**Q7. Which arithmetic operator returns the remainder of a division?**
- A. `/`
- B. `*`
- C. `%`
- D. `--`

**Q8. If `let a = 10;`, what does `console.log(a++);` print first?**
- A. `11`
- B. `10`
- C. `undefined`
- D. `9`

**Q9. Given `let a = 10; let b = "10";`, what is the value of `a == b`?**
- A. `true`
- B. `false`
- C. `undefined`
- D. `TypeError`

**Q10. Given `let a = 10; let b = "10";`, what is the value of `a === b`?**
- A. `true`
- B. `false`
- C. `10`
- D. `NaN`

### Day 2 - Decision Making & Loops

**Q11. What does `if (10 > 15) { console.log("10 is greater than 15"); } else { console.log("10 is not greater than 15"); }` print?**
- A. `10 is greater than 15`
- B. `10 is not greater than 15`
- C. Nothing
- D. `SyntaxError`

**Q12. Which construct is best suited for checking `week = "Sunday"` against several fixed day values, as shown in `day2/decision-making.js`?**
- A. `while` loop
- B. `switch...case`
- C. `do...while` loop
- D. `const` declaration

**Q13. What is the role of `break` inside a `switch` case?**
- A. Restart the switch from the first case
- B. Exit the switch and prevent execution from falling through to later cases
- C. Delete the matched variable
- D. Convert the case value to a string

**Q14. How many times does the body of `for (let a = 1; a <= 12; a++)` execute?**
- A. 10 times
- B. 11 times
- C. 12 times
- D. 13 times

**Q15. Which loop guarantees its body executes at least once even if the condition is initially false?**
- A. `for`
- B. `while`
- C. `do...while`
- D. `switch`

**Q16. In `let c = 0; while (c <= 20) { ... c++; }`, at which value of `c` does the loop condition become false?**
- A. `c = 19`
- B. `c = 20`
- C. `c = 21`
- D. `c = 0`

### Day 3 - DOM & Events

**Q17. What does `document.getElementById("pera")` return in `day3/script.js`?**
- A. All elements with class `pera`
- B. The single element whose `id` is `pera` (or `null` if none exists)
- C. The text inside the paragraph
- D. An array of all paragraphs

**Q18. What does `document.getElementsByClassName("heading")[0]` select in `day3/index.html`?**
- A. The first element with class `heading`
- B. The element with `id="heading"`
- C. Every heading tag (`<h1>` to `<h6>`)
- D. The last element with class `heading`

**Q19. Which method selects the first element matching any CSS selector such as `".heading"` or `"#pera"`?**
- A. `document.querySelector()`
- B. `document.getElementById()`
- C. `document.getElementByClass()`
- D. `document.findElement()`

**Q20. What is the effect of `p.innerText = "this is a pera";` in `day3/script.js`?**
- A. It changes the visible text inside the paragraph element
- B. It changes the paragraph's `id`
- C. It deletes the paragraph from the DOM
- D. It adds a new paragraph after `p`

**Q21. What does `p.style.color = "red";` do?**
- A. Changes the paragraph's background to red
- B. Sets an inline CSS `color` style of red on the paragraph
- C. Adds a class named `red` to the paragraph
- D. Logs a red message to the console

**Q22. Which event is registered in `btn.addEventListener("dblclick", ...)` in `day3/event.js`?**
- A. A single click
- B. A double click
- C. A keypress
- D. Page load

**Q23. In `day3/index.html`, `<button id="btn" onclick="changeText()">` is an example of:**
- A. An inline HTML event handler attribute
- B. A CSS selector
- C. A form validation rule
- D. A JavaScript hoisting technique

### Day 4 - Form Validation

**Q24. According to `day4/script.js`, what are validations?**
- A. Rules to check the data entered by the user in form fields
- B. Styles applied to input fields
- C. Methods to sort form fields
- D. Animations played on form submit

**Q25. In `day4/script.js`, what error message appears when the name field is left empty?**
- A. `Please enter your age`
- B. `Please enter your name`
- C. `You are not eligible to vote`
- D. `Name is too short`

**Q26. For which age values does `day4/script.js` display `"You are not eligible to vote"`?**
- A. `age < 18` or `age > 140`
- B. `age <= 18` or `age >= 140`
- C. `age < 18` only
- D. `age > 100` only

### Day 5 - Event Propagation

**Q27. What does the third argument `true` in `addEventListener("click", fn, true)` do in `day5/script.js`?**
- A. Runs the listener only once
- B. Registers the listener for the capture phase (top-down from ancestor to target)
- C. Prevents the default browser action
- D. Delays the event by one second

**Q28. With all three listeners registered in capture mode (`container` > `main` > `btn`), what is logged FIRST when the button is clicked?**
- A. `btn clicked`
- B. `Main clicked`
- C. `Container clicked`
- D. Nothing is logged

### Assignment - HTML & CSS

**Q29. In the assignment's "responsive card layout using CSS Flexbox or Grid", which value enables a CSS Grid container?**
- A. `display: flex`
- B. `display: grid`
- C. `position: grid`
- D. `float: grid`

**Q30. In the student registration form (name, email, password, gender, skills), which markup collects the password as masked input?**
- A. `<input type="text" name="password">`
- B. `<input type="password" name="password">`
- C. `<textarea name="password"></textarea>`
- D. `<label type="password">password</label>`

## Interview Questions (20)

**1. What is the difference between `var`, `let`, and `const`?**

**2. What is hoisting? How does it behave for `var` vs `let`/`const`?**

**3. Explain the difference between `==` and `===` with an example.**

**4. What are assignment operators? Give examples used in `day2/index.js`.**

**5. What is the difference between `a++` and `++a` (and `--a` vs `a--`)?**

**6. When would you use `if...else if...else` vs `switch...case`?**

**7. Why is `break` important in a `switch` statement? What happens without it?**

**8. Compare `for`, `while`, and `do...while` loops.**

**9. How do you avoid an infinite loop in a `while` loop?**

**10. What is the DOM, and how do you select elements in it?**

**11. What is the difference between `innerText`, `textContent`, and `innerHTML`?**

**12. What is the difference between `getElementsByClassName()` and `querySelectorAll()`?**

**13. `addEventListener()` vs inline `onclick`: which is better and why?**

**14. What is the difference between `click` and `dblclick`, and how do you register both?**

**15. What is form validation? How did `day4/script.js` validate the form?**

**16. Why can `age.value < 18` be surprising, and how should you handle it?**

**17. Explain event bubbling and capturing using the `day5` nested `div` example.**

**18. What is the difference between `event.target` and `event.currentTarget` in an event listener?**

**19. How would you build the To-Do List application from the assignment?**

**20. How would you create the responsive card layout from the assignment using Flexbox or Grid?**
