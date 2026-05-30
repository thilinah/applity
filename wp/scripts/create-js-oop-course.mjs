#!/usr/bin/env node
/**
 * Generate the "JavaScript: Object-Oriented Programming" course JSON.
 *
 * Mirrors the Python OOP course step-for-step but uses idiomatic modern
 * JavaScript (ES2022+: class fields, #private, static, getters/setters).
 *
 * 6 modules × 3 lessons × 4 steps = 72 hands-on JS steps.
 *
 * Run:   node wp/scripts/create-js-oop-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'js-object-oriented.json');

const xpFor = (sortOrder, total) => {
  const pos = sortOrder / total;
  if (pos <= 0.25) return 2;
  if (pos <= 0.5)  return 4;
  if (pos <= 0.75) return 6;
  if (pos < 1)     return 8;
  return 10;
};

const step = (sortOrder, total, title, instructions, starterCode, expectedOutput) => ({
  title, instructions, starterCode, expectedOutput,
  hint: null, codeCheck: null,
  xp: xpFor(sortOrder, total),
  sortOrder,
});

const lesson = (slug, title, content, coachTip, steps) => ({
  slug, title, content, starterCode: null, sortOrder: 0,
  coachTip, steps,
});

const module_ = (slug, title, description, lessons) => ({
  slug, title, description, sortOrder: 0,
  lessons: lessons.map((l, i) => ({ ...l, sortOrder: i + 1 })),
  challenges: [],
});

// ════════════════════════════════════════════════════════════════════
// Module 1 — Classes & Objects
// ════════════════════════════════════════════════════════════════════

const m1l1 = lesson(
  'classes-as-blueprints',
  'Classes are blueprints, objects are the real things',
  `# 🍪 Classes & objects

A **class** is a *blueprint*. An **object** is a real thing made from that blueprint.

Real-world examples you already know:

| Blueprint (class) | Real thing (object) |
|---|---|
| 🍪 Cookie cutter | the individual cookies you stamp out |
| 🏠 House plans | the houses built from them |
| 🐕 The idea of "Dog" | your actual pet dog, Rex |
| 🎮 Game character template | every NPC you meet in the game |

The cookie cutter doesn't *eat* anything — it just *describes the shape*. The actual cookies are different objects: chocolate-chip, oatmeal, sugar. Same blueprint, many different objects.
`,
  "A class is a blueprint 🧱. An object is a real thing made from it. One cookie cutter → many cookies. One Dog class → many dogs.",
  [
    step(1, 4, 'Define an empty class',
      "Use the `class` keyword with empty braces — that's a complete (if empty) blueprint.",
      `class Cookie {}\n\nconsole.log("Cookie class defined!");\n`,
      `Cookie class defined!`),
    step(2, 4, 'Make a cookie object',
      "Use `new` to create an object from a class. `obj.constructor.name` gives you the class name.",
      `class Cookie {}\n\nconst firstCookie = new Cookie();\nconsole.log(firstCookie.constructor.name);\n`,
      `Cookie`),
    step(3, 4, 'Make many cookies',
      "Make 3 separate cookie objects in an array.",
      `class Cookie {}\n\nconst cookies = [new Cookie(), new Cookie(), new Cookie()];\nconsole.log(cookies.length);\n`,
      `3`),
    step(4, 4, 'Each one is its own thing',
      "Compare two cookies with `===`. They came from the same blueprint but they're separate objects.",
      `class Cookie {}\n\nconst a = new Cookie();\nconst b = new Cookie();\nconsole.log(a === b);\n`,
      `false`),
  ]
);

const m1l2 = lesson(
  'init-and-attributes',
  'Give objects state with constructor',
  `# ✨ \`constructor\` — the setup function

An empty class isn't very useful. We want each cookie to **remember its flavour**, each dog to **know its name**.

When you make an object with \`new\`, JavaScript calls the class's special \`constructor\` method. That's where you set up the object's starting **properties** (its data).

\`\`\`js
class Cookie {
  constructor(flavour) {
    this.flavour = flavour;   // remember the flavour
  }
}
\`\`\`

\`this\` is *"this specific object I'm setting up."* Each cookie has its own \`this\`, so each one can have a different flavour.
`,
  "`constructor` runs when you use `new` ✨. It sets up the starting properties — like giving each cookie a flavour or each dog a name.",
  [
    step(1, 4, 'Add a constructor for flavour',
      "Add a `constructor(flavour)` and store it on `this.flavour`.",
      `class Cookie {\n  constructor(flavour) {\n    this.flavour = flavour;\n  }\n}\n\nconst choc = new Cookie("chocolate chip");\nconsole.log(choc.flavour);\n`,
      `chocolate chip`),
    step(2, 4, 'Two different cookies',
      "Make two cookies with different flavours. Print both.",
      `class Cookie {\n  constructor(flavour) {\n    this.flavour = flavour;\n  }\n}\n\nconst choc = new Cookie("chocolate chip");\nconst oat  = new Cookie("oatmeal raisin");\nconsole.log(choc.flavour);\nconsole.log(oat.flavour);\n`,
      `chocolate chip\noatmeal raisin`),
    step(3, 4, 'Many cookies, many flavours',
      "Build a tray of 3 cookies with different flavours. Print each one's flavour using a loop.",
      `class Cookie {\n  constructor(flavour) {\n    this.flavour = flavour;\n  }\n}\n\nconst tray = [new Cookie("choc"), new Cookie("oat"), new Cookie("sugar")];\nfor (const c of tray) {\n  console.log(c.flavour);\n}\n`,
      `choc\noat\nsugar`),
    step(4, 4, 'Two properties',
      "Cookies have a flavour AND a size. Store both.",
      `class Cookie {\n  constructor(flavour, size) {\n    this.flavour = flavour;\n    this.size = size;\n  }\n}\n\nconst c = new Cookie("choc", "large");\nconsole.log(c.flavour, c.size);\n`,
      `choc large`),
  ]
);

const m1l3 = lesson(
  'first-real-class-dog',
  'A first real class — Dog',
  `# 🐕 First real class: Dog

Let's leave the cookies behind and build something more interesting: a \`Dog\` class. Every dog has a **name** and an **age**. Different dogs are different objects with the same properties.

This is the shape of *every* class you'll write for the rest of your life: a \`constructor\` that sets up properties, plus useful things you can do with them (those come next module).
`,
  "Time for a real class 🐕! A Dog has a name and an age — those are its properties. Each dog you make is a separate object.",
  [
    step(1, 4, 'Define the Dog class',
      "Class with `constructor(name, age)`. Store both on `this`.",
      `class Dog {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n}\n\nconst rex = new Dog("Rex", 4);\nconsole.log(rex.name, "is", rex.age);\n`,
      `Rex is 4`),
    step(2, 4, 'Two different dogs',
      "Make Rex (4) and Bella (2). Print each on its own line.",
      `class Dog {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n}\n\nconst rex = new Dog("Rex", 4);\nconst bella = new Dog("Bella", 2);\nconsole.log(rex.name, rex.age);\nconsole.log(bella.name, bella.age);\n`,
      `Rex 4\nBella 2`),
    step(3, 4, 'Loop through an array of dogs',
      "Build a kennel array with 3 dogs and print each name.",
      `class Dog {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n}\n\nconst kennel = [new Dog("Rex", 4), new Dog("Bella", 2), new Dog("Milo", 7)];\nfor (const d of kennel) {\n  console.log(d.name);\n}\n`,
      `Rex\nBella\nMilo`),
    step(4, 4, 'Use the property in a calculation',
      "Dog years ≈ human years × 7. Print Rex's age in dog years.",
      `class Dog {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n}\n\nconst rex = new Dog("Rex", 4);\nconsole.log(rex.name, "is", rex.age * 7, "in dog years");\n`,
      `Rex is 28 in dog years`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 2 — Attributes & Methods
// ════════════════════════════════════════════════════════════════════

const m2l1 = lesson(
  'methods-introduce',
  'Methods — what objects can DO',
  `# 🎬 Methods make objects act

Properties are what an object **knows** (data). **Methods** are what it can **do** (actions).

In code, a method is just a function defined inside the class. Inside a method, \`this\` refers to the object the method was called on — that's how the method knows *which* object it's working on.

A Dog can:
- 🗣️ \`bark()\`
- 🐾 \`fetch(toy)\`
- 😴 \`sleep()\`

The \`bark\` method needs to know which dog is barking — that's why we use \`this\`.
`,
  "Properties = what an object KNOWS. Methods = what it can DO 🎬. Inside a method, `this` means 'the object I was called on'.",
  [
    step(1, 4, 'Add a bark() method',
      "A method called `bark` that prints 'Woof!'.",
      `class Dog {\n  constructor(name) { this.name = name; }\n  bark() {\n    console.log("Woof!");\n  }\n}\n\nconst rex = new Dog("Rex");\nrex.bark();\n`,
      `Woof!`),
    step(2, 4, 'Use this.name inside the method',
      "Make `bark` print the dog's own name.",
      `class Dog {\n  constructor(name) { this.name = name; }\n  bark() {\n    console.log(this.name + " says: Woof!");\n  }\n}\n\nconst rex = new Dog("Rex");\nrex.bark();\n`,
      `Rex says: Woof!`),
    step(3, 4, 'Different dogs, different barks',
      "Same method, different objects — each prints its OWN name.",
      `class Dog {\n  constructor(name) { this.name = name; }\n  bark() {\n    console.log(this.name + " says: Woof!");\n  }\n}\n\nfor (const name of ["Rex", "Bella", "Milo"]) {\n  new Dog(name).bark();\n}\n`,
      `Rex says: Woof!\nBella says: Woof!\nMilo says: Woof!`),
    step(4, 4, 'Method with a parameter',
      "Add `fetch(toy)` — uses `this` AND the toy.",
      `class Dog {\n  constructor(name) { this.name = name; }\n  fetch(toy) {\n    console.log(this.name + " runs after the " + toy);\n  }\n}\n\nconst rex = new Dog("Rex");\nrex.fetch("ball");\n`,
      `Rex runs after the ball`),
  ]
);

const m2l2 = lesson(
  'methods-change-state',
  'Methods that change the object',
  `# 🔄 Methods can change the object

Most methods don't just print things — they **update the object's state**. Think of:

- 📥 \`account.deposit(50)\` — changes the balance.
- 🎮 \`player.gainXp(20)\` — changes the XP property.
- 🍪 \`cookie.eat()\` — flags it as eaten.

Inside the method we just do \`this.property = something\` to change it. The change sticks because each object remembers its own state.
`,
  "Methods can CHANGE the object's data 🔄: `this.x = something`. That's how a dog earns treats or a player gains XP.",
  [
    step(1, 4, 'A counter property',
      "Add a `treats` property starting at 0, and a `giveTreat()` method that adds 1.",
      `class Dog {\n  constructor(name) {\n    this.name = name;\n    this.treats = 0;\n  }\n  giveTreat() {\n    this.treats += 1;\n  }\n}\n\nconst rex = new Dog("Rex");\nrex.giveTreat();\nconsole.log(rex.treats);\n`,
      `1`),
    step(2, 4, 'Call it several times',
      "Give Rex 3 treats. Print the total.",
      `class Dog {\n  constructor(name) {\n    this.name = name;\n    this.treats = 0;\n  }\n  giveTreat() {\n    this.treats += 1;\n  }\n}\n\nconst rex = new Dog("Rex");\nrex.giveTreat();\nrex.giveTreat();\nrex.giveTreat();\nconsole.log(rex.name, "has", rex.treats, "treats");\n`,
      `Rex has 3 treats`),
    step(3, 4, 'A method that returns a boolean',
      "`isHappy()` returns true if treats > 0.",
      `class Dog {\n  constructor(name) { this.name = name; this.treats = 0; }\n  giveTreat() { this.treats += 1; }\n  isHappy() {\n    return this.treats > 0;\n  }\n}\n\nconst rex = new Dog("Rex");\nconsole.log(rex.isHappy());\nrex.giveTreat();\nconsole.log(rex.isHappy());\n`,
      `false\ntrue`),
    step(4, 4, 'Two dogs, independent state',
      "Give Rex 2 treats, Bella 5. Each has its own count.",
      `class Dog {\n  constructor(name) { this.name = name; this.treats = 0; }\n  giveTreat() { this.treats += 1; }\n}\n\nconst rex = new Dog("Rex");\nconst bella = new Dog("Bella");\nfor (let i = 0; i < 2; i++) rex.giveTreat();\nfor (let i = 0; i < 5; i++) bella.giveTreat();\nconsole.log(rex.treats, bella.treats);\n`,
      `2 5`),
  ]
);

const m2l3 = lesson(
  'bank-account',
  'A real example — BankAccount',
  `# 💳 BankAccount

Let's apply everything: build a small \`BankAccount\` class with:

- A property \`balance\` (starts at 0).
- A method \`deposit(amount)\` — adds to balance.
- A method \`withdraw(amount)\` — subtracts, but only if there's enough.

A BankAccount is just an object that **knows** its balance and **can** deposit / withdraw. This pattern is used in every banking app you've ever opened.
`,
  "Time for a real example — BankAccount 💳. State = balance; methods = deposit / withdraw. Same pattern every banking app uses.",
  [
    step(1, 4, 'Create the class',
      "BankAccount with a balance starting at 0.",
      `class BankAccount {\n  constructor() {\n    this.balance = 0;\n  }\n}\n\nconst acct = new BankAccount();\nconsole.log(acct.balance);\n`,
      `0`),
    step(2, 4, 'Add deposit()',
      "Method to deposit money — adds to balance.",
      `class BankAccount {\n  constructor() { this.balance = 0; }\n  deposit(amount) {\n    this.balance += amount;\n  }\n}\n\nconst acct = new BankAccount();\nacct.deposit(50);\nacct.deposit(30);\nconsole.log(acct.balance);\n`,
      `80`),
    step(3, 4, 'Add withdraw() with a check',
      "Withdraw only if enough money — otherwise print 'Insufficient funds' and don't change the balance.",
      `class BankAccount {\n  constructor() { this.balance = 0; }\n  deposit(a) { this.balance += a; }\n  withdraw(a) {\n    if (a > this.balance) {\n      console.log("Insufficient funds");\n      return;\n    }\n    this.balance -= a;\n  }\n}\n\nconst acct = new BankAccount();\nacct.deposit(100);\nacct.withdraw(40);\nconsole.log(acct.balance);\nacct.withdraw(200);\nconsole.log(acct.balance);\n`,
      `60\nInsufficient funds\n60`),
    step(4, 4, 'Transaction history',
      "Add a `history` array. Every deposit and withdraw pushes a record.",
      `class BankAccount {\n  constructor() {\n    this.balance = 0;\n    this.history = [];\n  }\n  deposit(a) {\n    this.balance += a;\n    this.history.push(["deposit", a]);\n  }\n  withdraw(a) {\n    if (a > this.balance) return;\n    this.balance -= a;\n    this.history.push(["withdraw", a]);\n  }\n}\n\nconst acct = new BankAccount();\nacct.deposit(100);\nacct.withdraw(30);\nacct.deposit(50);\nconsole.log(acct.balance);\nconsole.log(JSON.stringify(acct.history));\n`,
      `120\n[["deposit",100],["withdraw",30],["deposit",50]]`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 3 — Encapsulation
// ════════════════════════════════════════════════════════════════════

const m3l1 = lesson(
  'public-vs-private',
  'Public vs private — hide the engine',
  `# 🚗 Encapsulation — hide the engine

When you drive a car, you don't reach into the engine — you use the **steering wheel, pedals, and indicators**. The engine is hidden because messing with it directly would break things.

That's **encapsulation**: keep the inner workings hidden, expose a clean *interface*.

In modern JavaScript you can make a field **truly private** with a \`#\` prefix:

\`\`\`js
class BankAccount {
  #balance = 0;     // outside code literally CAN'T touch this
  deposit(a) { this.#balance += a; }
  getBalance() { return this.#balance; }
}
\`\`\`

Older code used a convention like \`_balance\` (just a hint — anyone could still touch it). \`#\` makes the privacy real.

Why does it matter? Because if someone writes \`account.balance = -9999\`, your withdraw checks are bypassed and your bank is broken!
`,
  "Encapsulation = hide the internals 🚗. Like a car: you touch the steering wheel, not the engine. `#balance` makes a field truly private in JS.",
  [
    step(1, 4, 'The danger of public state',
      "When `balance` is public, anyone can break the rules.",
      `class BankAccount {\n  constructor() {\n    this.balance = 0;\n  }\n}\n\nconst acct = new BankAccount();\nacct.balance = -9999;     // 😱 nothing stops this!\nconsole.log(acct.balance);\n`,
      `-9999`),
    step(2, 4, 'Make balance truly private with #',
      "Rename to `#balance` and add a `getBalance()` method.",
      `class BankAccount {\n  #balance = 0;\n  deposit(a) { this.#balance += a; }\n  getBalance() { return this.#balance; }\n}\n\nconst acct = new BankAccount();\nacct.deposit(100);\nconsole.log(acct.getBalance());\n`,
      `100`),
    step(3, 4, 'A setter with validation',
      "Want to set the balance? Use a method that REJECTS negatives.",
      `class BankAccount {\n  #balance = 0;\n  setBalance(amount) {\n    if (amount < 0) {\n      console.log("Balance can't be negative!");\n      return;\n    }\n    this.#balance = amount;\n  }\n  getBalance() { return this.#balance; }\n}\n\nconst acct = new BankAccount();\nacct.setBalance(50);\nacct.setBalance(-100);\nconsole.log(acct.getBalance());\n`,
      `Balance can't be negative!\n50`),
    step(4, 4, 'Method-only API',
      "Force every change to go through deposit/withdraw — no direct access. The balance stays safe.",
      `class BankAccount {\n  #balance = 0;\n  deposit(a) {\n    if (a < 0) return;\n    this.#balance += a;\n  }\n  withdraw(a) {\n    if (a < 0 || a > this.#balance) return;\n    this.#balance -= a;\n  }\n  getBalance() { return this.#balance; }\n}\n\nconst acct = new BankAccount();\nacct.deposit(100);\nacct.withdraw(-50);        // rejected\nconsole.log(acct.getBalance());\n`,
      `100`),
  ]
);

const m3l2 = lesson(
  'properties',
  'Getters and setters — the clean way',
  `# ✨ Getters and setters

Writing \`acct.getBalance()\` everywhere is ugly. JavaScript has a neat trick: \`get\` and \`set\` let a **method look like a property**.

\`\`\`js
class BankAccount {
  #balance = 0;
  get balance() { return this.#balance; }
  set balance(value) {
    if (value < 0) return;
    this.#balance = value;
  }
}
\`\`\`

Now \`acct.balance\` *calls the getter* and \`acct.balance = 50\` *calls the setter*. Cleaner to read, and you keep all the protection of encapsulation.
`,
  "`get` and `set` make methods look like properties ✨. Read `acct.balance` cleanly — but a method runs behind the scenes to protect the data.",
  [
    step(1, 4, 'A read-only getter',
      "Use `get balance()` so `acct.balance` reads like a property but actually runs the method.",
      `class BankAccount {\n  #balance = 0;\n  deposit(a) { this.#balance += a; }\n\n  get balance() {\n    return this.#balance;\n  }\n}\n\nconst acct = new BankAccount();\nacct.deposit(75);\nconsole.log(acct.balance);   // no brackets!\n`,
      `75`),
    step(2, 4, 'A setter with validation',
      "Add `set balance(v)` that rejects negative values.",
      `class BankAccount {\n  #balance = 0;\n\n  get balance() { return this.#balance; }\n\n  set balance(value) {\n    if (value < 0) {\n      console.log("Rejected");\n      return;\n    }\n    this.#balance = value;\n  }\n}\n\nconst acct = new BankAccount();\nacct.balance = 50;    // uses setter\nacct.balance = -10;   // rejected\nconsole.log(acct.balance);\n`,
      `Rejected\n50`),
    step(3, 4, 'A computed getter',
      "`fullName` is computed from first + last each time it's read.",
      `class Person {\n  constructor(first, last) {\n    this.first = first;\n    this.last = last;\n  }\n\n  get fullName() {\n    return this.first + " " + this.last;\n  }\n}\n\nconst p = new Person("Sam", "Lee");\nconsole.log(p.fullName);\np.last = "Park";\nconsole.log(p.fullName);\n`,
      `Sam Lee\nSam Park`),
    step(4, 4, 'A getter for area',
      "A `Circle` with a getter `area` — call it like a property, no brackets.",
      `class Circle {\n  constructor(radius) {\n    this.radius = radius;\n  }\n\n  get area() {\n    return 3.14159 * this.radius * this.radius;\n  }\n}\n\nconst c = new Circle(5);\nconsole.log(c.area.toFixed(2));\n`,
      `78.54`),
  ]
);

const m3l3 = lesson(
  'temperature-class',
  'Putting it all together — Temperature',
  `# 🌡️ Temperature class — encapsulation in action

A Temperature should never go below absolute zero (-273.15 °C). Also, the user might want to read or set it in Celsius **or** Fahrenheit — but we only store ONE value internally to keep things consistent.

This is *the* classic encapsulation example:

- Store \`#celsius\` privately.
- Getter/setter \`celsius\` read/write with validation.
- Getter/setter \`fahrenheit\` are *computed* from \`#celsius\`.

Set in Fahrenheit, read in Celsius — magic!
`,
  "Encapsulation in action 🌡️: keep ONE value internally, expose Celsius AND Fahrenheit as getters. No way to set a temperature below absolute zero.",
  [
    step(1, 4, 'The Temperature shell',
      "Store `#celsius` privately; expose it via a getter.",
      `class Temperature {\n  #celsius;\n  constructor(c) {\n    this.#celsius = c;\n  }\n\n  get celsius() {\n    return this.#celsius;\n  }\n}\n\nconst t = new Temperature(25);\nconsole.log(t.celsius);\n`,
      `25`),
    step(2, 4, 'Validate the setter',
      "Setter rejects anything below -273.15 (absolute zero).",
      `class Temperature {\n  #celsius;\n  constructor(c) { this.#celsius = c; }\n\n  get celsius() { return this.#celsius; }\n\n  set celsius(value) {\n    if (value < -273.15) {\n      console.log("Below absolute zero — rejected");\n      return;\n    }\n    this.#celsius = value;\n  }\n}\n\nconst t = new Temperature(25);\nt.celsius = 100;\nt.celsius = -500;   // rejected\nconsole.log(t.celsius);\n`,
      `Below absolute zero — rejected\n100`),
    step(3, 4, 'Computed Fahrenheit',
      "Getter `fahrenheit` derives from `#celsius`.",
      `class Temperature {\n  #celsius;\n  constructor(c) { this.#celsius = c; }\n\n  get celsius() { return this.#celsius; }\n\n  get fahrenheit() {\n    return this.#celsius * 9 / 5 + 32;\n  }\n}\n\nconst t = new Temperature(100);\nconsole.log(t.fahrenheit);\n`,
      `212`),
    step(4, 4, 'Set via Fahrenheit, read via Celsius',
      "Add a setter for `fahrenheit` that converts to °C and stores it.",
      `class Temperature {\n  #celsius;\n  constructor(c) { this.#celsius = c; }\n\n  get celsius() { return this.#celsius; }\n  set celsius(v) {\n    if (v < -273.15) return;\n    this.#celsius = v;\n  }\n\n  get fahrenheit() {\n    return this.#celsius * 9 / 5 + 32;\n  }\n  set fahrenheit(f) {\n    this.celsius = (f - 32) * 5 / 9;\n  }\n}\n\nconst t = new Temperature(0);\nt.fahrenheit = 212;\nconsole.log(t.celsius);\n`,
      `100`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 4 — Inheritance
// ════════════════════════════════════════════════════════════════════

const m4l1 = lesson(
  'family-trees',
  'Family trees for classes',
  `# 🧬 Inheritance — classes can have parents

When you adopt a dog, the dog already knows how to **eat, sleep, breathe** — those are *general animal* skills. Different breeds add their *own* extra skills on top.

That's exactly how **inheritance** works in code:

\`\`\`js
class Animal {                 // parent
  eat() { console.log("munch"); }
}

class Dog extends Animal {}    // child — gets eat() automatically
\`\`\`

A \`Dog\` is an \`Animal\` (is-a relationship). It gets all of \`Animal\`'s methods for free. Then we can add Dog-specific things like \`bark()\`.

You'll see the same pattern in real code:

- 🚗 \`Vehicle\` → \`Car\`, \`Motorbike\`, \`Truck\`
- 🎮 \`Character\` → \`Player\`, \`NPC\`, \`Boss\`
- 📱 \`Widget\` → \`Button\`, \`Slider\`, \`TextField\`
`,
  "Inheritance 🧬: a child class gets all the parent's methods for free. `class Dog extends Animal` — Dog is-an Animal and can eat, sleep, breathe automatically.",
  [
    step(1, 4, 'Parent class with one method',
      "`Animal` has `eat()`. Create an Animal and call eat.",
      `class Animal {\n  eat() {\n    console.log("munch munch");\n  }\n}\n\nconst a = new Animal();\na.eat();\n`,
      `munch munch`),
    step(2, 4, 'Child class — Dog inherits',
      "Dog extends Animal. It can eat() without writing the method itself.",
      `class Animal {\n  eat() { console.log("munch munch"); }\n}\n\nclass Dog extends Animal {}\n\nconst rex = new Dog();\nrex.eat();\n`,
      `munch munch`),
    step(3, 4, 'Add Dog-specific behaviour',
      "Add a `bark()` method to Dog. Cat won't have it.",
      `class Animal {\n  eat() { console.log("munch"); }\n}\n\nclass Dog extends Animal {\n  bark() { console.log("Woof!"); }\n}\n\nclass Cat extends Animal {}\n\nnew Dog().eat();\nnew Dog().bark();\nnew Cat().eat();\n`,
      `munch\nWoof!\nmunch`),
    step(4, 4, 'instanceof check',
      "JavaScript lets you ask 'is this object a Dog?' or 'is this object an Animal?'.",
      `class Animal {}\nclass Dog extends Animal {}\n\nconst rex = new Dog();\nconsole.log(rex instanceof Dog);\nconsole.log(rex instanceof Animal);\n`,
      `true\ntrue`),
  ]
);

const m4l2 = lesson(
  'overriding',
  'Adding and overriding methods',
  `# 🎭 Override the parent

A child class can:

- **Add** new methods the parent doesn't have (\`bark()\` on Dog).
- **Override** a parent method — replace it with its own version.

Overriding is super useful when each kind of child should behave a little differently for the *same* method. Every animal has a \`speak()\` method, but a Dog's speak is "Woof!" and a Cat's speak is "Meow!".

This is the seed of **polymorphism** — same method name, different behaviour. We'll meet that whole topic in Module 5.
`,
  "Override 🎭: child class redefines a method to behave its own way. Animal.speak says 'sound', Dog.speak says 'Woof!', Cat.speak says 'Meow!'.",
  [
    step(1, 4, 'Parent has a default speak()',
      "Animal.speak returns 'some animal sound'.",
      `class Animal {\n  speak() {\n    return "some animal sound";\n  }\n}\n\nconsole.log(new Animal().speak());\n`,
      `some animal sound`),
    step(2, 4, 'Dog overrides speak()',
      "Dog defines its own `speak` — JS uses Dog's version when you call it on a Dog.",
      `class Animal {\n  speak() { return "some animal sound"; }\n}\n\nclass Dog extends Animal {\n  speak() { return "Woof!"; }\n}\n\nconsole.log(new Animal().speak());\nconsole.log(new Dog().speak());\n`,
      `some animal sound\nWoof!`),
    step(3, 4, 'Cat overrides too',
      "Two siblings, two different speak()s.",
      `class Animal {\n  speak() { return "some animal sound"; }\n}\nclass Dog extends Animal {\n  speak() { return "Woof!"; }\n}\nclass Cat extends Animal {\n  speak() { return "Meow!"; }\n}\n\nfor (const a of [new Animal(), new Dog(), new Cat()]) {\n  console.log(a.speak());\n}\n`,
      `some animal sound\nWoof!\nMeow!`),
    step(4, 4, 'Inherited properties too',
      "Properties work the same way. Animal has a `name`; Dog inherits the constructor, adds bark.",
      `class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nclass Dog extends Animal {\n  bark() {\n    console.log(this.name + " says Woof!");\n  }\n}\n\nconst rex = new Dog("Rex");\nconsole.log(rex.name);\nrex.bark();\n`,
      `Rex\nRex says Woof!`),
  ]
);

const m4l3 = lesson(
  'super-call',
  'super — calling the parent',
  `# 🪜 \`super\` — let the parent do its job

Sometimes the child class wants to *add* extra setup on top of what the parent does — not replace it. That's what \`super\` is for: *"call the parent's version of this method first, then I'll add my bit."*

\`\`\`js
class Vehicle {
  constructor(wheels) {
    this.wheels = wheels;
  }
}

class Car extends Vehicle {
  constructor(fuel) {
    super(4);          // let Vehicle set wheels=4
    this.fuel = fuel;  // then add my own
  }
}
\`\`\`

This is how real codebases stack behaviour: \`ElectricCar\` builds on \`Car\` which builds on \`Vehicle\`. Each level adds a little. (In JS, if a subclass has its own constructor, you MUST call \`super(...)\` before touching \`this\`.)
`,
  "`super(...)` 🪜 calls the parent constructor. Inside the child constructor you MUST call `super(...)` before using `this`.",
  [
    step(1, 4, 'Vehicle parent',
      "Vehicle stores wheels.",
      `class Vehicle {\n  constructor(wheels) {\n    this.wheels = wheels;\n  }\n}\n\nconst v = new Vehicle(2);\nconsole.log(v.wheels);\n`,
      `2`),
    step(2, 4, 'Car uses super(...)',
      "Car calls Vehicle's constructor with wheels=4, then adds its own `fuel`.",
      `class Vehicle {\n  constructor(wheels) {\n    this.wheels = wheels;\n  }\n}\n\nclass Car extends Vehicle {\n  constructor(fuel) {\n    super(4);\n    this.fuel = fuel;\n  }\n}\n\nconst c = new Car("petrol");\nconsole.log(c.wheels, c.fuel);\n`,
      `4 petrol`),
    step(3, 4, 'Override + call super.method()',
      "Override a method but still use the parent's result via `super.describe()`.",
      `class Animal {\n  describe() {\n    return "I am an animal";\n  }\n}\n\nclass Dog extends Animal {\n  describe() {\n    return super.describe() + " (a dog)";\n  }\n}\n\nconsole.log(new Dog().describe());\n`,
      `I am an animal (a dog)`),
    step(4, 4, 'Three-level chain',
      "ElectricCar extends Car extends Vehicle.",
      `class Vehicle {\n  constructor(wheels) { this.wheels = wheels; }\n}\nclass Car extends Vehicle {\n  constructor(fuel) {\n    super(4);\n    this.fuel = fuel;\n  }\n}\nclass ElectricCar extends Car {\n  constructor(batteryKwh) {\n    super("electric");\n    this.batteryKwh = batteryKwh;\n  }\n}\n\nconst tesla = new ElectricCar(75);\nconsole.log(tesla.wheels, tesla.fuel, tesla.batteryKwh);\n`,
      `4 electric 75`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 5 — Polymorphism
// ════════════════════════════════════════════════════════════════════

const m5l1 = lesson(
  'same-call-different-behaviour',
  'Same call, different behaviour',
  `# 🎭 Polymorphism — "many forms"

Imagine an array of mixed shapes — circles, squares, triangles — and you want to print each one's area. With polymorphism, you don't care what each shape *is*. You just call \`.area()\` on each and the right code runs.

\`\`\`js
for (const shape of shapes) {
  console.log(shape.area());   // works for circles, squares, triangles…
}
\`\`\`

This is huge. You can add a new shape (Hexagon!) without changing any code that uses shapes — as long as it has an \`area()\` method, it slots straight in. That's the **open/closed principle** at work.
`,
  "Polymorphism 🎭: same method call works on many types. Loop over mixed shapes calling .area() and each runs its own code. Magic!",
  [
    step(1, 4, 'Two shapes with area()',
      "Circle and Square — each has an `area()` method.",
      `class Circle {\n  constructor(r) { this.r = r; }\n  area() { return +(3.14159 * this.r * this.r).toFixed(2); }\n}\n\nclass Square {\n  constructor(side) { this.side = side; }\n  area() { return this.side * this.side; }\n}\n\nconsole.log(new Circle(5).area());\nconsole.log(new Square(4).area());\n`,
      `78.54\n16`),
    step(2, 4, 'Loop over a mixed array',
      "Call `.area()` on each. JS figures out which class's method to use.",
      `class Circle {\n  constructor(r) { this.r = r; }\n  area() { return +(3.14159 * this.r * this.r).toFixed(2); }\n}\nclass Square {\n  constructor(side) { this.side = side; }\n  area() { return this.side * this.side; }\n}\n\nconst shapes = [new Circle(2), new Square(3), new Circle(1)];\nfor (const s of shapes) {\n  console.log(s.area());\n}\n`,
      `12.57\n9\n3.14`),
    step(3, 4, 'Add a new shape — it just works',
      "Drop in a Triangle. Nothing else changes.",
      `class Circle {\n  constructor(r) { this.r = r; }\n  area() { return +(3.14159 * this.r * this.r).toFixed(2); }\n}\nclass Square {\n  constructor(s) { this.s = s; }\n  area() { return this.s * this.s; }\n}\nclass Triangle {\n  constructor(base, height) { this.base = base; this.height = height; }\n  area() { return 0.5 * this.base * this.height; }\n}\n\nconst shapes = [new Circle(2), new Square(3), new Triangle(4, 6)];\nfor (const s of shapes) {\n  console.log(s.area());\n}\n`,
      `12.57\n9\n12`),
    step(4, 4, 'Total area of mixed shapes',
      "Sum all the areas using `reduce`.",
      `class Circle {\n  constructor(r) { this.r = r; }\n  area() { return +(3.14159 * this.r * this.r).toFixed(2); }\n}\nclass Square {\n  constructor(s) { this.s = s; }\n  area() { return this.s * this.s; }\n}\n\nconst shapes = [new Circle(1), new Square(2), new Square(3), new Circle(2)];\nconst total = shapes.reduce((sum, s) => sum + s.area(), 0);\nconsole.log(total.toFixed(2));\n`,
      `28.71`),
  ]
);

const m5l2 = lesson(
  'duck-typing',
  'Duck typing',
  `# 🦆 If it quacks like a duck…

There's a famous saying:

> *"If it walks like a duck and quacks like a duck, it must be a duck."*

This is **duck typing**: don't ask "is this object a Duck class?" — just ask "does it have a \`quack()\` method?" If it does, treat it like one.

JavaScript loves duck typing — it doesn't enforce types, so you just call the method and see what happens. To check first, use \`typeof obj.quack === 'function'\`.

Real-world: a USB stick, a printer, and a webcam all have a "plug me in and I work" interface. Your computer doesn't care what they ARE, only that they can do the USB thing.
`,
  "Duck typing 🦆: don't ask the object's CLASS — just call the method. If it acts like a duck, it IS a duck (as far as your code cares).",
  [
    step(1, 4, 'Duck and Person both quack',
      "Totally unrelated classes — both define `quack()`. Call them both.",
      `class Duck {\n  quack() { return "Quack!"; }\n}\n\nclass PersonImitatingDuck {\n  quack() { return "I'm a duck, I guess?"; }\n}\n\nfor (const x of [new Duck(), new PersonImitatingDuck()]) {\n  console.log(x.quack());\n}\n`,
      `Quack!\nI'm a duck, I guess?`),
    step(2, 4, 'A function that takes anything quacky',
      "Don't check the type — just call `.quack()`. Duck typing in action.",
      `class Duck {\n  quack() { return "Quack!"; }\n}\nclass Frog {\n  quack() { return "Ribbit (pretending to quack)"; }\n}\n\nfunction makeItQuack(thing) {\n  return thing.quack();\n}\n\nconsole.log(makeItQuack(new Duck()));\nconsole.log(makeItQuack(new Frog()));\n`,
      `Quack!\nRibbit (pretending to quack)`),
    step(3, 4, "Check before calling — typeof",
      "If you're not sure the object has the method, check `typeof` first.",
      `class Duck {\n  quack() { return "Quack!"; }\n}\nclass Rock {}\n\nfor (const x of [new Duck(), new Rock()]) {\n  if (typeof x.quack === "function") {\n    console.log(x.quack());\n  } else {\n    console.log("can't quack");\n  }\n}\n`,
      `Quack!\ncan't quack`),
    step(4, 4, 'try/catch — handle missing methods',
      "Just try, catch errors. JS throws TypeError when you call a non-function.",
      `class Duck {\n  quack() { return "Quack!"; }\n}\nclass Rock {}\n\nfor (const x of [new Duck(), new Rock()]) {\n  try {\n    console.log(x.quack());\n  } catch (e) {\n    console.log("nope");\n  }\n}\n`,
      `Quack!\nnope`),
  ]
);

const m5l3 = lesson(
  'media-player',
  'Polymorphism in action — Media Player',
  `# 🎵 Media Player

Real-world polymorphism: a playlist app holds **songs, videos, podcasts** — all completely different inside but all playable. The user just clicks "play next" and the right thing happens.

This is the perfect job for polymorphism: every media item has a \`play()\` method that does its own thing. The playlist just loops and calls \`play()\` on each.
`,
  "Media player 🎵 — every kind of media (song, video, podcast) has its own `play()`. Playlist just loops and calls `.play()`. Add a new type — no other code changes!",
  [
    step(1, 4, 'Song, Video, Podcast',
      "Each class has a `play()` method that prints its own message.",
      `class Song {\n  constructor(name) { this.name = name; }\n  play() { console.log("🎵 Playing song:", this.name); }\n}\n\nclass Video {\n  constructor(name) { this.name = name; }\n  play() { console.log("📺 Playing video:", this.name); }\n}\n\nclass Podcast {\n  constructor(name) { this.name = name; }\n  play() { console.log("🎙️  Playing podcast:", this.name); }\n}\n\nnew Song("Espresso").play();\nnew Video("Cat falls off table").play();\nnew Podcast("Tech Talk").play();\n`,
      `🎵 Playing song: Espresso\n📺 Playing video: Cat falls off table\n🎙️  Playing podcast: Tech Talk`),
    step(2, 4, 'A mixed playlist',
      "Put them in one array and loop.",
      `class Song {\n  constructor(n) { this.n = n; }\n  play() { console.log("🎵", this.n); }\n}\nclass Video {\n  constructor(n) { this.n = n; }\n  play() { console.log("📺", this.n); }\n}\nclass Podcast {\n  constructor(n) { this.n = n; }\n  play() { console.log("🎙️ ", this.n); }\n}\n\nconst playlist = [new Song("Track A"), new Video("Clip B"), new Podcast("Ep C"), new Song("Track D")];\nfor (const item of playlist) {\n  item.play();\n}\n`,
      `🎵 Track A\n📺 Clip B\n🎙️  Ep C\n🎵 Track D`),
    step(3, 4, 'Add a new media type — no other code changes',
      "Add `LiveStream`. The playlist loop doesn't change a bit.",
      `class Song {\n  constructor(n) { this.n = n; }\n  play() { console.log("🎵", this.n); }\n}\nclass Video {\n  constructor(n) { this.n = n; }\n  play() { console.log("📺", this.n); }\n}\nclass LiveStream {\n  constructor(n) { this.n = n; }\n  play() { console.log("🔴 LIVE:", this.n); }\n}\n\nconst playlist = [new Song("A"), new LiveStream("Big match"), new Video("B")];\nfor (const item of playlist) {\n  item.play();\n}\n`,
      `🎵 A\n🔴 LIVE: Big match\n📺 B`),
    step(4, 4, 'Inheritance + polymorphism',
      "All three could extend a common `Media` base — both worlds combined.",
      `class Media {\n  constructor(name) { this.name = name; }\n  play() { console.log("Playing", this.name); }\n}\n\nclass Song extends Media {\n  play() { console.log("🎵", this.name); }\n}\nclass Video extends Media {\n  play() { console.log("📺", this.name); }\n}\n\nfor (const m of [new Song("Track A"), new Video("Clip B"), new Media("Mystery file")]) {\n  m.play();\n}\n`,
      `🎵 Track A\n📺 Clip B\nPlaying Mystery file`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 6 — Composition
// ════════════════════════════════════════════════════════════════════

const m6l1 = lesson(
  'has-a-vs-is-a',
  'Has-a vs Is-a',
  `# 🧩 Composition — has-a, not is-a

Inheritance says \`Dog\` **is-a** \`Animal\`. **Composition** says \`Car\` **has-a** \`Engine\`. Both are useful, but they're for different relationships.

| Question | Use… |
|---|---|
| "X is a kind of Y" | inheritance (\`class X extends Y\`) |
| "X has a Y inside it" | composition (Y stored as a property of X) |

A Car *isn't* an Engine — it *contains* one. The engine can even be swapped out (replace petrol with electric) without re-designing the whole Car.

Composition is often **more flexible** than inheritance. The advice "prefer composition over inheritance" is a real coding rule. 💡
`,
  "Has-a not is-a 🧩. Car HAS-A Engine. Dog IS-A Animal. Composition keeps parts swappable; inheritance is for true family ties.",
  [
    step(1, 4, 'An Engine class',
      "Engine knows its horsepower.",
      `class Engine {\n  constructor(hp) {\n    this.horsepower = hp;\n  }\n}\n\nconst e = new Engine(200);\nconsole.log(e.horsepower);\n`,
      `200`),
    step(2, 4, 'A Car HAS an Engine',
      "Car stores an Engine object as a property.",
      `class Engine {\n  constructor(hp) { this.horsepower = hp; }\n}\n\nclass Car {\n  constructor(name, engine) {\n    this.name = name;\n    this.engine = engine;       // composition!\n  }\n}\n\nconst myCar = new Car("Mini", new Engine(150));\nconsole.log(myCar.name, "—", myCar.engine.horsepower, "HP");\n`,
      `Mini — 150 HP`),
    step(3, 4, 'Method that uses the contained part',
      "A Car method that asks its engine for power.",
      `class Engine {\n  constructor(hp) { this.horsepower = hp; }\n}\nclass Car {\n  constructor(name, engine) {\n    this.name = name;\n    this.engine = engine;\n  }\n  describe() {\n    return this.name + " with " + this.engine.horsepower + " HP";\n  }\n}\n\nconsole.log(new Car("Mini", new Engine(150)).describe());\n`,
      `Mini with 150 HP`),
    step(4, 4, 'Swap the engine!',
      "Composition's superpower: replace a part without rebuilding the whole.",
      `class Engine {\n  constructor(hp, kind = "petrol") {\n    this.horsepower = hp;\n    this.kind = kind;\n  }\n}\nclass Car {\n  constructor(name, engine) {\n    this.name = name;\n    this.engine = engine;\n  }\n}\n\nconst myCar = new Car("Mini", new Engine(150, "petrol"));\nmyCar.engine = new Engine(250, "electric");   // 🔋 upgrade!\nconsole.log(myCar.engine.kind, myCar.engine.horsepower);\n`,
      `electric 250`),
  ]
);

const m6l2 = lesson(
  'composing-complex',
  'Composing complex objects — a Computer',
  `# 💻 Build a Computer from parts

A computer isn't just one thing — it's a CPU, RAM, a Disk, all working together. **Composition** is the natural way to model it: a \`Computer\` HAS a CPU, HAS RAM, HAS a Disk.

This is exactly how object code in real apps grows: small focused classes plugged together. Each part can be developed, tested, and improved on its own.
`,
  "A computer 💻 HAS a CPU, RAM and Disk — natural composition. Small classes plugged together, each easy to change on its own.",
  [
    step(1, 4, 'Three small classes',
      "CPU, RAM, Disk — each knows one thing.",
      `class CPU {\n  constructor(ghz) { this.ghz = ghz; }\n}\nclass RAM {\n  constructor(gb) { this.gb = gb; }\n}\nclass Disk {\n  constructor(gb) { this.gb = gb; }\n}\n\nconsole.log(new CPU(3.2).ghz, new RAM(16).gb, new Disk(512).gb);\n`,
      `3.2 16 512`),
    step(2, 4, 'A Computer holds them all',
      "Computer composes CPU + RAM + Disk.",
      `class CPU {\n  constructor(ghz) { this.ghz = ghz; }\n}\nclass RAM {\n  constructor(gb) { this.gb = gb; }\n}\nclass Disk {\n  constructor(gb) { this.gb = gb; }\n}\n\nclass Computer {\n  constructor(cpu, ram, disk) {\n    this.cpu = cpu; this.ram = ram; this.disk = disk;\n  }\n}\n\nconst pc = new Computer(new CPU(3.2), new RAM(16), new Disk(512));\nconsole.log(pc.cpu.ghz, pc.ram.gb, pc.disk.gb);\n`,
      `3.2 16 512`),
    step(3, 4, 'A method that uses all parts',
      "`describe()` builds a string from all the parts.",
      `class CPU {\n  constructor(ghz) { this.ghz = ghz; }\n}\nclass RAM {\n  constructor(gb) { this.gb = gb; }\n}\nclass Disk {\n  constructor(gb) { this.gb = gb; }\n}\n\nclass Computer {\n  constructor(cpu, ram, disk) {\n    this.cpu = cpu; this.ram = ram; this.disk = disk;\n  }\n  describe() {\n    return \`\${this.cpu.ghz}GHz, \${this.ram.gb}GB RAM, \${this.disk.gb}GB disk\`;\n  }\n}\n\nconsole.log(new Computer(new CPU(3.2), new RAM(16), new Disk(512)).describe());\n`,
      `3.2GHz, 16GB RAM, 512GB disk`),
    step(4, 4, 'Build two configs from the same parts',
      "Same classes, different configurations. That's the power of composition.",
      `class CPU {\n  constructor(ghz) { this.ghz = ghz; }\n}\nclass RAM {\n  constructor(gb) { this.gb = gb; }\n}\nclass Disk {\n  constructor(gb) { this.gb = gb; }\n}\nclass Computer {\n  constructor(cpu, ram, disk) {\n    this.cpu = cpu; this.ram = ram; this.disk = disk;\n  }\n  describe() {\n    return \`\${this.cpu.ghz}GHz / \${this.ram.gb}GB / \${this.disk.gb}GB\`;\n  }\n}\n\nconst budget = new Computer(new CPU(2.5), new RAM(8), new Disk(256));\nconst gaming = new Computer(new CPU(4.5), new RAM(32), new Disk(2048));\nconsole.log(budget.describe());\nconsole.log(gaming.describe());\n`,
      `2.5GHz / 8GB / 256GB\n4.5GHz / 32GB / 2048GB`),
  ]
);

const m6l3 = lesson(
  'school-example',
  'A School example — composition all the way down',
  `# 🏫 A School example

A \`School\` HAS classrooms. A \`Classroom\` HAS students. A \`Student\` HAS a name and a grade. Composition all the way down!

Real apps work this way: small classes glued together by larger classes. Each level adds a bit of behaviour — a Student knows its own grade, a Classroom can compute its average, a School can count all students across every classroom.
`,
  "A School 🏫 HAS Classrooms HAS Students — composition all the way down. Each class does its own small job, the bigger ones glue them.",
  [
    step(1, 4, 'Student class',
      "Student with name and grade.",
      `class Student {\n  constructor(name, grade) {\n    this.name = name;\n    this.grade = grade;\n  }\n}\n\nconst s = new Student("Sam", 88);\nconsole.log(s.name, s.grade);\n`,
      `Sam 88`),
    step(2, 4, 'Classroom holds students',
      "Classroom has an array of Students.",
      `class Student {\n  constructor(name, grade) {\n    this.name = name;\n    this.grade = grade;\n  }\n}\n\nclass Classroom {\n  constructor(room) {\n    this.room = room;\n    this.students = [];\n  }\n  add(student) {\n    this.students.push(student);\n  }\n}\n\nconst c = new Classroom("A-101");\nc.add(new Student("Sam", 88));\nc.add(new Student("Lila", 92));\nconsole.log(c.room, "has", c.students.length, "students");\n`,
      `A-101 has 2 students`),
    step(3, 4, 'School holds classrooms',
      "School with an array of Classroom objects.",
      `class Student {\n  constructor(n, g) { this.name = n; this.grade = g; }\n}\nclass Classroom {\n  constructor(r) { this.room = r; this.students = []; }\n  add(s) { this.students.push(s); }\n}\nclass School {\n  constructor(name) { this.name = name; this.classrooms = []; }\n  add(c) { this.classrooms.push(c); }\n}\n\nconst sch = new School("Applity Academy");\nconst c1 = new Classroom("A-101"); c1.add(new Student("Sam", 88));\nconst c2 = new Classroom("B-202"); c2.add(new Student("Lila", 92)); c2.add(new Student("Theo", 75));\nsch.add(c1); sch.add(c2);\nconsole.log(sch.name, "—", sch.classrooms.length, "classrooms");\n`,
      `Applity Academy — 2 classrooms`),
    step(4, 4, 'Count all students across the whole school',
      "Method on School that loops through classrooms and totals students.",
      `class Student {\n  constructor(n, g) { this.name = n; this.grade = g; }\n}\nclass Classroom {\n  constructor(r) { this.room = r; this.students = []; }\n  add(s) { this.students.push(s); }\n}\nclass School {\n  constructor(name) { this.name = name; this.classrooms = []; }\n  add(c) { this.classrooms.push(c); }\n  totalStudents() {\n    return this.classrooms.reduce((sum, c) => sum + c.students.length, 0);\n  }\n}\n\nconst sch = new School("Applity Academy");\nfor (const room of ["A-101", "B-202", "C-303"]) {\n  const c = new Classroom(room);\n  for (const n of ["Sam", "Lila", "Theo"]) c.add(new Student(n, 90));\n  sch.add(c);\n}\nconsole.log("Total students:", sch.totalStudents());\n`,
      `Total students: 9`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Assemble the course
// ════════════════════════════════════════════════════════════════════

const course = {
  slug: 'js-object-oriented',
  title: 'JavaScript: Object-Oriented Programming',
  description:
    "Learn the four pillars of OOP in JavaScript — classes & objects, encapsulation, inheritance, polymorphism — plus composition. Every concept is tied to something you already know: cookie cutters, dogs, bank accounts, cars and engines, media players, schools and classrooms.",
  language: 'javascript',
  lockLessons: false,
  isPublished: true,
  sortOrder: 22,
  minAge: 12,
  modules: [
    module_('classes-and-objects', 'Module 1: Classes & Objects',
      "🍪 The blueprint idea. A class describes the shape; objects are the real things made from it. Cookie cutters, dogs, bank accounts.",
      [m1l1, m1l2, m1l3]),
    module_('attributes-and-methods', 'Module 2: Attributes & Methods',
      "🎬 Properties = what an object KNOWS. Methods = what it can DO. Build a BankAccount with deposit and withdraw.",
      [m2l1, m2l2, m2l3]),
    module_('encapsulation', 'Module 3: Encapsulation',
      '🚗 Hide the internals. Use `#privateFields` and getters/setters to protect the data. A Temperature class that refuses values below absolute zero.',
      [m3l1, m3l2, m3l3]),
    module_('inheritance', 'Module 4: Inheritance',
      '🧬 Family trees for classes. Dog IS-A Animal; ElectricCar IS-A Car IS-A Vehicle. `super(...)` chains parent setup.',
      [m4l1, m4l2, m4l3]),
    module_('polymorphism', 'Module 5: Polymorphism',
      "🎭 Same method call, different behaviour. Mixed shape array calling .area(); a media player that plays songs, videos and podcasts.",
      [m5l1, m5l2, m5l3]),
    module_('composition', 'Module 6: Composition',
      '🧩 Has-a, not is-a. Car HAS-A Engine, Computer HAS-A CPU+RAM+Disk, School HAS classrooms with students. Often more flexible than inheritance.',
      [m6l1, m6l2, m6l3]),
  ].map((m, i) => ({ ...m, sortOrder: i + 1 })),
};

writeFileSync(OUT, JSON.stringify(course, null, 2) + '\n');
const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
const stepCount   = course.modules.reduce((s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0);
console.log(`✏️  Wrote ${OUT}`);
console.log(`    ${course.modules.length} modules · ${lessonCount} lessons · ${stepCount} steps`);
