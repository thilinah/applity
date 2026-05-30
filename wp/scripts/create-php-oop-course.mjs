#!/usr/bin/env node
/**
 * Generate the "PHP: Object-Oriented Programming" course JSON.
 *
 * Mirrors the Python OOP course step-for-step but uses idiomatic modern
 * PHP 8+ (constructor promotion, typed properties, readonly, abstract,
 * true private/protected/public, __toString).
 *
 * 6 modules × 3 lessons × 4 steps = 72 hands-on PHP steps.
 *
 * Run:   node wp/scripts/create-php-oop-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'php-object-oriented.json');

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
      `class Cookie {}\n\necho "Cookie class defined!";\n`,
      `Cookie class defined!`),
    step(2, 4, 'Make a cookie object',
      "Use `new` to create an object. `get_class($obj)` gives you the class name.",
      `class Cookie {}\n\n$firstCookie = new Cookie();\necho get_class($firstCookie);\n`,
      `Cookie`),
    step(3, 4, 'Make many cookies',
      "Make 3 separate cookie objects in an array. `count()` tells you how many.",
      `class Cookie {}\n\n$cookies = [new Cookie(), new Cookie(), new Cookie()];\necho count($cookies);\n`,
      `3`),
    step(4, 4, 'Each one is its own thing',
      "Compare two cookies with `===`. They came from the same blueprint but they're separate objects.",
      `class Cookie {}\n\n$a = new Cookie();\n$b = new Cookie();\necho $a === $b ? "true" : "false";\n`,
      `false`),
  ]
);

const m1l2 = lesson(
  'init-and-attributes',
  'Give objects state with __construct',
  `# ✨ \`__construct\` — the setup function

An empty class isn't very useful. We want each cookie to **remember its flavour**, each dog to **know its name**.

When you make an object with \`new\`, PHP calls the class's special \`__construct\` method. That's where you set up the object's starting **properties** (its data).

PHP 8 has a cool shortcut called **constructor property promotion**:

\`\`\`php
class Cookie {
    public function __construct(public string $flavour) {}
}
\`\`\`

That \`public string $flavour\` in the constructor parameters declares a property AND assigns it in one go. Tidy!

Inside methods, \`$this\` is *"this specific object I'm working on"* — \`$this->flavour\` reads the flavour of this exact cookie.
`,
  "`__construct` runs when you use `new` ✨. With PHP 8 constructor promotion, one line declares AND assigns the property.",
  [
    step(1, 4, 'Add a constructor for flavour',
      "Use PHP 8 constructor promotion: declare `public string $flavour` right in the constructor signature.",
      `class Cookie {\n    public function __construct(public string $flavour) {}\n}\n\n$choc = new Cookie("chocolate chip");\necho $choc->flavour;\n`,
      `chocolate chip`),
    step(2, 4, 'Two different cookies',
      "Make two cookies with different flavours. Print both on their own lines.",
      `class Cookie {\n    public function __construct(public string $flavour) {}\n}\n\n$choc = new Cookie("chocolate chip");\n$oat  = new Cookie("oatmeal raisin");\necho $choc->flavour, "\\n";\necho $oat->flavour;\n`,
      `chocolate chip\noatmeal raisin`),
    step(3, 4, 'Many cookies, many flavours',
      "Build a tray of 3 cookies with different flavours. Print each one's flavour using a loop.",
      `class Cookie {\n    public function __construct(public string $flavour) {}\n}\n\n$tray = [new Cookie("choc"), new Cookie("oat"), new Cookie("sugar")];\nforeach ($tray as $c) {\n    echo $c->flavour, "\\n";\n}\n`,
      `choc\noat\nsugar\n`),
    step(4, 4, 'Two properties',
      "Cookies have a flavour AND a size. Promote both.",
      `class Cookie {\n    public function __construct(\n        public string $flavour,\n        public string $size\n    ) {}\n}\n\n$c = new Cookie("choc", "large");\necho $c->flavour, " ", $c->size;\n`,
      `choc large`),
  ]
);

const m1l3 = lesson(
  'first-real-class-dog',
  'A first real class — Dog',
  `# 🐕 First real class: Dog

Let's leave the cookies behind and build something more interesting: a \`Dog\` class. Every dog has a **name** and an **age**. Different dogs are different objects with the same properties.

This is the shape of *every* class you'll write for the rest of your life: a \`__construct\` that sets up properties, plus useful things you can do with them (those come next module).
`,
  "Time for a real class 🐕! A Dog has a name and an age — those are its properties. Each dog you make is a separate object.",
  [
    step(1, 4, 'Define the Dog class',
      "Use constructor promotion for `$name` and `$age`.",
      `class Dog {\n    public function __construct(\n        public string $name,\n        public int $age\n    ) {}\n}\n\n$rex = new Dog("Rex", 4);\necho $rex->name, " is ", $rex->age;\n`,
      `Rex is 4`),
    step(2, 4, 'Two different dogs',
      "Make Rex (4) and Bella (2). Print each on its own line.",
      `class Dog {\n    public function __construct(public string $name, public int $age) {}\n}\n\n$rex = new Dog("Rex", 4);\n$bella = new Dog("Bella", 2);\necho $rex->name, " ", $rex->age, "\\n";\necho $bella->name, " ", $bella->age;\n`,
      `Rex 4\nBella 2`),
    step(3, 4, 'Loop through an array of dogs',
      "Build a kennel array with 3 dogs and print each name.",
      `class Dog {\n    public function __construct(public string $name, public int $age) {}\n}\n\n$kennel = [new Dog("Rex", 4), new Dog("Bella", 2), new Dog("Milo", 7)];\nforeach ($kennel as $d) {\n    echo $d->name, "\\n";\n}\n`,
      `Rex\nBella\nMilo\n`),
    step(4, 4, 'Use the property in a calculation',
      "Dog years ≈ human years × 7. Print Rex's age in dog years.",
      `class Dog {\n    public function __construct(public string $name, public int $age) {}\n}\n\n$rex = new Dog("Rex", 4);\necho $rex->name, " is ", $rex->age * 7, " in dog years";\n`,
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

In code, a method is just a function defined inside the class. Inside a method, \`$this\` refers to the object the method was called on — that's how the method knows *which* object it's working on.

A Dog can:
- 🗣️ \`bark()\`
- 🐾 \`fetch($toy)\`
- 😴 \`sleep()\`

The \`bark\` method needs to know which dog is barking — that's why we use \`$this\`.
`,
  "Properties = what an object KNOWS. Methods = what it can DO 🎬. Inside a method, `$this` means 'the object I was called on'.",
  [
    step(1, 4, 'Add a bark() method',
      "A method called `bark` that prints 'Woof!'.",
      `class Dog {\n    public function __construct(public string $name) {}\n    public function bark(): void {\n        echo "Woof!";\n    }\n}\n\n$rex = new Dog("Rex");\n$rex->bark();\n`,
      `Woof!`),
    step(2, 4, 'Use $this->name inside the method',
      "Make `bark` print the dog's own name.",
      `class Dog {\n    public function __construct(public string $name) {}\n    public function bark(): void {\n        echo $this->name . " says: Woof!";\n    }\n}\n\n$rex = new Dog("Rex");\n$rex->bark();\n`,
      `Rex says: Woof!`),
    step(3, 4, 'Different dogs, different barks',
      "Same method, different objects — each prints its OWN name.",
      `class Dog {\n    public function __construct(public string $name) {}\n    public function bark(): void {\n        echo $this->name . " says: Woof!\\n";\n    }\n}\n\nforeach (["Rex", "Bella", "Milo"] as $name) {\n    (new Dog($name))->bark();\n}\n`,
      `Rex says: Woof!\nBella says: Woof!\nMilo says: Woof!\n`),
    step(4, 4, 'Method with a parameter',
      "Add `fetch($toy)` — uses `$this` AND the toy.",
      `class Dog {\n    public function __construct(public string $name) {}\n    public function fetch(string $toy): void {\n        echo $this->name . " runs after the " . $toy;\n    }\n}\n\n$rex = new Dog("Rex");\n$rex->fetch("ball");\n`,
      `Rex runs after the ball`),
  ]
);

const m2l2 = lesson(
  'methods-change-state',
  'Methods that change the object',
  `# 🔄 Methods can change the object

Most methods don't just print things — they **update the object's state**. Think of:

- 📥 \`$account->deposit(50)\` — changes the balance.
- 🎮 \`$player->gainXp(20)\` — changes the XP property.
- 🍪 \`$cookie->eat()\` — flags it as eaten.

Inside the method we just do \`$this->property = something\` to change it. The change sticks because each object remembers its own state.
`,
  "Methods can CHANGE the object's data 🔄: `$this->x = something`. That's how a dog earns treats or a player gains XP.",
  [
    step(1, 4, 'A counter property',
      "Add a `$treats` property starting at 0, and a `giveTreat()` method that adds 1.",
      `class Dog {\n    public int $treats = 0;\n    public function __construct(public string $name) {}\n    public function giveTreat(): void {\n        $this->treats++;\n    }\n}\n\n$rex = new Dog("Rex");\n$rex->giveTreat();\necho $rex->treats;\n`,
      `1`),
    step(2, 4, 'Call it several times',
      "Give Rex 3 treats. Print the total.",
      `class Dog {\n    public int $treats = 0;\n    public function __construct(public string $name) {}\n    public function giveTreat(): void { $this->treats++; }\n}\n\n$rex = new Dog("Rex");\n$rex->giveTreat();\n$rex->giveTreat();\n$rex->giveTreat();\necho $rex->name, " has ", $rex->treats, " treats";\n`,
      `Rex has 3 treats`),
    step(3, 4, 'A method that returns a boolean',
      "`isHappy()` returns true if treats > 0.",
      `class Dog {\n    public int $treats = 0;\n    public function __construct(public string $name) {}\n    public function giveTreat(): void { $this->treats++; }\n    public function isHappy(): bool {\n        return $this->treats > 0;\n    }\n}\n\n$rex = new Dog("Rex");\necho $rex->isHappy() ? "true" : "false";\necho "\\n";\n$rex->giveTreat();\necho $rex->isHappy() ? "true" : "false";\n`,
      `false\ntrue`),
    step(4, 4, 'Two dogs, independent state',
      "Give Rex 2 treats, Bella 5. Each has its own count.",
      `class Dog {\n    public int $treats = 0;\n    public function __construct(public string $name) {}\n    public function giveTreat(): void { $this->treats++; }\n}\n\n$rex = new Dog("Rex");\n$bella = new Dog("Bella");\nfor ($i = 0; $i < 2; $i++) $rex->giveTreat();\nfor ($i = 0; $i < 5; $i++) $bella->giveTreat();\necho $rex->treats, " ", $bella->treats;\n`,
      `2 5`),
  ]
);

const m2l3 = lesson(
  'bank-account',
  'A real example — BankAccount',
  `# 💳 BankAccount

Let's apply everything: build a small \`BankAccount\` class with:

- A property \`$balance\` (starts at 0).
- A method \`deposit($amount)\` — adds to balance.
- A method \`withdraw($amount)\` — subtracts, but only if there's enough.

A BankAccount is just an object that **knows** its balance and **can** deposit / withdraw. This pattern is used in every banking app you've ever opened.
`,
  "Time for a real example — BankAccount 💳. State = balance; methods = deposit / withdraw. Same pattern every banking app uses.",
  [
    step(1, 4, 'Create the class',
      "BankAccount with a `$balance` starting at 0.",
      `class BankAccount {\n    public int $balance = 0;\n}\n\n$acct = new BankAccount();\necho $acct->balance;\n`,
      `0`),
    step(2, 4, 'Add deposit()',
      "Method to deposit money — adds to balance.",
      `class BankAccount {\n    public int $balance = 0;\n    public function deposit(int $amount): void {\n        $this->balance += $amount;\n    }\n}\n\n$acct = new BankAccount();\n$acct->deposit(50);\n$acct->deposit(30);\necho $acct->balance;\n`,
      `80`),
    step(3, 4, 'Add withdraw() with a check',
      "Withdraw only if enough money — otherwise print 'Insufficient funds' and don't change the balance.",
      `class BankAccount {\n    public int $balance = 0;\n    public function deposit(int $a): void { $this->balance += $a; }\n    public function withdraw(int $a): void {\n        if ($a > $this->balance) {\n            echo "Insufficient funds\\n";\n            return;\n        }\n        $this->balance -= $a;\n    }\n}\n\n$acct = new BankAccount();\n$acct->deposit(100);\n$acct->withdraw(40);\necho $acct->balance, "\\n";\n$acct->withdraw(200);\necho $acct->balance;\n`,
      `60\nInsufficient funds\n60`),
    step(4, 4, 'Transaction history',
      "Add a `$history` array. Every deposit and withdraw appends a record.",
      `class BankAccount {\n    public int $balance = 0;\n    public array $history = [];\n    public function deposit(int $a): void {\n        $this->balance += $a;\n        $this->history[] = ["deposit", $a];\n    }\n    public function withdraw(int $a): void {\n        if ($a > $this->balance) return;\n        $this->balance -= $a;\n        $this->history[] = ["withdraw", $a];\n    }\n}\n\n$acct = new BankAccount();\n$acct->deposit(100);\n$acct->withdraw(30);\n$acct->deposit(50);\necho $acct->balance, "\\n";\necho json_encode($acct->history);\n`,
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

PHP has **real** privacy with three keywords:

- \`public\` — anyone can touch it.
- \`protected\` — only this class and its children.
- \`private\` — only this class.

\`\`\`php
class BankAccount {
    private int $balance = 0;          // outside code CAN'T touch this
    public function deposit(int $a): void { $this->balance += $a; }
    public function getBalance(): int { return $this->balance; }
}
\`\`\`

Why does it matter? Because if someone writes \`$account->balance = -9999\`, your withdraw checks are bypassed and your bank is broken!
`,
  "Encapsulation = hide the internals 🚗. Like a car: you touch the steering wheel, not the engine. `private` in PHP enforces it for real.",
  [
    step(1, 4, 'The danger of public state',
      "When `$balance` is public, anyone can break the rules.",
      `class BankAccount {\n    public int $balance = 0;\n}\n\n$acct = new BankAccount();\n$acct->balance = -9999;     // 😱 nothing stops this!\necho $acct->balance;\n`,
      `-9999`),
    step(2, 4, 'Make balance truly private',
      "Use the `private` keyword and add a `getBalance()` method.",
      `class BankAccount {\n    private int $balance = 0;\n    public function deposit(int $a): void { $this->balance += $a; }\n    public function getBalance(): int { return $this->balance; }\n}\n\n$acct = new BankAccount();\n$acct->deposit(100);\necho $acct->getBalance();\n`,
      `100`),
    step(3, 4, 'A setter with validation',
      "Want to set the balance? Use a method that REJECTS negatives.",
      `class BankAccount {\n    private int $balance = 0;\n    public function setBalance(int $amount): void {\n        if ($amount < 0) {\n            echo "Balance can't be negative!\\n";\n            return;\n        }\n        $this->balance = $amount;\n    }\n    public function getBalance(): int { return $this->balance; }\n}\n\n$acct = new BankAccount();\n$acct->setBalance(50);\n$acct->setBalance(-100);\necho $acct->getBalance();\n`,
      `Balance can't be negative!\n50`),
    step(4, 4, 'Method-only API',
      "Force every change to go through deposit/withdraw — no direct access. The balance stays safe.",
      `class BankAccount {\n    private int $balance = 0;\n    public function deposit(int $a): void {\n        if ($a < 0) return;\n        $this->balance += $a;\n    }\n    public function withdraw(int $a): void {\n        if ($a < 0 || $a > $this->balance) return;\n        $this->balance -= $a;\n    }\n    public function getBalance(): int { return $this->balance; }\n}\n\n$acct = new BankAccount();\n$acct->deposit(100);\n$acct->withdraw(-50);        // rejected\necho $acct->getBalance();\n`,
      `100`),
  ]
);

const m3l2 = lesson(
  'properties',
  'Getters and setters — the PHP way',
  `# ✨ Getters and setters in PHP

PHP doesn't have a built-in \`@property\` decorator like Python or \`get/set\` syntax like JS. Instead, the standard pattern is:

- Keep the data \`private\`.
- Expose it via plain methods named \`getX()\` and \`setX(...)\`.

That gives you full control: every read and write goes through code you wrote, so you can validate, log, or compute on the fly.

For *truly* immutable properties, PHP 8.1 added \`readonly\`:

\`\`\`php
class Point {
    public function __construct(
        public readonly int $x,
        public readonly int $y,
    ) {}
}
\`\`\`

A \`readonly\` property can be set once in the constructor and never again.
`,
  "PHP getters/setters ✨: keep the data `private`, expose `getX()` / `setX()` methods. Use `readonly` for properties that should never change.",
  [
    step(1, 4, 'A read-only getter',
      "Keep `$balance` private; expose it via `getBalance()`.",
      `class BankAccount {\n    private int $balance = 0;\n    public function deposit(int $a): void { $this->balance += $a; }\n\n    public function getBalance(): int {\n        return $this->balance;\n    }\n}\n\n$acct = new BankAccount();\n$acct->deposit(75);\necho $acct->getBalance();\n`,
      `75`),
    step(2, 4, 'A setter with validation',
      "Add `setBalance($value)` that rejects negative values.",
      `class BankAccount {\n    private int $balance = 0;\n\n    public function getBalance(): int { return $this->balance; }\n\n    public function setBalance(int $value): void {\n        if ($value < 0) {\n            echo "Rejected\\n";\n            return;\n        }\n        $this->balance = $value;\n    }\n}\n\n$acct = new BankAccount();\n$acct->setBalance(50);    // works\n$acct->setBalance(-10);   // rejected\necho $acct->getBalance();\n`,
      `Rejected\n50`),
    step(3, 4, 'A computed getter',
      "`getFullName()` is computed from first + last each time it's called.",
      `class Person {\n    public function __construct(\n        public string $first,\n        public string $last,\n    ) {}\n\n    public function getFullName(): string {\n        return $this->first . " " . $this->last;\n    }\n}\n\n$p = new Person("Sam", "Lee");\necho $p->getFullName(), "\\n";\n$p->last = "Park";\necho $p->getFullName();\n`,
      `Sam Lee\nSam Park`),
    step(4, 4, 'A readonly property',
      "Make `$radius` truly immutable with PHP 8.1 `readonly`.",
      `class Circle {\n    public function __construct(public readonly float $radius) {}\n\n    public function getArea(): float {\n        return 3.14159 * $this->radius * $this->radius;\n    }\n}\n\n$c = new Circle(5);\necho number_format($c->getArea(), 2);\n`,
      `78.54`),
  ]
);

const m3l3 = lesson(
  'temperature-class',
  'Putting it all together — Temperature',
  `# 🌡️ Temperature class — encapsulation in action

A Temperature should never go below absolute zero (-273.15 °C). Also, the user might want to read or set it in Celsius **or** Fahrenheit — but we only store ONE value internally to keep things consistent.

This is *the* classic encapsulation example:

- Store \`$celsius\` privately.
- Methods \`getCelsius()\` / \`setCelsius()\` read/write with validation.
- Methods \`getFahrenheit()\` / \`setFahrenheit()\` are *computed* from \`$celsius\`.

Set in Fahrenheit, read in Celsius — magic!
`,
  "Encapsulation in action 🌡️: keep ONE value internally, expose Celsius AND Fahrenheit through methods. No way to set a temperature below absolute zero.",
  [
    step(1, 4, 'The Temperature shell',
      "Store `$celsius` privately; expose it via a getter.",
      `class Temperature {\n    public function __construct(private float $celsius) {}\n\n    public function getCelsius(): float {\n        return $this->celsius;\n    }\n}\n\n$t = new Temperature(25);\necho $t->getCelsius();\n`,
      `25`),
    step(2, 4, 'Validate the setter',
      "Setter rejects anything below -273.15 (absolute zero).",
      `class Temperature {\n    public function __construct(private float $celsius) {}\n\n    public function getCelsius(): float { return $this->celsius; }\n\n    public function setCelsius(float $value): void {\n        if ($value < -273.15) {\n            echo "Below absolute zero — rejected\\n";\n            return;\n        }\n        $this->celsius = $value;\n    }\n}\n\n$t = new Temperature(25);\n$t->setCelsius(100);\n$t->setCelsius(-500);   // rejected\necho $t->getCelsius();\n`,
      `Below absolute zero — rejected\n100`),
    step(3, 4, 'Computed Fahrenheit',
      "`getFahrenheit()` derives from `$celsius`.",
      `class Temperature {\n    public function __construct(private float $celsius) {}\n\n    public function getCelsius(): float { return $this->celsius; }\n\n    public function getFahrenheit(): float {\n        return $this->celsius * 9 / 5 + 32;\n    }\n}\n\n$t = new Temperature(100);\necho $t->getFahrenheit();\n`,
      `212`),
    step(4, 4, 'Set via Fahrenheit, read via Celsius',
      "Add `setFahrenheit($f)` that converts to °C and stores it.",
      `class Temperature {\n    public function __construct(private float $celsius) {}\n\n    public function getCelsius(): float { return $this->celsius; }\n    public function setCelsius(float $v): void {\n        if ($v < -273.15) return;\n        $this->celsius = $v;\n    }\n\n    public function getFahrenheit(): float {\n        return $this->celsius * 9 / 5 + 32;\n    }\n    public function setFahrenheit(float $f): void {\n        $this->setCelsius(($f - 32) * 5 / 9);\n    }\n}\n\n$t = new Temperature(0);\n$t->setFahrenheit(212);\necho $t->getCelsius();\n`,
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

\`\`\`php
class Animal {                  // parent
    public function eat(): void { echo "munch"; }
}

class Dog extends Animal {}     // child — gets eat() automatically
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
      `class Animal {\n    public function eat(): void {\n        echo "munch munch";\n    }\n}\n\n$a = new Animal();\n$a->eat();\n`,
      `munch munch`),
    step(2, 4, 'Child class — Dog inherits',
      "Dog extends Animal. It can eat() without writing the method itself.",
      `class Animal {\n    public function eat(): void { echo "munch munch"; }\n}\n\nclass Dog extends Animal {}\n\n$rex = new Dog();\n$rex->eat();\n`,
      `munch munch`),
    step(3, 4, 'Add Dog-specific behaviour',
      "Add a `bark()` method to Dog. Cat won't have it.",
      `class Animal {\n    public function eat(): void { echo "munch\\n"; }\n}\n\nclass Dog extends Animal {\n    public function bark(): void { echo "Woof!\\n"; }\n}\n\nclass Cat extends Animal {}\n\n(new Dog())->eat();\n(new Dog())->bark();\n(new Cat())->eat();\n`,
      `munch\nWoof!\nmunch\n`),
    step(4, 4, 'instanceof check',
      "PHP lets you ask 'is this object a Dog?' or 'is this object an Animal?'.",
      `class Animal {}\nclass Dog extends Animal {}\n\n$rex = new Dog();\necho $rex instanceof Dog ? "true" : "false";\necho "\\n";\necho $rex instanceof Animal ? "true" : "false";\n`,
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
      `class Animal {\n    public function speak(): string {\n        return "some animal sound";\n    }\n}\n\necho (new Animal())->speak();\n`,
      `some animal sound`),
    step(2, 4, 'Dog overrides speak()',
      "Dog defines its own `speak` — PHP uses Dog's version when you call it on a Dog.",
      `class Animal {\n    public function speak(): string { return "some animal sound"; }\n}\n\nclass Dog extends Animal {\n    public function speak(): string { return "Woof!"; }\n}\n\necho (new Animal())->speak(), "\\n";\necho (new Dog())->speak();\n`,
      `some animal sound\nWoof!`),
    step(3, 4, 'Cat overrides too',
      "Two siblings, two different speak()s.",
      `class Animal {\n    public function speak(): string { return "some animal sound"; }\n}\nclass Dog extends Animal {\n    public function speak(): string { return "Woof!"; }\n}\nclass Cat extends Animal {\n    public function speak(): string { return "Meow!"; }\n}\n\nforeach ([new Animal(), new Dog(), new Cat()] as $a) {\n    echo $a->speak(), "\\n";\n}\n`,
      `some animal sound\nWoof!\nMeow!\n`),
    step(4, 4, 'Inherited properties too',
      "Properties work the same way. Animal has a `$name`; Dog inherits the constructor, adds bark.",
      `class Animal {\n    public function __construct(public string $name) {}\n}\n\nclass Dog extends Animal {\n    public function bark(): void {\n        echo $this->name . " says Woof!";\n    }\n}\n\n$rex = new Dog("Rex");\necho $rex->name, "\\n";\n$rex->bark();\n`,
      `Rex\nRex says Woof!`),
  ]
);

const m4l3 = lesson(
  'super-call',
  'parent:: — calling the parent',
  `# 🪜 \`parent::\` — let the parent do its job

Sometimes the child class wants to *add* extra setup on top of what the parent does — not replace it. In PHP you call the parent's version with \`parent::methodName(...)\`.

\`\`\`php
class Vehicle {
    public function __construct(public int $wheels) {}
}

class Car extends Vehicle {
    public function __construct(public string $fuel) {
        parent::__construct(4);     // let Vehicle set wheels=4
    }
}
\`\`\`

This is how real codebases stack behaviour: \`ElectricCar\` builds on \`Car\` which builds on \`Vehicle\`. Each level adds a little.
`,
  "`parent::method(...)` 🪜 calls the parent's version. In constructors, call `parent::__construct(...)` to let the parent set up first.",
  [
    step(1, 4, 'Vehicle parent',
      "Vehicle stores wheels (promoted property).",
      `class Vehicle {\n    public function __construct(public int $wheels) {}\n}\n\n$v = new Vehicle(2);\necho $v->wheels;\n`,
      `2`),
    step(2, 4, 'Car uses parent::__construct()',
      "Car calls Vehicle's constructor with wheels=4, then has its own `$fuel`.",
      `class Vehicle {\n    public function __construct(public int $wheels) {}\n}\n\nclass Car extends Vehicle {\n    public function __construct(public string $fuel) {\n        parent::__construct(4);\n    }\n}\n\n$c = new Car("petrol");\necho $c->wheels, " ", $c->fuel;\n`,
      `4 petrol`),
    step(3, 4, 'Override + call parent::',
      "Override a method but still use the parent's result via `parent::describe()`.",
      `class Animal {\n    public function describe(): string {\n        return "I am an animal";\n    }\n}\n\nclass Dog extends Animal {\n    public function describe(): string {\n        return parent::describe() . " (a dog)";\n    }\n}\n\necho (new Dog())->describe();\n`,
      `I am an animal (a dog)`),
    step(4, 4, 'Three-level chain',
      "ElectricCar extends Car extends Vehicle.",
      `class Vehicle {\n    public function __construct(public int $wheels) {}\n}\nclass Car extends Vehicle {\n    public function __construct(public string $fuel) {\n        parent::__construct(4);\n    }\n}\nclass ElectricCar extends Car {\n    public function __construct(public int $batteryKwh) {\n        parent::__construct("electric");\n    }\n}\n\n$tesla = new ElectricCar(75);\necho $tesla->wheels, " ", $tesla->fuel, " ", $tesla->batteryKwh;\n`,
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

Imagine an array of mixed shapes — circles, squares, triangles — and you want to print each one's area. With polymorphism, you don't care what each shape *is*. You just call \`->area()\` on each and the right code runs.

\`\`\`php
foreach ($shapes as $shape) {
    echo $shape->area();     // works for circles, squares, triangles…
}
\`\`\`

This is huge. You can add a new shape (Hexagon!) without changing any code that uses shapes — as long as it has an \`area()\` method, it slots straight in. That's the **open/closed principle** at work.
`,
  "Polymorphism 🎭: same method call works on many types. Loop over mixed shapes calling ->area() and each runs its own code. Magic!",
  [
    step(1, 4, 'Two shapes with area()',
      "Circle and Square — each has an `area()` method.",
      `class Circle {\n    public function __construct(public float $r) {}\n    public function area(): float { return round(3.14159 * $this->r * $this->r, 2); }\n}\n\nclass Square {\n    public function __construct(public int $side) {}\n    public function area(): int { return $this->side * $this->side; }\n}\n\necho (new Circle(5))->area(), "\\n";\necho (new Square(4))->area();\n`,
      `78.54\n16`),
    step(2, 4, 'Loop over a mixed array',
      "Call `->area()` on each. PHP figures out which class's method to use.",
      `class Circle {\n    public function __construct(public float $r) {}\n    public function area(): float { return round(3.14159 * $this->r * $this->r, 2); }\n}\nclass Square {\n    public function __construct(public int $side) {}\n    public function area(): int { return $this->side * $this->side; }\n}\n\n$shapes = [new Circle(2), new Square(3), new Circle(1)];\nforeach ($shapes as $s) {\n    echo $s->area(), "\\n";\n}\n`,
      `12.57\n9\n3.14\n`),
    step(3, 4, 'Add a new shape — it just works',
      "Drop in a Triangle. Nothing else changes.",
      `class Circle {\n    public function __construct(public float $r) {}\n    public function area(): float { return round(3.14159 * $this->r * $this->r, 2); }\n}\nclass Square {\n    public function __construct(public int $s) {}\n    public function area(): int { return $this->s * $this->s; }\n}\nclass Triangle {\n    public function __construct(public float $base, public float $height) {}\n    public function area(): float { return 0.5 * $this->base * $this->height; }\n}\n\n$shapes = [new Circle(2), new Square(3), new Triangle(4, 6)];\nforeach ($shapes as $s) {\n    echo $s->area(), "\\n";\n}\n`,
      `12.57\n9\n12\n`),
    step(4, 4, 'Total area of mixed shapes',
      "Sum all the areas with `array_reduce`.",
      `class Circle {\n    public function __construct(public float $r) {}\n    public function area(): float { return round(3.14159 * $this->r * $this->r, 2); }\n}\nclass Square {\n    public function __construct(public int $s) {}\n    public function area(): int { return $this->s * $this->s; }\n}\n\n$shapes = [new Circle(1), new Square(2), new Square(3), new Circle(2)];\n$total = array_reduce($shapes, fn($sum, $s) => $sum + $s->area(), 0);\necho number_format($total, 2);\n`,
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

In PHP you can check with \`method_exists($obj, 'quack')\` — or just call it and catch the error.

Real-world: a USB stick, a printer, and a webcam all have a "plug me in and I work" interface. Your computer doesn't care what they ARE, only that they can do the USB thing.
`,
  "Duck typing 🦆: don't ask the object's CLASS — just call the method. If it acts like a duck, it IS a duck (as far as your code cares).",
  [
    step(1, 4, 'Duck and Person both quack',
      "Totally unrelated classes — both define `quack()`. Call them both.",
      `class Duck {\n    public function quack(): string { return "Quack!"; }\n}\n\nclass PersonImitatingDuck {\n    public function quack(): string { return "I'm a duck, I guess?"; }\n}\n\nforeach ([new Duck(), new PersonImitatingDuck()] as $x) {\n    echo $x->quack(), "\\n";\n}\n`,
      `Quack!\nI'm a duck, I guess?\n`),
    step(2, 4, 'A function that takes anything quacky',
      "Don't check the type — just call `->quack()`. Duck typing in action.",
      `class Duck {\n    public function quack(): string { return "Quack!"; }\n}\nclass Frog {\n    public function quack(): string { return "Ribbit (pretending to quack)"; }\n}\n\nfunction makeItQuack($thing): string {\n    return $thing->quack();\n}\n\necho makeItQuack(new Duck()), "\\n";\necho makeItQuack(new Frog());\n`,
      `Quack!\nRibbit (pretending to quack)`),
    step(3, 4, "Check before calling — method_exists",
      "If you're not sure the object has the method, use `method_exists` first.",
      `class Duck {\n    public function quack(): string { return "Quack!"; }\n}\nclass Rock {}\n\nforeach ([new Duck(), new Rock()] as $x) {\n    if (method_exists($x, "quack")) {\n        echo $x->quack(), "\\n";\n    } else {\n        echo "can't quack\\n";\n    }\n}\n`,
      `Quack!\ncan't quack\n`),
    step(4, 4, 'try/catch — handle missing methods',
      "Just try, catch errors. PHP throws an `Error` when you call a non-existent method.",
      `class Duck {\n    public function quack(): string { return "Quack!"; }\n}\nclass Rock {}\n\nforeach ([new Duck(), new Rock()] as $x) {\n    try {\n        echo $x->quack(), "\\n";\n    } catch (Error $e) {\n        echo "nope\\n";\n    }\n}\n`,
      `Quack!\nnope\n`),
  ]
);

const m5l3 = lesson(
  'media-player',
  'Polymorphism in action — Media Player',
  `# 🎵 Media Player

Real-world polymorphism: a playlist app holds **songs, videos, podcasts** — all completely different inside but all playable. The user just clicks "play next" and the right thing happens.

This is the perfect job for polymorphism: every media item has a \`play()\` method that does its own thing. The playlist just loops and calls \`play()\` on each.
`,
  "Media player 🎵 — every kind of media (song, video, podcast) has its own `play()`. Playlist just loops and calls `->play()`. Add a new type — no other code changes!",
  [
    step(1, 4, 'Song, Video, Podcast',
      "Each class has a `play()` method that prints its own message.",
      `class Song {\n    public function __construct(public string $name) {}\n    public function play(): void { echo "🎵 Playing song: ", $this->name, "\\n"; }\n}\n\nclass Video {\n    public function __construct(public string $name) {}\n    public function play(): void { echo "📺 Playing video: ", $this->name, "\\n"; }\n}\n\nclass Podcast {\n    public function __construct(public string $name) {}\n    public function play(): void { echo "🎙️  Playing podcast: ", $this->name, "\\n"; }\n}\n\n(new Song("Espresso"))->play();\n(new Video("Cat falls off table"))->play();\n(new Podcast("Tech Talk"))->play();\n`,
      `🎵 Playing song: Espresso\n📺 Playing video: Cat falls off table\n🎙️  Playing podcast: Tech Talk\n`),
    step(2, 4, 'A mixed playlist',
      "Put them in one array and loop.",
      `class Song {\n    public function __construct(public string $n) {}\n    public function play(): void { echo "🎵 ", $this->n, "\\n"; }\n}\nclass Video {\n    public function __construct(public string $n) {}\n    public function play(): void { echo "📺 ", $this->n, "\\n"; }\n}\nclass Podcast {\n    public function __construct(public string $n) {}\n    public function play(): void { echo "🎙️  ", $this->n, "\\n"; }\n}\n\n$playlist = [new Song("Track A"), new Video("Clip B"), new Podcast("Ep C"), new Song("Track D")];\nforeach ($playlist as $item) {\n    $item->play();\n}\n`,
      `🎵 Track A\n📺 Clip B\n🎙️  Ep C\n🎵 Track D\n`),
    step(3, 4, 'Add a new media type — no other code changes',
      "Add `LiveStream`. The playlist loop doesn't change a bit.",
      `class Song {\n    public function __construct(public string $n) {}\n    public function play(): void { echo "🎵 ", $this->n, "\\n"; }\n}\nclass Video {\n    public function __construct(public string $n) {}\n    public function play(): void { echo "📺 ", $this->n, "\\n"; }\n}\nclass LiveStream {\n    public function __construct(public string $n) {}\n    public function play(): void { echo "🔴 LIVE: ", $this->n, "\\n"; }\n}\n\n$playlist = [new Song("A"), new LiveStream("Big match"), new Video("B")];\nforeach ($playlist as $item) {\n    $item->play();\n}\n`,
      `🎵 A\n🔴 LIVE: Big match\n📺 B\n`),
    step(4, 4, 'Inheritance + polymorphism',
      "All three could extend a common `Media` base — both worlds combined.",
      `class Media {\n    public function __construct(public string $name) {}\n    public function play(): void { echo "Playing ", $this->name, "\\n"; }\n}\n\nclass Song extends Media {\n    public function play(): void { echo "🎵 ", $this->name, "\\n"; }\n}\nclass Video extends Media {\n    public function play(): void { echo "📺 ", $this->name, "\\n"; }\n}\n\nforeach ([new Song("Track A"), new Video("Clip B"), new Media("Mystery file")] as $m) {\n    $m->play();\n}\n`,
      `🎵 Track A\n📺 Clip B\nPlaying Mystery file\n`),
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
      `class Engine {\n    public function __construct(public int $horsepower) {}\n}\n\n$e = new Engine(200);\necho $e->horsepower;\n`,
      `200`),
    step(2, 4, 'A Car HAS an Engine',
      "Car stores an Engine object as a property.",
      `class Engine {\n    public function __construct(public int $horsepower) {}\n}\n\nclass Car {\n    public function __construct(\n        public string $name,\n        public Engine $engine,       // composition!\n    ) {}\n}\n\n$myCar = new Car("Mini", new Engine(150));\necho $myCar->name, " — ", $myCar->engine->horsepower, " HP";\n`,
      `Mini — 150 HP`),
    step(3, 4, 'Method that uses the contained part',
      "A Car method that asks its engine for power.",
      `class Engine {\n    public function __construct(public int $horsepower) {}\n}\nclass Car {\n    public function __construct(public string $name, public Engine $engine) {}\n    public function describe(): string {\n        return $this->name . " with " . $this->engine->horsepower . " HP";\n    }\n}\n\necho (new Car("Mini", new Engine(150)))->describe();\n`,
      `Mini with 150 HP`),
    step(4, 4, 'Swap the engine!',
      "Composition's superpower: replace a part without rebuilding the whole.",
      `class Engine {\n    public function __construct(\n        public int $horsepower,\n        public string $kind = "petrol",\n    ) {}\n}\nclass Car {\n    public function __construct(public string $name, public Engine $engine) {}\n}\n\n$myCar = new Car("Mini", new Engine(150, "petrol"));\n$myCar->engine = new Engine(250, "electric");   // 🔋 upgrade!\necho $myCar->engine->kind, " ", $myCar->engine->horsepower;\n`,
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
      `class CPU {\n    public function __construct(public float $ghz) {}\n}\nclass RAM {\n    public function __construct(public int $gb) {}\n}\nclass Disk {\n    public function __construct(public int $gb) {}\n}\n\necho (new CPU(3.2))->ghz, " ", (new RAM(16))->gb, " ", (new Disk(512))->gb;\n`,
      `3.2 16 512`),
    step(2, 4, 'A Computer holds them all',
      "Computer composes CPU + RAM + Disk.",
      `class CPU {\n    public function __construct(public float $ghz) {}\n}\nclass RAM {\n    public function __construct(public int $gb) {}\n}\nclass Disk {\n    public function __construct(public int $gb) {}\n}\n\nclass Computer {\n    public function __construct(\n        public CPU $cpu,\n        public RAM $ram,\n        public Disk $disk,\n    ) {}\n}\n\n$pc = new Computer(new CPU(3.2), new RAM(16), new Disk(512));\necho $pc->cpu->ghz, " ", $pc->ram->gb, " ", $pc->disk->gb;\n`,
      `3.2 16 512`),
    step(3, 4, 'A method that uses all parts',
      "`describe()` builds a string from all the parts.",
      `class CPU {\n    public function __construct(public float $ghz) {}\n}\nclass RAM {\n    public function __construct(public int $gb) {}\n}\nclass Disk {\n    public function __construct(public int $gb) {}\n}\n\nclass Computer {\n    public function __construct(public CPU $cpu, public RAM $ram, public Disk $disk) {}\n    public function describe(): string {\n        return "{$this->cpu->ghz}GHz, {$this->ram->gb}GB RAM, {$this->disk->gb}GB disk";\n    }\n}\n\necho (new Computer(new CPU(3.2), new RAM(16), new Disk(512)))->describe();\n`,
      `3.2GHz, 16GB RAM, 512GB disk`),
    step(4, 4, 'Build two configs from the same parts',
      "Same classes, different configurations. That's the power of composition.",
      `class CPU {\n    public function __construct(public float $ghz) {}\n}\nclass RAM {\n    public function __construct(public int $gb) {}\n}\nclass Disk {\n    public function __construct(public int $gb) {}\n}\nclass Computer {\n    public function __construct(public CPU $cpu, public RAM $ram, public Disk $disk) {}\n    public function describe(): string {\n        return "{$this->cpu->ghz}GHz / {$this->ram->gb}GB / {$this->disk->gb}GB";\n    }\n}\n\n$budget = new Computer(new CPU(2.5), new RAM(8), new Disk(256));\n$gaming = new Computer(new CPU(4.5), new RAM(32), new Disk(2048));\necho $budget->describe(), "\\n";\necho $gaming->describe();\n`,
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
      `class Student {\n    public function __construct(\n        public string $name,\n        public int $grade,\n    ) {}\n}\n\n$s = new Student("Sam", 88);\necho $s->name, " ", $s->grade;\n`,
      `Sam 88`),
    step(2, 4, 'Classroom holds students',
      "Classroom has an array of Students.",
      `class Student {\n    public function __construct(public string $name, public int $grade) {}\n}\n\nclass Classroom {\n    public array $students = [];\n    public function __construct(public string $room) {}\n    public function add(Student $student): void {\n        $this->students[] = $student;\n    }\n}\n\n$c = new Classroom("A-101");\n$c->add(new Student("Sam", 88));\n$c->add(new Student("Lila", 92));\necho $c->room, " has ", count($c->students), " students";\n`,
      `A-101 has 2 students`),
    step(3, 4, 'School holds classrooms',
      "School with an array of Classroom objects.",
      `class Student {\n    public function __construct(public string $name, public int $grade) {}\n}\nclass Classroom {\n    public array $students = [];\n    public function __construct(public string $room) {}\n    public function add(Student $s): void { $this->students[] = $s; }\n}\nclass School {\n    public array $classrooms = [];\n    public function __construct(public string $name) {}\n    public function add(Classroom $c): void { $this->classrooms[] = $c; }\n}\n\n$sch = new School("Applity Academy");\n$c1 = new Classroom("A-101"); $c1->add(new Student("Sam", 88));\n$c2 = new Classroom("B-202"); $c2->add(new Student("Lila", 92)); $c2->add(new Student("Theo", 75));\n$sch->add($c1); $sch->add($c2);\necho $sch->name, " — ", count($sch->classrooms), " classrooms";\n`,
      `Applity Academy — 2 classrooms`),
    step(4, 4, 'Count all students across the whole school',
      "Method on School that loops through classrooms and totals students.",
      `class Student {\n    public function __construct(public string $name, public int $grade) {}\n}\nclass Classroom {\n    public array $students = [];\n    public function __construct(public string $room) {}\n    public function add(Student $s): void { $this->students[] = $s; }\n}\nclass School {\n    public array $classrooms = [];\n    public function __construct(public string $name) {}\n    public function add(Classroom $c): void { $this->classrooms[] = $c; }\n    public function totalStudents(): int {\n        return array_sum(array_map(fn($c) => count($c->students), $this->classrooms));\n    }\n}\n\n$sch = new School("Applity Academy");\nforeach (["A-101", "B-202", "C-303"] as $room) {\n    $c = new Classroom($room);\n    foreach (["Sam", "Lila", "Theo"] as $n) $c->add(new Student($n, 90));\n    $sch->add($c);\n}\necho "Total students: ", $sch->totalStudents();\n`,
      `Total students: 9`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Assemble the course
// ════════════════════════════════════════════════════════════════════

const course = {
  slug: 'php-object-oriented',
  title: 'PHP: Object-Oriented Programming',
  description:
    "Learn the four pillars of OOP in PHP — classes & objects, encapsulation, inheritance, polymorphism — plus composition. Modern PHP 8+ features: constructor promotion, typed properties, readonly, real private/protected/public. Every concept is tied to something you already know: cookie cutters, dogs, bank accounts, cars and engines, media players, schools and classrooms.",
  language: 'php',
  lockLessons: false,
  isPublished: true,
  sortOrder: 32,
  minAge: 12,
  modules: [
    module_('classes-and-objects', 'Module 1: Classes & Objects',
      "🍪 The blueprint idea. A class describes the shape; objects are the real things made from it. Cookie cutters, dogs, bank accounts.",
      [m1l1, m1l2, m1l3]),
    module_('attributes-and-methods', 'Module 2: Attributes & Methods',
      "🎬 Properties = what an object KNOWS. Methods = what it can DO. Build a BankAccount with deposit and withdraw.",
      [m2l1, m2l2, m2l3]),
    module_('encapsulation', 'Module 3: Encapsulation',
      '🚗 Hide the internals. Use `private` and `getX()` / `setX()` methods (or `readonly`) to protect the data. A Temperature class that refuses values below absolute zero.',
      [m3l1, m3l2, m3l3]),
    module_('inheritance', 'Module 4: Inheritance',
      '🧬 Family trees for classes. Dog IS-A Animal; ElectricCar IS-A Car IS-A Vehicle. `parent::__construct(...)` chains parent setup.',
      [m4l1, m4l2, m4l3]),
    module_('polymorphism', 'Module 5: Polymorphism',
      "🎭 Same method call, different behaviour. Mixed shape array calling ->area(); a media player that plays songs, videos and podcasts.",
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
