# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Using the code block below, explain what it means for a function call to be an "expression that resolves/evaluates to a value."

```js
const double = (num) => {
  return num * 2;
}

const result = double(5);
```

In your response, make sure to cover the following details:
1. Explain what an "expression" is.
2. Explain how it is determined what value a function call will resolve/evaluate to.
3. Explain why function calls sometimes resolve/evaluate to `undefined`.

### Response 1

Your response...

An expression is any piece of code that produces a value when JavaScript evaluates it. A function call resolves to whatever value is returned from inside that function, so double(5) evaluates to the result of return num * 2. If a function does not have a return statement (or the return does not provide a value), JavaScript automatically returns undefined, which is why some function calls evaluate to undefined.

## Prompt 2

Analyze the following code. Then, fill in the template below with the callstack and the values of all variables at the moment when the `getFirstLetter()` function has just been called *for the first time* but has NOT yet returned.

```js
const buildProfile = (firstName, lastName, age) => {
  const fullName = createFullName(firstName, lastName);
  const initials = extractInitials(firstName, lastName);
  const bio = `${fullName} (${initials}) - Age: ${age}`;
  return bio;
}

const createFullName = (first, last) => {
  const fullName = first + " " + last;
  return fullName;
}

const extractInitials = (first, last) => {
  const firstInitial = getFirstLetter(first); // <--- we're in this function call
  const lastInitial = getFirstLetter(last);
  return firstInitial + lastInitial;
}

const getFirstLetter = (name) => {
  // ***draw the callstack at this moment before the return***
  return name[0].toUpperCase();
}

const userProfile = buildProfile("reuben", "ogbonna", 24);
console.log(userProfile); // reuben ogbonna (RO) - Age: 24
```

**Your response should include:**

1. A diagram of the callstack showing all functions currently executing (most recent calls at the top)
2. All variables in each scope with their current values
   - Use `waiting` for variables waiting to receive a value from a function call
   - Use `undefined` for variables not yet assigned a value

### Response 2

```
Callstack: (recent calls at the top)
---------------------------
[           ]
[           ]
[           ]
[           ]


Variables by Scope:
---------------------------
Global Scope:
- buildProfile = ?
- createFullName = ?
- extractInitials = ?
- getFirstLetter = ?
- userProfile = ?

buildProfile() scope:
- firstName = ?
- lastName = ?
- age = ?
- fullName = ?
- initials = ?
- bio = ?

createFullName() scope:
- (list any parameters/variables)

extractInitials() scope:
- first = ?
- last = ?
- firstInitial = ?
- lastInitial = ?

getFirstLetter() scope:
- name = ?
```

Callstack: (recent calls at the top)
-----------------------------------
[getFirstLetter()]
[extractInitials()]
[buildProfile()]
[global]

Variables by Scope:
-----------------------------------
Global Scope:
- buildProfile = function
- createFullName = function
- extractInitials = function
- getFirstLetter = function
- userProfile = undefined (waiting for buildProfile to finish)

buildProfile() scope:
- firstName = "reuben"
- lastName = "ogbonna"
- age = 24
- fullName = "reuben ogbonna"
- initials = waiting
- bio = waiting

createFullName() scope:
- (no longer active — already returned)

extractInitials() scope:
- first = "reuben"
- last = "ogbonna"
- firstInitial = waiting (waiting for getFirstLetter(first))
- lastInitial = waiting

getFirstLetter() scope:
- name = "reuben"

## Prompt 3

These two code snippets look similar but behave differently. Explain what each one prints and WHY they produce different results. Use the proper scope terminology in your explanation. Feel free to run these code blocks.

Example A:

```js
let count = 0;

const incrementA = () => {
  count = count + 1;
}

incrementA();
console.log(count);
```

Example B

```js
let count = 0;

const incrementB = () => {
  let count = 0;
  count = count + 1;
}

incrementB();
console.log(count);
```

### Response 3

Your response...

In Example A, the function modifies the global count variable, so after calling incrementA(), the global count becomes 1 and console.log(count) prints 1.
In Example B, a new local variable named count is created inside the function, which shadows the global variable; the global count is never changed. Because of this local scope shadowing, the final console.log(count) prints 0.

## Prompt 4

You need to remove a student's name from an array of enrolled students. Your coworker suggests two approaches:

```js
// Approach A:
const index = students.indexOf(nameToRemove);
students.splice(index, 1);

// Approach B:
const newStudents = [];
for (let i = 0; i < students.length; i++) {
  if (students[i] !== nameToRemove) {
    newStudents.push(students[i]);
  }
}
```

Which approach would you choose and why? In your answer, identify at least one potential bug and explain the tradeoff between these approaches.

### Response 4

Your response...

I would choose Approach B because it avoids mutating the original array and doesn’t risk removing the wrong element if .indexOf() returns -1. A potential bug in Approach A is that calling students.splice(-1, 1) would accidentally remove the last student if the name isn’t found. The tradeoff is that Approach A is shorter and more direct, while Approach B is safer and more predictable but requires creating a new array.

## Prompt 5

Label the basic array methods below with a 1-sentence description of what they do. Indicate with `(mutating)` or `(non-mutating)` whether or not the method directly mutates the array

### Response 5

- `push(value)` - Adds a value to the end of the array (mutating).
- `pop()` - Removes and returns the last element of the array (mutating).
- `shift()` - Removes and returns the first element of the array (mutating).
- `unshift(value)` - Adds a value to the beginning of the array (mutating).
- `splice(index, deleteCount)` - Removes or replaces elements at a specific position (mutating).
- `slice(start, end)` - Returns a shallow copy of a section of the array without changing the original (non-mutating).
