# React Quick Start Notes

These notes cover the React concepts I have learned so far from the React Quick Start documentation.

---

# 1. React Components

## What is a Component?

A **component** is a reusable piece of UI in React.

In simple words:

> A component is a JavaScript function that returns JSX and describes what should appear on the screen.

### Basic Component

```jsx
function MyHeading() {
  return <h1>Hello React</h1>;
}
```

Here:

- `MyHeading` is the component name.
- It is a JavaScript function.
- The function returns JSX.
- The `<h1>` is displayed on the screen when the component is rendered.

---

## Rendering a Component

A React component is used with JSX syntax:

```jsx
<MyHeading />
```

For example:

```jsx
function App() {
  return (
    <>
      <MyHeading />
    </>
  );
}
```

### Important Rule

React component names should start with an **uppercase letter**.

Correct:

```jsx
<MyHeading />
<UserCard />
<LoginStatus />
```

Incorrect:

```jsx
<myHeading />
<userCard />
<loginStatus />
```

Why?

React uses capitalization to distinguish between:

- HTML elements → lowercase
- React components → uppercase

For example:

```jsx
<h1>Hello</h1>
```

`h1` is an HTML element.

```jsx
<MyHeading />
```

`MyHeading` is a React component.

---

# 2. Creating Multiple Components

React applications are usually divided into multiple small components.

Example:

```jsx
function MyHeading() {
  return <h1>Hello React</h1>;
}

function MyParagraph() {
  return <p>Learn React</p>;
}

function MyButton() {
  return <button>Click Me</button>;
}
```

Each component has its own responsibility.

```text
MyHeading
    ↓
Heading UI

MyParagraph
    ↓
Paragraph UI

MyButton
    ↓
Button UI
```

This makes the application easier to understand, maintain, and reuse.

---

# 3. Nesting Components

Components can be placed inside other components.

This is called **nesting components**.

Example:

```jsx
function MyHeading() {
  return <h1>Hello React</h1>;
}

function MyParagraph() {
  return <p>Learn React</p>;
}

function MyButton() {
  return <button>Click Me</button>;
}

function App() {
  return (
    <>
      <MyHeading />
      <MyParagraph />
      <MyButton />
    </>
  );
}
```

Here:

```text
App
 ├── MyHeading
 ├── MyParagraph
 └── MyButton
```

`App` is the parent component.

`MyHeading`, `MyParagraph`, and `MyButton` are child components.

---

# 4. JSX

## What is JSX?

**JSX** is a syntax that allows us to write HTML-like markup inside JavaScript.

Example:

```jsx
function MyHeading() {
  return <h1>Hello React</h1>;
}
```

The `<h1>Hello React</h1>` part looks like HTML, but it is written inside a JavaScript function.

### Simple Definition

> JSX is a syntax extension for JavaScript that allows us to describe the UI using HTML-like syntax.

---

# 5. JSX Must Be Properly Closed

In JSX, elements must be properly closed.

For example:

```jsx
<p>Hello</p>
```

For elements without a closing tag, use `/`:

```jsx
<img src="image.jpg" />
```

```jsx
<br />
```

```jsx
<input />
```

Incorrect:

```jsx
<img src="image.jpg">
```

Correct:

```jsx
<img src="image.jpg" />
```

---

# 6. Returning Multiple JSX Elements

A component cannot directly return multiple JSX elements without a parent.

This is not valid:

```jsx
function UserCard() {
  return (
    <h2>User Profile</h2>
    <p>Sabeer Alam</p>
  );
}
```

The elements need a common parent.

One option is a `<div>`:

```jsx
function UserCard() {
  return (
    <div>
      <h2>User Profile</h2>
      <p>Sabeer Alam</p>
    </div>
  );
}
```

---

# 7. React Fragment

Instead of adding an unnecessary `<div>`, we can use a **Fragment**.

Syntax:

```jsx
<>
  ...
</>
```

Example:

```jsx
function UserCard() {
  return (
    <>
      <h2>User Profile</h2>
      <p>Sabeer Alam</p>
      <p>Full Stack Development</p>
    </>
  );
}
```

The Fragment allows multiple JSX elements to be returned without adding an extra HTML element to the DOM.

### Simple Definition

> A Fragment is used to group multiple JSX elements without creating an extra HTML element.

---

# 8. Styling JSX with `className`

In normal HTML, we use:

```html
<div class="user-card">
```

In JSX, we use:

```jsx
<div className="user-card">
```

React uses `className` instead of `class`.

Example:

```jsx
<h2 className="user-title">User Profile</h2>
```

```jsx
<p className="user-name">Sabeer Alam</p>
```

---

# 9. External CSS in React

We can import a CSS file into our React component.

Example:

```jsx
import "./App.css";
```

Then we can create CSS classes:

```css
.user-title {
  color: red;
  font-size: 30px;
}

.user-name {
  font-size: 20px;
  font-weight: bold;
}

.my-btn {
  background-color: blue;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
```

And use them in JSX:

```jsx
<h2 className="user-title">User Profile</h2>

<p className="user-name">Sabeer Alam</p>

<button className="my-btn">Click Me</button>
```

---

# 10. Displaying JavaScript Data in JSX

One of the most important things in React is displaying JavaScript data inside JSX.

We use curly braces:

```jsx
{}
```

### Example

```jsx
const name = "Sabeer Alam";

return <p>{name}</p>;
```

The curly braces tell React:

> "I want to use JavaScript here."

---

## JSX and JavaScript

Without `{}`:

```jsx
<p>name</p>
```

React displays:

```text
name
```

With `{}`:

```jsx
<p>{name}</p>
```

React evaluates the JavaScript variable:

```text
Sabeer Alam
```

---

# 11. JavaScript Expressions Inside JSX

We can use JavaScript expressions inside `{}`.

Example:

```jsx
const age = 24;

return <p>{age + 1}</p>;
```

Output:

```text
25
```

Another example:

```jsx
const name = "Sabeer Alam";

return <p>{name.toUpperCase()}</p>;
```

Output:

```text
SABEER ALAM
```

We can also use a ternary expression:

```jsx
const age = 24;

return <p>{age >= 18 ? "Adult" : "Minor"}</p>;
```

Output:

```text
Adult
```

### Important

Curly braces allow us to use **JavaScript expressions** inside JSX.

---

# 12. Objects and JSX

We can store related data inside a JavaScript object.

Instead of:

```jsx
const name = "Sabeer Alam";
const role = "Full Stack Development";
const age = 24;
```

We can create one object:

```jsx
const user = {
  name: "Sabeer Alam",
  role: "Full Stack Development",
  age: 24,
};
```

Now we can access the properties:

```jsx
{user.name}
```

```jsx
{user.role}
```

```jsx
{user.age}
```

Example:

```jsx
function UserCard() {
  const user = {
    name: "Sabeer Alam",
    role: "Full Stack Development",
    age: 24,
  };

  return (
    <>
      <p>{user.name}</p>
      <p>{user.role}</p>
      <p>Age: {user.age}</p>
    </>
  );
}
```

---

# 13. Accessing Object Properties

JavaScript objects contain properties.

Example:

```jsx
const user = {
  name: "Sabeer Alam",
  age: 24,
};
```

We can access properties using dot notation:

```jsx
user.name
```

```jsx
user.age
```

Inside JSX:

```jsx
<p>{user.name}</p>
<p>{user.age}</p>
```

So:

```text
user
 ↓
object

user.name
 ↓
"Sabeer Alam"

user.age
 ↓
24
```

---

# 14. Dynamic JSX Attributes

JSX attributes can also receive JavaScript values.

Example:

```jsx
const imageUrl = "https://example.com/photo.jpg";

<img src={imageUrl} />
```

The `{}` tells JSX that `imageUrl` is a JavaScript variable.

---

## Static Attribute vs Dynamic Attribute

Static value:

```jsx
<img src="image.jpg" />
```

Here the value is directly written as a string.

Dynamic value:

```jsx
<img src={user.imageUrl} />
```

Here React gets the value from the JavaScript object.

---

# 15. User Profile Example with an Image

We created a `UserCard` component:

```jsx
function UserCard() {
  const user = {
    name: "Sabeer Alam",
    imageUrl:
      "https://example.com/profile.jpg",
    role: "Full Stack Development",
    imageSize: 150,
    age: 24,
  };

  return (
    <>
      <h2 className="user-title">User Profile</h2>

      <p className="user-name">
        {user.name}
      </p>

      <img
        className="avatar"
        src={user.imageUrl}
        alt={"Photo of " + user.name}
      />

      <p className="user-role">
        {user.role}
      </p>

      <p className="user-age">
        Age: {user.age}
      </p>
    </>
  );
}
```

This example combines several concepts:

- Component
- Object
- JSX
- JavaScript expressions
- Dynamic attributes
- `className`
- String concatenation

---

# 16. Dynamic `alt` Attribute

We can also use JavaScript expressions inside attributes.

Example:

```jsx
alt={"Photo of " + user.name}
```

If:

```jsx
user.name = "Sabeer Alam"
```

then JavaScript evaluates:

```js
"Photo of " + user.name
```

as:

```text
Photo of Sabeer Alam
```

So React receives:

```jsx
alt="Photo of Sabeer Alam"
```

---

# 17. Inline Dynamic Styles

React allows us to apply styles using the `style` attribute.

Example:

```jsx
<img
  style={{
    width: user.imageSize,
    height: user.imageSize,
  }}
/>
```

Here we have **two sets of curly braces**.

```jsx
style={{
  width: user.imageSize,
  height: user.imageSize,
}}
```

The first `{}` means:

> Enter JavaScript from JSX.

The second `{}` is the JavaScript object containing CSS properties.

Conceptually:

```jsx
style={
  {
    width: user.imageSize,
    height: user.imageSize,
  }
}
```

---

# 18. Why Are There Two `{}` in `style`?

This can look confusing at first.

```jsx
style={{
  width: 150,
  height: 150,
}}
```

Think of it like this:

```text
style={        → JSX enters JavaScript

  {            → JavaScript object starts

    width: 150,
    height: 150

  }            → JavaScript object ends

}              → JSX expression ends
```

So the outer `{}` belongs to JSX.

The inner `{}` is a JavaScript object.

---

# 19. Dynamic Image Size Example

Our object contains:

```jsx
const user = {
  name: "Sabeer Alam",
  imageSize: 150,
};
```

We can use this value for the image size:

```jsx
<img
  style={{
    width: user.imageSize,
    height: user.imageSize,
  }}
/>
```

If we change:

```jsx
imageSize: 200,
```

the image becomes:

```text
200px × 200px
```

This is an example of **dynamic styling**.

---

# 20. Conditional Rendering

## What is Conditional Rendering?

**Conditional rendering** means showing different UI based on a condition.

Simple definition:

> Conditional rendering means rendering different JSX depending on whether a condition is true or false.

For example:

```text
User logged in
      ↓
Show Welcome message

User not logged in
      ↓
Show Login message
```

React supports several ways to perform conditional rendering.

We learned:

1. `if...else`
2. Ternary operator `? :`
3. Logical AND `&&`

---

# 21. Conditional Rendering with `if...else`

Example:

```jsx
function LoginStatus() {
  const isLoggedIn = true;
  let content;

  if (isLoggedIn) {
    content = <h2>Welcome, Sabeer!</h2>;
  } else {
    content = <h2>Please login to continue</h2>;
  }

  return (
    <>
      {content}
    </>
  );
}
```

---

## How Does This Work?

First:

```jsx
const isLoggedIn = true;
```

We create a Boolean variable.

Its value can be:

```jsx
true
```

or:

```jsx
false
```

---

Then:

```jsx
let content;
```

We create a variable that will later store JSX.

---

Then:

```jsx
if (isLoggedIn) {
```

JavaScript checks whether `isLoggedIn` is true.

If it is true:

```jsx
content = <h2>Welcome, Sabeer!</h2>;
```

If it is false:

```jsx
content = <h2>Please login to continue</h2>;
```

---

Finally:

```jsx
{content}
```

renders the JSX stored inside the `content` variable.

---

# 22. Testing `if...else`

If:

```jsx
const isLoggedIn = true;
```

Output:

```text
Welcome, Sabeer!
```

If:

```jsx
const isLoggedIn = false;
```

Output:

```text
Please login to continue
```

The condition controls which JSX is displayed.

---

# 23. Conditional Rendering with Ternary Operator

A ternary operator is another way to write a simple `if...else`.

Basic JavaScript syntax:

```js
condition ? valueIfTrue : valueIfFalse
```

Example:

```jsx
function LoginStatus() {
  const isLoggedIn = true;

  return (
    <>
      {isLoggedIn ? (
        <h2>Welcome, Sabeer!</h2>
      ) : (
        <h2>Please login to continue</h2>
      )}
    </>
  );
}
```

---

# 24. Understanding the Ternary Operator

This:

```jsx
{isLoggedIn ? (
  <h2>Welcome, Sabeer!</h2>
) : (
  <h2>Please login to continue</h2>
)}
```

can be read as:

> If `isLoggedIn` is true, show "Welcome, Sabeer!", otherwise show "Please login to continue".

The symbols mean:

```text
? → if true

: → otherwise / if false
```

So:

```jsx
isLoggedIn ? Welcome : Login
```

means:

```text
isLoggedIn is true
    ↓
Welcome

isLoggedIn is false
    ↓
Login
```

---

# 25. `if...else` vs Ternary

Both methods can produce the same result.

### `if...else`

```jsx
let content;

if (isLoggedIn) {
  content = <h2>Welcome, Sabeer!</h2>;
} else {
  content = <h2>Please login to continue</h2>;
}

return <>{content}</>;
```

### Ternary

```jsx
return (
  <>
    {isLoggedIn ? (
      <h2>Welcome, Sabeer!</h2>
    ) : (
      <h2>Please login to continue</h2>
    )}
  </>
);
```

The ternary version is shorter.

### When to use it?

Use a ternary when you have a simple condition with **two possible outputs**.

```jsx
condition ? trueResult : falseResult
```

---

# 26. Conditional Rendering with `&&`

Sometimes we only want to render something when a condition is true.

We don't need an `else` part.

In this situation, we can use the logical AND operator:

```jsx
&&
```

Example:

```jsx
function LoginStatus() {
  const isLoggedIn = true;

  return (
    <>
      {isLoggedIn && <h2>Welcome, Sabeer!</h2>}
    </>
  );
}
```

---

# 27. How `&&` Works

The basic structure is:

```jsx
{condition && <JSX />}
```

It means:

> If the condition is true, render the JSX.

Example:

```jsx
const isLoggedIn = true;
```

Then:

```jsx
{isLoggedIn && <h2>Welcome, Sabeer!</h2>}
```

renders:

```text
Welcome, Sabeer!
```

---

If:

```jsx
const isLoggedIn = false;
```

then:

```jsx
{isLoggedIn && <h2>Welcome, Sabeer!</h2>}
```

does not render the `<h2>`.

So:

```text
true
 ↓
Show JSX

false
 ↓
Show nothing
```

---

# 28. Real-World Example of `&&`

Imagine an application where we want to show an admin panel only when the user is an admin.

```jsx
const isAdmin = true;

return (
  <>
    {isAdmin && <h2>Admin Panel</h2>}
  </>
);
```

If:

```jsx
isAdmin = true;
```

the Admin Panel is shown.

If:

```jsx
isAdmin = false;
```

nothing is shown.

This is useful when there is **no alternative UI needed**.

---

# 29. `if...else` vs Ternary vs `&&`

We can remember the three approaches like this:

## `if...else`

Use when the logic is more complex.

```jsx
if (condition) {
  // multiple statements
} else {
  // multiple statements
}
```

---

## Ternary `? :`

Use when there are two possible UI outputs.

```jsx
{condition ? <A /> : <B />}
```

Meaning:

```text
If true → A
If false → B
```

---

## Logical AND `&&`

Use when we only want something to appear when the condition is true.

```jsx
{condition && <A />}
```

Meaning:

```text
If true → A
If false → nothing
```

---

# 30. Quick Comparison

| Method | Use Case | False Result |
|---|---|---|
| `if...else` | More complex logic | Alternative code/UI |
| Ternary `? :` | Two possible UI results | Second UI |
| `&&` | Show something only when true | Nothing |

Example:

```jsx
// if...else
if (isLoggedIn) {
  content = <Welcome />;
} else {
  content = <Login />;
}
```

```jsx
// Ternary
{isLoggedIn ? <Welcome /> : <Login />}
```

```jsx
// &&
{isLoggedIn && <Welcome />}
```

---

# 31. Complete Practice Example

The following example combines the concepts learned so far:

```jsx
import "./App.css";

function MyHeading() {
  return <h1>Hello React</h1>;
}

function MyParagraph() {
  return <p>Learn React</p>;
}

function MyButton() {
  return <button className="my-btn">Click Me</button>;
}

function UserCard() {
  const user = {
    name: "Sabeer Alam",
    imageUrl:
      "https://example.com/profile.jpg",
    role: "Full Stack Development",
    imageSize: 150,
    age: 24,
  };

  return (
    <>
      <h2 className="user-title">User Profile</h2>

      <p className="user-name">
        {user.name}
      </p>

      <img
        className="avatar"
        src={user.imageUrl}
        alt={"Photo of " + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize,
        }}
      />

      <p className="user-role">
        {user.role}
      </p>

      <p className="user-age">
        Age: {user.age}
      </p>
    </>
  );
}

function LoginStatus() {
  const isLoggedIn = true;

  return (
    <>
      {isLoggedIn && <h2>Welcome, Sabeer!</h2>}
    </>
  );
}

function App() {
  return (
    <>
      <MyHeading />
      <MyParagraph />
      <UserCard />
      <MyButton />
      <LoginStatus />
    </>
  );
}

export default App;
```

---

# 32. Important Concepts Learned

So far, I have learned:

### Components

```jsx
function MyComponent() {
  return <h1>Hello</h1>;
}
```

Components are reusable UI building blocks.

### Nesting Components

```jsx
function App() {
  return (
    <>
      <MyHeading />
      <UserCard />
      <MyButton />
    </>
  );
}
```

Components can be placed inside other components.

### JSX

```jsx
return <h1>Hello React</h1>;
```

JSX allows HTML-like syntax inside JavaScript.

### Fragment

```jsx
<>
  <h1>Hello</h1>
  <p>Learn React</p>
</>
```

Fragments group multiple JSX elements without adding an extra DOM element.

### `className`

```jsx
<h1 className="title">Hello</h1>
```

React uses `className` instead of HTML's `class`.

### JavaScript in JSX

```jsx
<p>{name}</p>
```

Curly braces allow JavaScript expressions inside JSX.

### Objects

```jsx
const user = {
  name: "Sabeer Alam",
  age: 24,
};
```

Object properties can be displayed using:

```jsx
{user.name}
{user.age}
```

### Dynamic Attributes

```jsx
<img src={user.imageUrl} />
```

JavaScript values can be used inside JSX attributes.

### Dynamic Styles

```jsx
style={{
  width: user.imageSize,
  height: user.imageSize,
}}
```

Styles can also use dynamic JavaScript values.

### Conditional Rendering

React can conditionally render UI using:

```jsx
if...else
```

```jsx
condition ? <A /> : <B />
```

```jsx
condition && <A />
```

---

# 33. Key Things to Remember

### Rule 1

React component names should start with an uppercase letter.

```jsx
function UserCard() {}
```

---

### Rule 2

JSX elements must be properly closed.

```jsx
<img />
```

---

### Rule 3

Use `className` instead of `class`.

```jsx
<div className="card"></div>
```

---

### Rule 4

Use `{}` when you want to use JavaScript inside JSX.

```jsx
<p>{user.name}</p>
```

---

### Rule 5

JSX attributes can use JavaScript expressions.

```jsx
src={user.imageUrl}
```

---

### Rule 6

Inline React styles use a JavaScript object.

```jsx
style={{
  width: 150,
  height: 150,
}}
```

---

### Rule 7

Use ternary when you have two possible results.

```jsx
{condition ? <A /> : <B />}
```

---

### Rule 8

Use `&&` when you only want to render something when a condition is true.

```jsx
{condition && <A />}
```

---

# 34. Mental Model

A useful way to understand what we have learned is:

```text
React Application
       ↓
    Components
       ↓
       JSX
       ↓
 JavaScript Data
       ↓
   Dynamic UI
       ↓
Conditional Rendering
```

For example:

```text
User Object
    ↓
user.name
    ↓
JSX
    ↓
<p>{user.name}</p>
    ↓
Screen
    ↓
Sabeer Alam
```

And for conditional rendering:

```text
isLoggedIn
    ↓
   true
    ↓
Welcome message

isLoggedIn
    ↓
   false
    ↓
Login message / Nothing
```

---

# 35. Short Revision

```jsx
// Component
function MyComponent() {
  return <h1>Hello</h1>;
}

// Use component
<MyComponent />

// JavaScript in JSX
<p>{name}</p>

// Object data
<p>{user.name}</p>

// Dynamic attribute
<img src={user.imageUrl} />

// Dynamic style
<div style={{ width: user.imageSize }} />

// if...else
if (condition) {
  // true
} else {
  // false
}

// Ternary
{condition ? <A /> : <B />}

// Logical AND
{condition && <A />}
```

These are the main React fundamentals covered so far.

---

# 36. Rendering Lists

## What is Rendering Lists?

Rendering lists means using JavaScript arrays to create multiple JSX elements in React.

Instead of manually writing multiple elements, we can store data in an array and use `.map()` to render them.

### Simple Definition

> Rendering lists means displaying multiple UI elements from an array of data.

---

# 37. Rendering a List with `.map()`

Example:

```jsx
function CourseList() {
  const courses = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <>
      <h1>Course List</h1>

      {courses.map((course) => {
        return <h3 key={course}>{course}</h3>;
      })}
    </>
  );
}
```

### How Does It Work?

- `courses` is an array containing course names.
- `.map()` loops through the array and processes each item.
- `course` represents the current item.
- Each item is returned as a JSX element.

### Simple Flow

```text
courses Array
      ↓
    .map()
      ↓
Current Course
      ↓
   JSX Element
      ↓
     Screen
```

### Important JavaScript Concept

The `.map()` method returns a new array. It does not modify the original array.

---

# 38. Understanding the `key` Prop

When rendering lists in React, every list item needs a unique `key`.

### Simple Definition

> A key is a unique identifier that helps React identify each item in a list.

Example:

```jsx
{courses.map((course) => {
  return <h3 key={course}>{course}</h3>;
})}
```

Here:

```jsx
key={course}
```

gives each course a unique identity.

The `key` is used internally by React. It is not displayed to the user.

---

# 39. Why Do We Need `key`?

Imagine a student list:

```text
Student ID 101 → Sabeer
Student ID 102 → Ahmed
Student ID 103 → Bazil
Student ID 104 → Omer
```

Each student has a unique ID.

Similarly, React uses keys to identify list items when items are added, removed, or changed.

### Best Practice

If your data contains a unique ID, use that ID as the key.

```jsx
key={student.id}
```

Example:

```jsx
const students = [
  { id: 101, name: "Sabeer" },
  { id: 102, name: "Ahmed" },
];
```

```jsx
{students.map((student) => {
  return <h3 key={student.id}>{student.name}</h3>;
})}
```

**Remember:** Avoid using array indexes as keys when list items can be reordered, inserted, or deleted. Prefer stable unique IDs.

---

# 40. Rendering an Array of Objects

In real-world applications, data is usually stored as an array of objects instead of a simple array of strings.

Example:

```jsx
const students = [
  { id: 101, name: "Sabeer", course: "HTML" },
  { id: 102, name: "Ahmed", course: "CSS" },
  { id: 103, name: "Bazil", course: "JavaScript" },
  { id: 104, name: "Omer", course: "React" },
];
```

We can use `.map()` to render these objects:

```jsx
function StudentList() {
  const students = [
    { id: 101, name: "Sabeer", course: "HTML" },
    { id: 102, name: "Ahmed", course: "CSS" },
    { id: 103, name: "Bazil", course: "JavaScript" },
    { id: 104, name: "Omer", course: "React" },
  ];

  return (
    <div className="student-container">
      <h1 className="student-heading">Student List</h1>

      <div className="student-list">
        {students.map((student) => {
          return (
            <div className="student-card" key={student.id}>
              <h3 className="student-name">{student.name}</h3>
              <p className="student-course">{student.course}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

### Understanding Dot Notation

Inside `.map()`:

```jsx
student
```

represents the current object.

We can access its properties using dot notation:

```jsx
student.id
student.name
student.course
```

---

# 41. Student List CSS Practice

We practiced styling the rendered student list using CSS Grid and individual cards.

Example:

```css
.student-container {
  max-width: 700px;
  margin: 40px auto;
  padding: 20px;
  font-family: Arial, Helvetica, sans-serif;
}

.student-heading {
  text-align: center;
  font-size: 30px;
  margin-bottom: 25px;
}

.student-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.student-card {
  background-color: aliceblue;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #b2b2b3;
}

.student-name {
  font-size: 20px;
}

.student-course {
  color: #666;
  font-size: 14px;
}
```

### Important CSS Concept

The parent controls the layout:

```css
.student-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
```

The child controls the appearance of each card:

```css
.student-card {
  padding: 20px;
  border-radius: 10px;
}
```

---

# 42. Rendering a Product List

We practiced the same list-rendering concept with products.

Each product was stored as an object:

```jsx
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 85000,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Keyboard",
    price: 3500,
    category: "Accessories",
  },
  {
    id: 3,
    name: "Mouse",
    price: 1500,
    category: "Accessories",
  },
  {
    id: 4,
    name: "Monitor",
    price: 25000,
    category: "Electronics",
  },
];
```

Then `.map()` was used to render each product:

```jsx
{products.map((product) => {
  return (
    <div className="product-card" key={product.id}>
      <h2 className="product-name">{product.name}</h2>

      <p className="product-category">{product.category}</p>

      <p className="product-price">
        Rs. {product.price.toLocaleString()}
      </p>
    </div>
  );
})}
```

---

# 43. Understanding `toLocaleString()`

JavaScript provides the `toLocaleString()` method to format numbers according to a locale.

Example:

```jsx
const price = 85000;

console.log(price.toLocaleString());
```

Output:

```text
85,000
```

In our product card:

```jsx
Rs. {product.price.toLocaleString()}
```

The price appears as:

```text
Rs. 85,000
```

This makes large numbers easier to read.

---

# 44. Dynamic Product Images

We added an `image` property to each product object.

Example:

```jsx
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 85000,
    category: "Electronics",
    image: "product-image-url",
  },
];
```

Then we displayed the image dynamically:

```jsx
<img
  className="product-image"
  src={product.image}
  alt={product.name}
/>
```

### Important

- `src={product.image}` gets the image URL from the current product object.
- `alt={product.name}` provides alternative text describing the image.
- Every product can have its own image.

---

# 45. Product Card UI

We upgraded the Product List into a more realistic e-commerce card design.

Each product card included:

- Product image
- Product category
- Product name
- Product price
- Add to Cart button
- Shopping cart icon

Example JSX structure:

```jsx
<div className="product-card" key={product.id}>
  <img
    className="product-image"
    src={product.image}
    alt={product.name}
  />

  <div className="product-info">
    <p className="product-category">{product.category}</p>

    <h2 className="product-name">{product.name}</h2>

    <p className="product-price">
      Rs. {product.price.toLocaleString()}
    </p>

    <button className="cart-button">
      <FaShoppingCart />
      Add to Cart
    </button>
  </div>
</div>
```

This combines array data, `.map()`, dynamic JSX, and CSS styling.

---

# 46. Using React Icons

We used the `react-icons` package to add a shopping cart icon.

### Installation

```bash
npm install react-icons
```

### Importing the Icon

```jsx
import { FaShoppingCart } from "react-icons/fa";
```

### Using the Icon

```jsx
<button className="cart-button">
  <FaShoppingCart />
  Add to Cart
</button>
```

The `FaShoppingCart` component displays a Font Awesome shopping cart icon.

---

# 47. Add to Cart Button UI

We created an Add to Cart button and styled it using Flexbox.

Example:

```css
.cart-button {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #111827;
  border-radius: 8px;
  background-color: #111827;
  color: #ffffff;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
```

### Important

At this stage, the Add to Cart button is only UI.

It does not actually add products to a cart yet.

Actual cart functionality requires React state and event handling, which we will study in later concepts.

---

# 48. Product Card Hover Effect

We added a hover effect to make the product cards feel interactive.

Example:

```css
.product-card {
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}
```

### How Does It Work?

When the mouse moves over a product card:

1. The card moves slightly upward.
2. A subtle shadow appears.
3. The transition makes the change smooth.

We also used:

```css
.cart-button:active {
  transform: scale(0.98);
}
```

This slightly reduces the button size while it is being pressed.

---

# 49. Responsive Product Grid

We made the Product List responsive using CSS Grid and a media query.

### Desktop Layout

```css
.product-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
```

This displays two product cards in each row.

### Mobile Layout

```css
@media (max-width: 650px) {
  .product-list {
    grid-template-columns: 1fr;
  }
}
```

This changes the layout to one column on smaller screens.

### Layout Concept

```text
Desktop:

┌──────────┐  ┌──────────┐
│ Product  │  │ Product  │
└──────────┘  └──────────┘


Mobile:

┌──────────┐
│ Product  │
└──────────┘

┌──────────┐
│ Product  │
└──────────┘
```

---

# 50. Main Concepts Practiced in Rendering Lists

### Simple Array

```jsx
const courses = ["HTML", "CSS", "JavaScript", "React"];
```

### `.map()`

```jsx
courses.map((course) => {
  return <h3 key={course}>{course}</h3>;
});
```

### `key` Prop

```jsx
key={course}
```

Or, when an ID exists:

```jsx
key={student.id}
```

### Array of Objects

```jsx
const students = [
  { id: 101, name: "Sabeer", course: "HTML" },
  { id: 102, name: "Ahmed", course: "CSS" },
];
```

### Dot Notation

```jsx
student.name
student.course
student.id
```

### Dynamic Image

```jsx
<img src={product.image} alt={product.name} />
```

### Dynamic Price

```jsx
Rs. {product.price.toLocaleString()}
```

### Product Card

```jsx
<div className="product-card">
  <img src={product.image} alt={product.name} />

  <div className="product-info">
    <p>{product.category}</p>
    <h2>{product.name}</h2>
    <p>Rs. {product.price.toLocaleString()}</p>
    <button>Add to Cart</button>
  </div>
</div>
```

---

# 51. Mental Model — Rendering Lists

```text
Array
  ↓
.map()
  ↓
Current Item
  ↓
Object Properties
  ↓
JSX Elements
  ↓
Unique key
  ↓
Rendered List
  ↓
CSS Styling
  ↓
User Interface
```

For example:

```text
products
    ↓
products.map()
    ↓
product
    ↓
product.name
product.price
product.category
product.image
    ↓
Product Card
    ↓
Screen
```

---

# 52. Quick Revision

```jsx
// Simple array
const courses = ["HTML", "CSS", "JavaScript", "React"];

// Render a list
{courses.map((course) => {
  return <h3 key={course}>{course}</h3>;
})}

// Array of objects
const students = [
  { id: 101, name: "Sabeer", course: "HTML" },
  { id: 102, name: "Ahmed", course: "CSS" },
];

// Render an array of objects
{students.map((student) => {
  return (
    <div key={student.id}>
      <h3>{student.name}</h3>
      <p>{student.course}</p>
    </div>
  );
})}

// Dynamic product data
<p>{product.name}</p>
<p>{product.category}</p>
<p>Rs. {product.price.toLocaleString()}</p>

// Dynamic image
<img src={product.image} alt={product.name} />

// Unique key
key={product.id}
```

---

# 53. Important Rules to Remember

1. Use `.map()` to render multiple JSX elements from an array.
2. `.map()` returns a new array and does not modify the original array.
3. Every rendered list item should have a unique `key`.
4. Prefer stable unique IDs for keys when available.
5. React uses keys internally to track list items.
6. `key` is not displayed to the user.
7. Arrays of objects are common in real-world React applications.
8. Use dot notation to access object properties.
9. Use `{}` to display JavaScript values inside JSX.
10. Dynamic images can be displayed using `src={product.image}`.
11. `toLocaleString()` can format numbers for easier reading.
12. CSS Grid is useful for arranging multiple cards.
13. Media queries help make layouts responsive.
14. A button with styling does not automatically have functionality.

---

## End of Today's Notes

**Concept Completed:**

- [x] Rendering Lists
- [x] Rendering Simple Arrays
- [x] `.map()`
- [x] `key` Prop
- [x] Array of Objects
- [x] Dot Notation in List Data
- [x] Student List Practice
- [x] Product List Practice
- [x] Dynamic Product Images
- [x] `toLocaleString()`
- [x] Product Card UI
- [x] React Icons
- [x] Add to Cart Button UI
- [x] CSS Grid
- [x] Hover Effects
- [x] Responsive Product Cards

# 54. Responding to Events

## What is Event Handling?

Events are actions performed by users when interacting with a web application.

Examples:

- Clicking a button
- Typing in an input field
- Submitting a form
- Moving the mouse over an element

In React, we can respond to these events by declaring **event handler functions** inside our components.

### Basic Example

```jsx
function MyButton() {
  function handleClick() {
    alert("You clicked me!");
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}
```

### How Does This Work?

**1. Declare an event handler function:**

```jsx
function handleClick() {
  alert("You clicked me!");
}
```

This function contains the code that should execute when the button is clicked.

**2. Pass the function to the event:**

```jsx
<button onClick={handleClick}>
  Click me
</button>
```

Here:

- `onClick` is a React event handler prop.
- `handleClick` is the function we want React to execute.
- React calls this function when the user clicks the button.

### Important: Function Reference vs Function Invocation

Correct:

```jsx
<button onClick={handleClick}>
  Click me
</button>
```

Incorrect:

```jsx
<button onClick={handleClick()}>
  Click me
</button>
```

**Why?**

`onClick={handleClick}` passes the function to React. React calls it when the button is clicked.

`onClick={handleClick()}` invokes the function immediately instead of passing its reference.

### Key Things to Remember

- Event handler functions are declared inside components.
- Use camelCase event names, such as `onClick`.
- Pass the function reference without parentheses.
- React calls the event handler when the corresponding event occurs.

---

# 55. Updating the Screen with State

## What is State?

Sometimes a component needs to remember information and display it on the screen.

For example:

- Counting button clicks
- Tracking whether something is completed
- Remembering a selected option

React provides **state** to store information that can change over time.

### Step 1: Import useState

First, import `useState` from React:

```jsx
import { useState } from "react";
```

### Step 2: Declare a State Variable

```jsx
function MyButton() {
  const [count, setCount] = useState(0);

  // ...
}
```

The `useState` Hook provides two things:

| Value | Purpose |
|---|---|
| `count` | Stores the current state value |
| `setCount` | Function used to update the state |

### Understanding the Syntax

```jsx
const [count, setCount] = useState(0);
```

- `useState(0)` initializes the state with `0`.
- `count` contains the current state value.
- `setCount` updates the state.

The convention is:

```jsx
const [something, setSomething] = useState(initialValue);
```

### Step 3: Update State with an Event

```jsx
function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
```

### How Does It Work?

Initially:

```jsx
const [count, setCount] = useState(0);
```

The initial value of `count` is `0`.

When the user clicks the button:

```jsx
setCount(count + 1);
```

React receives the updated state value.

The counter changes:

```text
Initial Value: 0

First Click: 1

Second Click: 2

Third Click: 3
```

### What is Re-rendering?

Calling `setCount` tells React to call the component function again.

This process is called a **re-render**.

During the re-render:

1. React gets the updated state.
2. The component function runs again.
3. The updated value is used in JSX.
4. React updates the displayed UI.

### Important: State vs Normal Variable

State is different from an ordinary JavaScript variable.

Updating a state variable through its setter tells React to re-render the component.

```jsx
const [count, setCount] = useState(0);
```

Use `setCount` to update the state instead of directly assigning a new value to `count`.

---

## Independent State in Multiple Components

If we render the same component multiple times, each instance gets its own independent state.

### Example

```jsx
import { useState } from "react";

export default function MyApp() {
  return (
    <div>
      <h1>Counters that update separately</h1>
      <MyButton />
      <MyButton />
    </div>
  );
}

function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
```

### Understanding Independent State

Both buttons start with their own count:

```text
Button 1: 0
Button 2: 0
```

When we click Button 1:

```text
Button 1: 1
Button 2: 0
```

When we click Button 2:

```text
Button 1: 1
Button 2: 1
```

Each `MyButton` instance remembers its own count.

### Important Concept

Each component instance has its own state when the state is declared inside that component.

---

# 56. Using Hooks

## What are Hooks?

Functions starting with `use` are called **Hooks**.

`useState` is a built-in Hook provided by React.

React provides other built-in Hooks, and developers can also create their own Hooks by combining existing ones.

### Example

```jsx
import { useState } from "react";

function MyButton() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

### Rules of Hooks

Hooks have some restrictions.

**Rule 1: Call Hooks at the top level of components or other Hooks.**

Correct:

```jsx
function MyComponent() {
  const [count, setCount] = useState(0);

  return <h1>{count}</h1>;
}
```

**Rule 2: Do not call Hooks inside conditions or loops.**

Incorrect:

```jsx
function MyComponent() {
  if (true) {
    const [count, setCount] = useState(0);
  }

  return <h1>Hello</h1>;
}
```

### What if we need useState inside a condition or loop?

According to the React Quick Start documentation, extract a new component and put the Hook inside that component.

### Key Things to Remember

- Functions starting with `use` are called Hooks.
- `useState` is a built-in React Hook.
- Call Hooks at the top level of components or other Hooks.
- Do not call Hooks inside conditions or loops.

---

# 57. Sharing Data Between Components

## What is Sharing Data Between Components?

Sometimes multiple components need to share the same data and update together.

For example, imagine two buttons displaying the same counter.

When we click either button, both buttons should display the updated count.

To achieve this, we can use a concept called **Lifting State Up**.

---

## Understanding the Problem: Independent State

Previously, we created two buttons, and each button had its own independent state.

```jsx
function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
```

If we render two buttons:

```jsx
function MyApp() {
  return (
    <>
      <MyButton />
      <MyButton />
    </>
  );
}
```

Each button maintains its own count.

```text
Button 1: 0
Button 2: 0
```

Clicking Button 1:

```text
Button 1: 1
Button 2: 0
```

Only the clicked button updates.

---

## What is Lifting State Up?

**Lifting State Up** means moving state from individual child components to their closest common parent component.

This allows multiple child components to share the same state.

### Before Lifting State Up

```text
             MyApp
               |
        ┌──────┴──────┐
        |             |
     MyButton      MyButton
     count: 0       count: 0
```

Each button has its own state.

### After Lifting State Up

```text
             MyApp
          count: 0
               |
        ┌──────┴──────┐
        |             |
     MyButton      MyButton
     count: 0       count: 0
```

Now the parent owns the state and shares it with both children.

---

## Step 1: Move State to the Parent Component

Previously, `useState` was inside `MyButton`.

Now we move it into `MyApp`.

```jsx
import { useState } from "react";

export default function MyApp() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters that update together</h1>
      <MyButton />
      <MyButton />
    </div>
  );
}

function MyButton() {
  // State has been moved to MyApp.
}
```

Now `MyApp` owns the state and the click handler.

However, the child buttons cannot directly access these parent variables.

We need to pass them as props.

---

## Step 2: Pass State and Event Handler Through Props

```jsx
export default function MyApp() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters that update together</h1>

      <MyButton count={count} onClick={handleClick} />

      <MyButton count={count} onClick={handleClick} />
    </div>
  );
}
```

### Understanding Props

We are passing two props to each `MyButton`.

**1. count**

```jsx
count={count}
```

The parent passes its current count value to the child.

**2. onClick**

```jsx
onClick={handleClick}
```

The parent passes its event handler function to the child.

The information passed from a parent component to a child component is called **props**.

---

## Step 3: Receive Props in the Child Component

Now update `MyButton` to receive the props from its parent.

```jsx
function MyButton({ count, onClick }) {
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
}
```

Here:

- `count` receives the parent's current count.
- `onClick` receives the parent's event handler function.
- `onClick={onClick}` connects the button click event to the parent's function.

---

## Complete Example: Counters That Update Together

```jsx
import { useState } from "react";

export default function MyApp() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters that update together</h1>

      <MyButton count={count} onClick={handleClick} />

      <MyButton count={count} onClick={handleClick} />
    </div>
  );
}

function MyButton({ count, onClick }) {
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
}
```

---

## How Does the Complete Example Work?

**1. App owns the state:**

```jsx
const [count, setCount] = useState(0);
```

The initial count is `0`.

**2. App declares the event handler:**

```jsx
function handleClick() {
  setCount(count + 1);
}
```

This function updates the parent's count.

**3. App passes the state and function to both children:**

```jsx
<MyButton count={count} onClick={handleClick} />
<MyButton count={count} onClick={handleClick} />
```

Both buttons receive the same count and event handler.

**4. Button receives the props:**

```jsx
function MyButton({ count, onClick }) {
```

**5. Button displays the count and uses the event handler:**

```jsx
<button onClick={onClick}>
  Clicked {count} times
</button>
```

**6. When either button is clicked:**

- The parent's `handleClick` function executes.
- `setCount` updates the parent's state.
- React re-renders the parent component.
- The updated count is passed to both child components.
- Both buttons display the same updated count.

### Visual Flow

```text
          App Component
                |
         useState(0)
                |
          handleClick()
                |
        setCount(count + 1)
                |
         Updated Parent State
                |
        ┌───────┴───────┐
        |               |
     Button 1        Button 2
        |               |
     count prop      count prop
        |               |
        └───────┬───────┘
                |
        Both UI Updates
```

---

## Independent State vs Shared State

| Independent State | Shared State |
|---|---|
| State is inside each child | State is inside the common parent |
| Each child has its own value | Children receive the same value |
| Clicking one updates only that child | Clicking either updates both |
| Separate state instances | One shared state |

### Important Concepts

- The parent component owns the shared state.
- Child components receive data through props.
- Event handler functions can also be passed through props.
- A child can trigger a parent function through an event handler prop.
- When parent state changes, React re-renders and passes the updated value to its children.
- This process is called **Lifting State Up**.

---

# 58. Important Concepts Learned

### Responding to Events

```jsx
function handleClick() {
  alert("Button clicked!");
}

<button onClick={handleClick}>Click me</button>
```

Event handlers allow React components to respond to user actions.

### State with useState

```jsx
const [count, setCount] = useState(0);
```

Stores information that can change over time.

### Updating State

```jsx
setCount(count + 1);
```

Updates the state and triggers a re-render.

### Independent State

Each component instance can maintain its own state.

### Using Hooks

Functions starting with `use` are called Hooks.

### Sharing State

Move state to the closest common parent when multiple components need to share it.

### Passing Props

```jsx
<MyButton count={count} onClick={handleClick} />
```

Passes data and functions from parent to child.

### Receiving Props

```jsx
function MyButton({ count, onClick }) {
```

Allows the child component to access the values passed by its parent.

---

# 59. Short Revision

```jsx
// Import useState
import { useState } from "react";

// Event handler
function handleClick() {
  alert("Button clicked!");
}

// Event handling
<button onClick={handleClick}>Click me</button>

// Declare state
const [count, setCount] = useState(0);

// Update state
setCount(count + 1);

// Display state
<p>{count}</p>

// Pass props
<MyButton count={count} onClick={handleClick} />

// Receive props
function MyButton({ count, onClick }) {
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
}
```

---

# 60. Concepts Completed

- [x] Responding to Events
- [x] Event Handler Functions
- [x] `onClick`
- [x] Function Reference vs Function Invocation
- [x] Updating the Screen
- [x] State with `useState`
- [x] `count` and `setCount`
- [x] Updating State
- [x] Re-rendering
- [x] Independent State in Multiple Components
- [x] Using Hooks
- [x] Rules of Hooks
- [x] Sharing Data Between Components
- [x] Lifting State Up
- [x] Passing State Through Props
- [x] Passing Event Handlers Through Props
- [x] Shared Counter Practice

---

## React Quick Start Progress

**Completed Concepts:**

- [x] Creating and Nesting Components
- [x] Writing Markup with JSX
- [x] Adding Styles
- [x] Displaying Data
- [x] Conditional Rendering
- [x] Rendering Lists
- [x] Responding to Events
- [x] Updating the Screen
- [x] Using Hooks
- [x] Sharing Data Between Components

**Next:** Continue with the next section of the official React learning material when ready.