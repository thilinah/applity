#!/usr/bin/env node
/**
 * Generate the "Python: Object-Oriented Programming" course JSON.
 *
 * 6 modules × 3 lessons (3–4 steps each) = ~70 hands-on Python steps that
 * walk a teen through the classic OOP principles, each tied to something
 * they already use:
 *   - Classes & objects → cookie cutters, dog blueprints
 *   - Attributes & methods → dog bark, bank account
 *   - Encapsulation → car steering wheel hides the engine
 *   - Inheritance → Animal → Dog / Cat; Vehicle → Car → ElectricCar
 *   - Polymorphism → media players, mixed shape list, duck typing
 *   - Composition → Car HAS-A Engine; Computer HAS-A CPU+RAM+Disk; School HAS classrooms
 *
 * Run:   node wp/scripts/create-oop-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'python-object-oriented.json');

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
      "Use the `class` keyword. The body just has `pass` for now — it's an empty blueprint.",
      `class Cookie:\n    pass\n\nprint("Cookie class defined!")\n`,
      `Cookie class defined!`),
    step(2, 4, 'Make a cookie object',
      "Call the class like a function to make an object.",
      `class Cookie:\n    pass\n\nfirst_cookie = Cookie()\nprint(type(first_cookie).__name__)\n`,
      `Cookie`),
    step(3, 4, 'Make many cookies',
      "Make 3 separate cookie objects in a list.",
      `class Cookie:\n    pass\n\ncookies = [Cookie(), Cookie(), Cookie()]\nprint(len(cookies))\n`,
      `3`),
    step(4, 4, 'Each one is its own thing',
      "Compare two cookies with `is`. They came from the same blueprint but they're separate objects.",
      `class Cookie:\n    pass\n\na = Cookie()\nb = Cookie()\nprint(a is b)\n`,
      `False`),
  ]
);

const m1l2 = lesson(
  'init-and-attributes',
  'Give objects state with __init__',
  `# ✨ \`__init__\` — the setup function

An empty class isn't very useful. We want each cookie to **remember its flavour**, each dog to **know its name**.

When you make an object, Python calls the class's special \`__init__\` method (the **constructor**). That's where you set up the object's starting **attributes** (its data).

\`\`\`python
class Cookie:
    def __init__(self, flavour):
        self.flavour = flavour     # remember the flavour
\`\`\`

\`self\` is *"this specific object I'm setting up."* Each cookie has its own \`self\`, so each one can have a different flavour.
`,
  "`__init__` runs when you make an object ✨. It sets up the starting attributes — like giving each cookie a flavour or each dog a name.",
  [
    step(1, 4, 'Add __init__ for flavour',
      "Add an `__init__` that takes a `flavour` parameter and stores it on `self.flavour`.",
      `class Cookie:\n    def __init__(self, flavour):\n        self.flavour = flavour\n\nchoc = Cookie("chocolate chip")\nprint(choc.flavour)\n`,
      `chocolate chip`),
    step(2, 4, 'Two different cookies',
      "Make two cookies with different flavours. Print both.",
      `class Cookie:\n    def __init__(self, flavour):\n        self.flavour = flavour\n\nchoc = Cookie("chocolate chip")\noat  = Cookie("oatmeal raisin")\nprint(choc.flavour)\nprint(oat.flavour)\n`,
      `chocolate chip\noatmeal raisin`),
    step(3, 4, 'Many cookies, many flavours',
      "Build a tray of 3 cookies with different flavours. Print each one's flavour using a loop.",
      `class Cookie:\n    def __init__(self, flavour):\n        self.flavour = flavour\n\ntray = [Cookie("choc"), Cookie("oat"), Cookie("sugar")]\nfor c in tray:\n    print(c.flavour)\n`,
      `choc\noat\nsugar`),
    step(4, 4, 'Two attributes',
      "Cookies have a flavour AND a size. Store both.",
      `class Cookie:\n    def __init__(self, flavour, size):\n        self.flavour = flavour\n        self.size = size\n\nc = Cookie("choc", "large")\nprint(c.flavour, c.size)\n`,
      `choc large`),
  ]
);

const m1l3 = lesson(
  'first-real-class-dog',
  'A first real class — Dog',
  `# 🐕 First real class: Dog

Let's leave the cookies behind and build something more interesting: a \`Dog\` class. Every dog has a **name** and an **age**. Different dogs are different objects with the same attributes.

This is the shape of *every* class you'll write for the rest of your life: an \`__init__\` that sets up attributes, plus useful things you can do with them (those come next module).
`,
  "Time for a real class 🐕! A Dog has a name and an age — those are its attributes. Each dog you make is a separate object.",
  [
    step(1, 4, 'Define the Dog class',
      "Class with `__init__(name, age)`. Store both on `self`.",
      `class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nrex = Dog("Rex", 4)\nprint(rex.name, "is", rex.age)\n`,
      `Rex is 4`),
    step(2, 4, 'Two different dogs',
      "Make Rex (4) and Bella (2). Print each on its own line.",
      `class Dog:\n    def __init__(self, name, age):\n        self.name = name; self.age = age\n\nrex = Dog("Rex", 4)\nbella = Dog("Bella", 2)\nprint(rex.name, rex.age)\nprint(bella.name, bella.age)\n`,
      `Rex 4\nBella 2`),
    step(3, 4, 'Loop through a list of dogs',
      "Build a kennel list with 3 dogs and print each name.",
      `class Dog:\n    def __init__(self, name, age):\n        self.name = name; self.age = age\n\nkennel = [Dog("Rex", 4), Dog("Bella", 2), Dog("Milo", 7)]\nfor d in kennel:\n    print(d.name)\n`,
      `Rex\nBella\nMilo`),
    step(4, 4, 'Use the attribute in a calculation',
      "Dog years ≈ human years × 7. Print Rex's age in dog years.",
      `class Dog:\n    def __init__(self, name, age):\n        self.name = name; self.age = age\n\nrex = Dog("Rex", 4)\nprint(rex.name, "is", rex.age * 7, "in dog years")\n`,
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

Attributes are what an object **knows** (data). **Methods** are what it can **do** (actions).

In code, a method is just a function defined inside the class. The first parameter is always \`self\` — that's how the method knows *which* object it's working on.

A Dog can:
- 🗣️ \`bark()\`
- 🐾 \`fetch(toy)\`
- 😴 \`sleep()\`

The \`bark\` method needs to know which dog is barking — that's why every method gets \`self\`.
`,
  "Attributes = what an object KNOWS. Methods = what it can DO 🎬. First parameter is always `self` — 'this specific object'.",
  [
    step(1, 4, 'Add a bark() method',
      "A method called `bark` that prints 'Woof!'.",
      `class Dog:\n    def __init__(self, name): self.name = name\n    def bark(self):\n        print("Woof!")\n\nrex = Dog("Rex")\nrex.bark()\n`,
      `Woof!`),
    step(2, 4, 'Use self.name inside the method',
      "Make `bark` print the dog's own name.",
      `class Dog:\n    def __init__(self, name): self.name = name\n    def bark(self):\n        print(self.name + " says: Woof!")\n\nrex = Dog("Rex")\nrex.bark()\n`,
      `Rex says: Woof!`),
    step(3, 4, 'Different dogs, different barks',
      "Same method, different objects — each prints its OWN name.",
      `class Dog:\n    def __init__(self, name): self.name = name\n    def bark(self):\n        print(self.name + " says: Woof!")\n\nfor name in ["Rex", "Bella", "Milo"]:\n    Dog(name).bark()\n`,
      `Rex says: Woof!\nBella says: Woof!\nMilo says: Woof!`),
    step(4, 4, 'Method with a parameter',
      "Add `fetch(toy)` — needs `self` AND the toy.",
      `class Dog:\n    def __init__(self, name): self.name = name\n    def fetch(self, toy):\n        print(self.name + " runs after the " + toy)\n\nrex = Dog("Rex")\nrex.fetch("ball")\n`,
      `Rex runs after the ball`),
  ]
);

const m2l2 = lesson(
  'methods-change-state',
  'Methods that change the object',
  `# 🔄 Methods can change the object

Most methods don't just print things — they **update the object's state**. Think of:

- 📥 \`account.deposit(50)\` — changes the balance.
- 🎮 \`player.gain_xp(20)\` — changes the XP attribute.
- 🍪 \`cookie.eat()\` — flags it as eaten.

Inside the method we just do \`self.attribute = something\` to change it. The change sticks because each object remembers its own state.
`,
  "Methods can CHANGE the object's data 🔄: `self.x = something`. That's how a dog earns treats or a player gains XP.",
  [
    step(1, 4, 'A counter attribute',
      "Add a `treats` attribute starting at 0, and a `give_treat()` method that adds 1.",
      `class Dog:\n    def __init__(self, name):\n        self.name = name\n        self.treats = 0\n    def give_treat(self):\n        self.treats += 1\n\nrex = Dog("Rex")\nrex.give_treat()\nprint(rex.treats)\n`,
      `1`),
    step(2, 4, 'Call it several times',
      "Give Rex 3 treats. Print the total.",
      `class Dog:\n    def __init__(self, name):\n        self.name = name\n        self.treats = 0\n    def give_treat(self):\n        self.treats += 1\n\nrex = Dog("Rex")\nrex.give_treat()\nrex.give_treat()\nrex.give_treat()\nprint(rex.name, "has", rex.treats, "treats")\n`,
      `Rex has 3 treats`),
    step(3, 4, 'A method that returns a boolean',
      "`is_happy()` returns True if treats > 0.",
      `class Dog:\n    def __init__(self, name):\n        self.name = name; self.treats = 0\n    def give_treat(self): self.treats += 1\n    def is_happy(self):\n        return self.treats > 0\n\nrex = Dog("Rex")\nprint(rex.is_happy())\nrex.give_treat()\nprint(rex.is_happy())\n`,
      `False\nTrue`),
    step(4, 4, 'Two dogs, independent state',
      "Give Rex 2 treats, Bella 5. Each has its own count.",
      `class Dog:\n    def __init__(self, name):\n        self.name = name; self.treats = 0\n    def give_treat(self): self.treats += 1\n\nrex = Dog("Rex")\nbella = Dog("Bella")\nfor _ in range(2): rex.give_treat()\nfor _ in range(5): bella.give_treat()\nprint(rex.treats, bella.treats)\n`,
      `2 5`),
  ]
);

const m2l3 = lesson(
  'bank-account',
  'A real example — BankAccount',
  `# 💳 BankAccount

Let's apply everything: build a small \`BankAccount\` class with:

- An attribute \`balance\` (starts at 0).
- A method \`deposit(amount)\` — adds to balance.
- A method \`withdraw(amount)\` — subtracts, but only if there's enough.

A BankAccount is just an object that **knows** its balance and **can** deposit / withdraw. This pattern is used in every banking app you've ever opened.
`,
  "Time for a real example — BankAccount 💳. State = balance; methods = deposit / withdraw. Same pattern every banking app uses.",
  [
    step(1, 4, 'Create the class',
      "BankAccount with a balance starting at 0.",
      `class BankAccount:\n    def __init__(self):\n        self.balance = 0\n\nacct = BankAccount()\nprint(acct.balance)\n`,
      `0`),
    step(2, 4, 'Add deposit()',
      "Method to deposit money — adds to balance.",
      `class BankAccount:\n    def __init__(self):\n        self.balance = 0\n    def deposit(self, amount):\n        self.balance += amount\n\nacct = BankAccount()\nacct.deposit(50)\nacct.deposit(30)\nprint(acct.balance)\n`,
      `80`),
    step(3, 4, 'Add withdraw() with a check',
      "Withdraw only if enough money — otherwise print 'Insufficient funds' and don't change the balance.",
      `class BankAccount:\n    def __init__(self): self.balance = 0\n    def deposit(self, a): self.balance += a\n    def withdraw(self, a):\n        if a > self.balance:\n            print("Insufficient funds")\n            return\n        self.balance -= a\n\nacct = BankAccount()\nacct.deposit(100)\nacct.withdraw(40)\nprint(acct.balance)\nacct.withdraw(200)\nprint(acct.balance)\n`,
      `60\nInsufficient funds\n60`),
    step(4, 4, 'Transaction history',
      "Add a `history` list. Every deposit and withdraw appends a record.",
      `class BankAccount:\n    def __init__(self):\n        self.balance = 0; self.history = []\n    def deposit(self, a):\n        self.balance += a\n        self.history.append(("deposit", a))\n    def withdraw(self, a):\n        if a > self.balance: return\n        self.balance -= a\n        self.history.append(("withdraw", a))\n\nacct = BankAccount()\nacct.deposit(100)\nacct.withdraw(30)\nacct.deposit(50)\nprint(acct.balance)\nprint(acct.history)\n`,
      `120\n[('deposit', 100), ('withdraw', 30), ('deposit', 50)]`),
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

In Python the convention is to prefix attributes with an underscore (\`_balance\`) to say *"please don't touch this directly — go through the methods."* Python doesn't actually stop you (it's a polite agreement), but every Python coder respects it.

Why does it matter? Because if someone writes \`account.balance = -9999\`, your withdraw checks are bypassed and your bank is broken!
`,
  "Encapsulation = hide the internals 🚗. Like a car: you touch the steering wheel, not the engine. `_balance` means 'go through the methods'.",
  [
    step(1, 4, 'The danger of public state',
      "When `balance` is public, anyone can break the rules.",
      `class BankAccount:\n    def __init__(self):\n        self.balance = 0\n\nacct = BankAccount()\nacct.balance = -9999     # 😱 nothing stops this!\nprint(acct.balance)\n`,
      `-9999`),
    step(2, 4, 'Mark balance as "internal" with _',
      "Rename to `_balance` and add a `get_balance()` method.",
      `class BankAccount:\n    def __init__(self):\n        self._balance = 0\n    def deposit(self, a): self._balance += a\n    def get_balance(self): return self._balance\n\nacct = BankAccount()\nacct.deposit(100)\nprint(acct.get_balance())\n`,
      `100`),
    step(3, 4, 'A setter with validation',
      "Want to set the balance? Use a method that REJECTS negatives.",
      `class BankAccount:\n    def __init__(self): self._balance = 0\n    def set_balance(self, amount):\n        if amount < 0:\n            print("Balance can't be negative!")\n            return\n        self._balance = amount\n    def get_balance(self): return self._balance\n\nacct = BankAccount()\nacct.set_balance(50)\nacct.set_balance(-100)\nprint(acct.get_balance())\n`,
      `Balance can't be negative!\n50`),
    step(4, 4, 'Method-only API',
      "Force every change to go through deposit/withdraw — no direct access. The balance stays safe.",
      `class BankAccount:\n    def __init__(self): self._balance = 0\n    def deposit(self, a):\n        if a < 0: return\n        self._balance += a\n    def withdraw(self, a):\n        if a < 0 or a > self._balance: return\n        self._balance -= a\n    def get_balance(self): return self._balance\n\nacct = BankAccount()\nacct.deposit(100)\nacct.withdraw(-50)        # rejected\nprint(acct.get_balance())\n`,
      `100`),
  ]
);

const m3l2 = lesson(
  'properties',
  'Properties — the Pythonic way',
  `# 🐍 Properties — \`@property\`

Writing \`acct.get_balance()\` everywhere is ugly. Python has a neat trick: the \`@property\` decorator lets a **method look like an attribute**.

\`\`\`python
@property
def balance(self):
    return self._balance
\`\`\`

Now \`acct.balance\` *calls the method* automatically. Cleaner to read, and you keep all the protection of encapsulation.

You can also write a *setter property* with \`@balance.setter\` that validates before changing.
`,
  "`@property` makes a method look like an attribute 🐍. Read `acct.balance` cleanly — but a method runs behind the scenes to protect the data.",
  [
    step(1, 4, 'A read-only property',
      "Use `@property` so `balance` reads like an attribute but actually runs the method.",
      `class BankAccount:\n    def __init__(self): self._balance = 0\n    def deposit(self, a): self._balance += a\n\n    @property\n    def balance(self):\n        return self._balance\n\nacct = BankAccount()\nacct.deposit(75)\nprint(acct.balance)   # no brackets!\n`,
      `75`),
    step(2, 4, 'A setter property with validation',
      "Add a setter that rejects negative values.",
      `class BankAccount:\n    def __init__(self): self._balance = 0\n\n    @property\n    def balance(self): return self._balance\n\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            print("Rejected")\n            return\n        self._balance = value\n\nacct = BankAccount()\nacct.balance = 50    # uses setter\nacct.balance = -10   # rejected\nprint(acct.balance)\n`,
      `Rejected\n50`),
    step(3, 4, 'A computed property',
      "`full_name` is computed from first + last each time.",
      `class Person:\n    def __init__(self, first, last):\n        self.first = first; self.last = last\n\n    @property\n    def full_name(self):\n        return self.first + " " + self.last\n\np = Person("Sam", "Lee")\nprint(p.full_name)\np.last = "Park"\nprint(p.full_name)\n`,
      `Sam Lee\nSam Park`),
    step(4, 4, 'Truly read-only property',
      "Without a setter, the property is read-only. Trying to assign crashes.",
      `class Circle:\n    def __init__(self, radius):\n        self.radius = radius\n\n    @property\n    def area(self):\n        return 3.14159 * self.radius * self.radius\n\nc = Circle(5)\nprint(round(c.area, 2))\n`,
      `78.54`),
  ]
);

const m3l3 = lesson(
  'temperature-class',
  'Putting it all together — Temperature',
  `# 🌡️ Temperature class — encapsulation in action

A Temperature should never go below absolute zero (-273.15 °C). Also, the user might want to read or set it in Celsius **or** Fahrenheit — but we only store ONE value internally to keep things consistent.

This is *the* classic encapsulation example:

- Store \`_celsius\` privately.
- Property \`celsius\` reads/writes with validation.
- Property \`fahrenheit\` is *computed* from \`_celsius\`.

Set in Fahrenheit, read in Celsius — magic!
`,
  "Encapsulation in action 🌡️: keep ONE value internally, expose Celsius AND Fahrenheit as properties. No way to set a temperature below absolute zero.",
  [
    step(1, 4, 'The Temperature shell',
      "Store `_celsius` internally; expose it via a property.",
      `class Temperature:\n    def __init__(self, c):\n        self._celsius = c\n\n    @property\n    def celsius(self):\n        return self._celsius\n\nt = Temperature(25)\nprint(t.celsius)\n`,
      `25`),
    step(2, 4, 'Validate the setter',
      "Setter rejects anything below -273.15 (absolute zero).",
      `class Temperature:\n    def __init__(self, c): self._celsius = c\n\n    @property\n    def celsius(self): return self._celsius\n\n    @celsius.setter\n    def celsius(self, value):\n        if value < -273.15:\n            print("Below absolute zero — rejected")\n            return\n        self._celsius = value\n\nt = Temperature(25)\nt.celsius = 100\nt.celsius = -500   # rejected\nprint(t.celsius)\n`,
      `Below absolute zero — rejected\n100`),
    step(3, 4, 'Computed Fahrenheit',
      "Property `fahrenheit` derives from `_celsius`.",
      `class Temperature:\n    def __init__(self, c): self._celsius = c\n\n    @property\n    def celsius(self): return self._celsius\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9 / 5 + 32\n\nt = Temperature(100)\nprint(t.fahrenheit)\n`,
      `212.0`),
    step(4, 4, 'Set via Fahrenheit, read via Celsius',
      "Add a setter for `fahrenheit` that converts to °C and stores it.",
      `class Temperature:\n    def __init__(self, c): self._celsius = c\n\n    @property\n    def celsius(self): return self._celsius\n    @celsius.setter\n    def celsius(self, v):\n        if v < -273.15: return\n        self._celsius = v\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9 / 5 + 32\n    @fahrenheit.setter\n    def fahrenheit(self, f):\n        self.celsius = (f - 32) * 5 / 9\n\nt = Temperature(0)\nt.fahrenheit = 212\nprint(t.celsius)\n`,
      `100.0`),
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

\`\`\`python
class Animal:        # parent
    def eat(self): print("munch")

class Dog(Animal):   # child — gets eat() automatically
    pass
\`\`\`

A \`Dog\` is an \`Animal\` (is-a relationship). It gets all of \`Animal\`'s methods for free. Then we can add Dog-specific things like \`bark()\`.

You'll see the same pattern in real code:

- 🚗 \`Vehicle\` → \`Car\`, \`Motorbike\`, \`Truck\`
- 🎮 \`Character\` → \`Player\`, \`NPC\`, \`Boss\`
- 📱 \`Widget\` → \`Button\`, \`Slider\`, \`TextField\`
`,
  "Inheritance 🧬: a child class gets all the parent's methods for free. `class Dog(Animal):` — Dog is-a Animal and can eat, sleep, breathe automatically.",
  [
    step(1, 4, 'Parent class with one method',
      "`Animal` has `eat()`. Create an Animal and call eat.",
      `class Animal:\n    def eat(self):\n        print("munch munch")\n\na = Animal()\na.eat()\n`,
      `munch munch`),
    step(2, 4, 'Child class — Dog inherits',
      "Dog inherits from Animal. It can eat() without writing the method itself.",
      `class Animal:\n    def eat(self): print("munch munch")\n\nclass Dog(Animal):\n    pass\n\nrex = Dog()\nrex.eat()\n`,
      `munch munch`),
    step(3, 4, 'Add Dog-specific behaviour',
      "Add a `bark()` method to Dog. Cat won't have it.",
      `class Animal:\n    def eat(self): print("munch")\n\nclass Dog(Animal):\n    def bark(self): print("Woof!")\n\nclass Cat(Animal):\n    pass\n\nDog().eat()\nDog().bark()\nCat().eat()\n`,
      `munch\nWoof!\nmunch`),
    step(4, 4, 'isinstance check',
      "Python lets you ask 'is this object a Dog?' or 'is this object an Animal?'.",
      `class Animal: pass\nclass Dog(Animal): pass\n\nrex = Dog()\nprint(isinstance(rex, Dog))\nprint(isinstance(rex, Animal))\n`,
      `True\nTrue`),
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
      `class Animal:\n    def speak(self):\n        return "some animal sound"\n\nprint(Animal().speak())\n`,
      `some animal sound`),
    step(2, 4, 'Dog overrides speak()',
      "Dog defines its own `speak` — Python uses Dog's version when you call it on a Dog.",
      `class Animal:\n    def speak(self): return "some animal sound"\n\nclass Dog(Animal):\n    def speak(self): return "Woof!"\n\nprint(Animal().speak())\nprint(Dog().speak())\n`,
      `some animal sound\nWoof!`),
    step(3, 4, 'Cat overrides too',
      "Two siblings, two different speak()s.",
      `class Animal:\n    def speak(self): return "some animal sound"\nclass Dog(Animal):\n    def speak(self): return "Woof!"\nclass Cat(Animal):\n    def speak(self): return "Meow!"\n\nfor a in [Animal(), Dog(), Cat()]:\n    print(a.speak())\n`,
      `some animal sound\nWoof!\nMeow!`),
    step(4, 4, 'Inherited attributes too',
      "Attributes work the same way. Animal has a `name`; Dog inherits the attribute, adds bark.",
      `class Animal:\n    def __init__(self, name):\n        self.name = name\n\nclass Dog(Animal):\n    def bark(self):\n        print(self.name + " says Woof!")\n\nrex = Dog("Rex")\nprint(rex.name)\nrex.bark()\n`,
      `Rex\nRex says Woof!`),
  ]
);

const m4l3 = lesson(
  'super-call',
  'super() — calling the parent',
  `# 🪜 \`super()\` — let the parent do its job

Sometimes the child class wants to *add* extra setup on top of what the parent does — not replace it. That's what \`super()\` is for: *"call the parent's version of this method first, then I'll add my bit."*

\`\`\`python
class Vehicle:
    def __init__(self, wheels):
        self.wheels = wheels

class Car(Vehicle):
    def __init__(self, fuel):
        super().__init__(4)        # let Vehicle set wheels=4
        self.fuel = fuel           # then add my own
\`\`\`

This is how real codebases stack behaviour: \`ElectricCar\` builds on \`Car\` which builds on \`Vehicle\`. Each level adds a little.
`,
  "`super()` 🪜 calls the parent's version of a method. Use it in __init__ to let the parent set up first, then add your own bits.",
  [
    step(1, 4, 'Vehicle parent',
      "Vehicle stores wheels.",
      `class Vehicle:\n    def __init__(self, wheels):\n        self.wheels = wheels\n\nv = Vehicle(2)\nprint(v.wheels)\n`,
      `2`),
    step(2, 4, 'Car uses super().__init__()',
      "Car calls Vehicle's __init__ with wheels=4, then adds its own `fuel`.",
      `class Vehicle:\n    def __init__(self, wheels):\n        self.wheels = wheels\n\nclass Car(Vehicle):\n    def __init__(self, fuel):\n        super().__init__(4)\n        self.fuel = fuel\n\nc = Car("petrol")\nprint(c.wheels, c.fuel)\n`,
      `4 petrol`),
    step(3, 4, 'Override + call super',
      "Override a method but still use the parent's result.",
      `class Animal:\n    def describe(self):\n        return "I am an animal"\n\nclass Dog(Animal):\n    def describe(self):\n        return super().describe() + " (a dog)"\n\nprint(Dog().describe())\n`,
      `I am an animal (a dog)`),
    step(4, 4, 'Three-level chain',
      "ElectricCar inherits Car inherits Vehicle.",
      `class Vehicle:\n    def __init__(self, wheels): self.wheels = wheels\nclass Car(Vehicle):\n    def __init__(self, fuel):\n        super().__init__(4); self.fuel = fuel\nclass ElectricCar(Car):\n    def __init__(self, battery_kwh):\n        super().__init__("electric")\n        self.battery_kwh = battery_kwh\n\ntesla = ElectricCar(75)\nprint(tesla.wheels, tesla.fuel, tesla.battery_kwh)\n`,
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

Imagine a list of mixed shapes — circles, squares, triangles — and you want to print each one's area. With polymorphism, you don't care what each shape *is*. You just call \`.area()\` on each and the right code runs.

\`\`\`python
for shape in shapes:
    print(shape.area())     # works for circles, squares, triangles…
\`\`\`

This is huge. You can add a new shape (Hexagon!) without changing any code that uses shapes — as long as it has an \`area()\` method, it slots straight in. That's the **open/closed principle** at work.
`,
  "Polymorphism 🎭: same method call works on many types. Loop over mixed shapes calling .area() and each runs its own code. Magic!",
  [
    step(1, 4, 'Two shapes with area()',
      "Circle and Square — each has an `area()` method.",
      `class Circle:\n    def __init__(self, r): self.r = r\n    def area(self): return round(3.14159 * self.r * self.r, 2)\n\nclass Square:\n    def __init__(self, side): self.side = side\n    def area(self): return self.side * self.side\n\nprint(Circle(5).area())\nprint(Square(4).area())\n`,
      `78.54\n16`),
    step(2, 4, 'Loop over a mixed list',
      "Call `.area()` on each. Python figures out which class's method to use.",
      `class Circle:\n    def __init__(self, r): self.r = r\n    def area(self): return round(3.14159 * self.r * self.r, 2)\nclass Square:\n    def __init__(self, side): self.side = side\n    def area(self): return self.side * self.side\n\nshapes = [Circle(2), Square(3), Circle(1)]\nfor s in shapes:\n    print(s.area())\n`,
      `12.57\n9\n3.14`),
    step(3, 4, 'Add a new shape — it just works',
      "Drop in a Triangle. Nothing else changes.",
      `class Circle:\n    def __init__(self, r): self.r = r\n    def area(self): return round(3.14159 * self.r * self.r, 2)\nclass Square:\n    def __init__(self, s): self.s = s\n    def area(self): return self.s * self.s\nclass Triangle:\n    def __init__(self, base, height): self.base = base; self.height = height\n    def area(self): return 0.5 * self.base * self.height\n\nshapes = [Circle(2), Square(3), Triangle(4, 6)]\nfor s in shapes:\n    print(s.area())\n`,
      `12.57\n9\n12.0`),
    step(4, 4, 'Total area of mixed shapes',
      "Sum all the areas in one line.",
      `class Circle:\n    def __init__(self, r): self.r = r\n    def area(self): return round(3.14159 * self.r * self.r, 2)\nclass Square:\n    def __init__(self, s): self.s = s\n    def area(self): return self.s * self.s\n\nshapes = [Circle(1), Square(2), Square(3), Circle(2)]\nprint(sum(s.area() for s in shapes))\n`,
      `29.71`),
  ]
);

const m5l2 = lesson(
  'duck-typing',
  'Duck typing',
  `# 🦆 If it quacks like a duck…

There's a famous saying in Python:

> *"If it walks like a duck and quacks like a duck, it must be a duck."*

This is **duck typing**: don't ask "is this object a Duck class?" — just ask "does it have a \`quack()\` method?" If it does, treat it like one.

Real-world: a USB stick, a printer, and a webcam all have a "plug me in and I work" interface. Your computer doesn't care what they ARE, only that they can do the USB thing.

In Python you can use \`hasattr(obj, 'method_name')\` to check before calling — or just call it and handle the error.
`,
  "Duck typing 🦆: don't ask the object's CLASS — just call the method. If it acts like a duck, it IS a duck (as far as your code cares).",
  [
    step(1, 4, 'Duck and Person both quack',
      "Totally unrelated classes — both define `quack()`. Call them both.",
      `class Duck:\n    def quack(self): return "Quack!"\n\nclass PersonImitatingDuck:\n    def quack(self): return "I'm a duck, I guess?"\n\nfor x in [Duck(), PersonImitatingDuck()]:\n    print(x.quack())\n`,
      `Quack!\nI'm a duck, I guess?`),
    step(2, 4, 'A function that takes anything quacky',
      "Don't check the type — just call `.quack()`. Duck typing in action.",
      `class Duck:\n    def quack(self): return "Quack!"\nclass Frog:\n    def quack(self): return "Ribbit (pretending to quack)"\n\ndef make_it_quack(thing):\n    return thing.quack()\n\nprint(make_it_quack(Duck()))\nprint(make_it_quack(Frog()))\n`,
      `Quack!\nRibbit (pretending to quack)`),
    step(3, 4, "Check before calling — hasattr",
      "If you're not sure the object has the method, use `hasattr` first.",
      `class Duck:\n    def quack(self): return "Quack!"\nclass Rock:\n    pass\n\nfor x in [Duck(), Rock()]:\n    if hasattr(x, "quack"):\n        print(x.quack())\n    else:\n        print("can't quack")\n`,
      `Quack!\ncan't quack`),
    step(4, 4, 'try/except — the EAFP way',
      "Python style: 'Easier to Ask Forgiveness than Permission'. Just try, catch errors.",
      `class Duck:\n    def quack(self): return "Quack!"\nclass Rock:\n    pass\n\nfor x in [Duck(), Rock()]:\n    try:\n        print(x.quack())\n    except AttributeError:\n        print("nope")\n`,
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
      `class Song:\n    def __init__(self, name): self.name = name\n    def play(self): print("🎵 Playing song:", self.name)\n\nclass Video:\n    def __init__(self, name): self.name = name\n    def play(self): print("📺 Playing video:", self.name)\n\nclass Podcast:\n    def __init__(self, name): self.name = name\n    def play(self): print("🎙️  Playing podcast:", self.name)\n\nSong("Espresso").play()\nVideo("Cat falls off table").play()\nPodcast("Tech Talk").play()\n`,
      `🎵 Playing song: Espresso\n📺 Playing video: Cat falls off table\n🎙️  Playing podcast: Tech Talk`),
    step(2, 4, 'A mixed playlist',
      "Put them in one list and loop.",
      `class Song:\n    def __init__(self, n): self.n = n\n    def play(self): print("🎵", self.n)\nclass Video:\n    def __init__(self, n): self.n = n\n    def play(self): print("📺", self.n)\nclass Podcast:\n    def __init__(self, n): self.n = n\n    def play(self): print("🎙️ ", self.n)\n\nplaylist = [Song("Track A"), Video("Clip B"), Podcast("Ep C"), Song("Track D")]\nfor item in playlist:\n    item.play()\n`,
      `🎵 Track A\n📺 Clip B\n🎙️  Ep C\n🎵 Track D`),
    step(3, 4, 'Add a new media type — no other code changes',
      "Add `LiveStream`. The playlist loop doesn't change a bit.",
      `class Song:\n    def __init__(self, n): self.n = n\n    def play(self): print("🎵", self.n)\nclass Video:\n    def __init__(self, n): self.n = n\n    def play(self): print("📺", self.n)\nclass LiveStream:\n    def __init__(self, n): self.n = n\n    def play(self): print("🔴 LIVE:", self.n)\n\nplaylist = [Song("A"), LiveStream("Big match"), Video("B")]\nfor item in playlist:\n    item.play()\n`,
      `🎵 A\n🔴 LIVE: Big match\n📺 B`),
    step(4, 4, 'Inheritance + polymorphism',
      "All three could inherit from a common `Media` base — both worlds combined.",
      `class Media:\n    def __init__(self, name): self.name = name\n    def play(self): print("Playing", self.name)\n\nclass Song(Media):\n    def play(self): print("🎵", self.name)\nclass Video(Media):\n    def play(self): print("📺", self.name)\n\nfor m in [Song("Track A"), Video("Clip B"), Media("Mystery file")]:\n    m.play()\n`,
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
| "X is a kind of Y" | inheritance (\`class X(Y)\`) |
| "X has a Y inside it" | composition (Y stored as an attribute of X) |

A Car *isn't* an Engine — it *contains* one. The engine can even be swapped out (replace petrol with electric) without re-designing the whole Car.

Composition is often **more flexible** than inheritance. The advice "prefer composition over inheritance" is a real coding rule. 💡
`,
  "Has-a not is-a 🧩. Car HAS-A Engine. Dog IS-A Animal. Composition keeps parts swappable; inheritance is for true family ties.",
  [
    step(1, 4, 'An Engine class',
      "Engine knows its horsepower.",
      `class Engine:\n    def __init__(self, hp):\n        self.horsepower = hp\n\ne = Engine(200)\nprint(e.horsepower)\n`,
      `200`),
    step(2, 4, 'A Car HAS an Engine',
      "Car stores an Engine object as an attribute.",
      `class Engine:\n    def __init__(self, hp): self.horsepower = hp\n\nclass Car:\n    def __init__(self, name, engine):\n        self.name = name\n        self.engine = engine     # composition!\n\nmy_car = Car("Mini", Engine(150))\nprint(my_car.name, "—", my_car.engine.horsepower, "HP")\n`,
      `Mini — 150 HP`),
    step(3, 4, 'Method that uses the contained part',
      "A Car method that asks its engine for power.",
      `class Engine:\n    def __init__(self, hp): self.horsepower = hp\nclass Car:\n    def __init__(self, name, engine):\n        self.name = name; self.engine = engine\n    def describe(self):\n        return self.name + " with " + str(self.engine.horsepower) + " HP"\n\nprint(Car("Mini", Engine(150)).describe())\n`,
      `Mini with 150 HP`),
    step(4, 4, 'Swap the engine!',
      "Composition's superpower: replace a part without rebuilding the whole.",
      `class Engine:\n    def __init__(self, hp, kind="petrol"):\n        self.horsepower = hp; self.kind = kind\nclass Car:\n    def __init__(self, name, engine):\n        self.name = name; self.engine = engine\n\nmy_car = Car("Mini", Engine(150, "petrol"))\nmy_car.engine = Engine(250, "electric")   # 🔋 upgrade!\nprint(my_car.engine.kind, my_car.engine.horsepower)\n`,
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
      `class CPU:\n    def __init__(self, ghz): self.ghz = ghz\nclass RAM:\n    def __init__(self, gb): self.gb = gb\nclass Disk:\n    def __init__(self, gb): self.gb = gb\n\nprint(CPU(3.2).ghz, RAM(16).gb, Disk(512).gb)\n`,
      `3.2 16 512`),
    step(2, 4, 'A Computer holds them all',
      "Computer composes CPU + RAM + Disk.",
      `class CPU:\n    def __init__(self, ghz): self.ghz = ghz\nclass RAM:\n    def __init__(self, gb): self.gb = gb\nclass Disk:\n    def __init__(self, gb): self.gb = gb\n\nclass Computer:\n    def __init__(self, cpu, ram, disk):\n        self.cpu = cpu; self.ram = ram; self.disk = disk\n\npc = Computer(CPU(3.2), RAM(16), Disk(512))\nprint(pc.cpu.ghz, pc.ram.gb, pc.disk.gb)\n`,
      `3.2 16 512`),
    step(3, 4, 'A method that uses all parts',
      "`describe()` builds a string from all the parts.",
      `class CPU:\n    def __init__(self, ghz): self.ghz = ghz\nclass RAM:\n    def __init__(self, gb): self.gb = gb\nclass Disk:\n    def __init__(self, gb): self.gb = gb\n\nclass Computer:\n    def __init__(self, cpu, ram, disk):\n        self.cpu = cpu; self.ram = ram; self.disk = disk\n    def describe(self):\n        return f"{self.cpu.ghz}GHz, {self.ram.gb}GB RAM, {self.disk.gb}GB disk"\n\nprint(Computer(CPU(3.2), RAM(16), Disk(512)).describe())\n`,
      `3.2GHz, 16GB RAM, 512GB disk`),
    step(4, 4, 'Build two configs from the same parts',
      "Same classes, different configurations. That's the power of composition.",
      `class CPU:\n    def __init__(self, ghz): self.ghz = ghz\nclass RAM:\n    def __init__(self, gb): self.gb = gb\nclass Disk:\n    def __init__(self, gb): self.gb = gb\nclass Computer:\n    def __init__(self, cpu, ram, disk):\n        self.cpu = cpu; self.ram = ram; self.disk = disk\n    def describe(self):\n        return f"{self.cpu.ghz}GHz / {self.ram.gb}GB / {self.disk.gb}GB"\n\nbudget = Computer(CPU(2.5), RAM(8), Disk(256))\ngaming = Computer(CPU(4.5), RAM(32), Disk(2048))\nprint(budget.describe())\nprint(gaming.describe())\n`,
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
      `class Student:\n    def __init__(self, name, grade):\n        self.name = name; self.grade = grade\n\ns = Student("Sam", 88)\nprint(s.name, s.grade)\n`,
      `Sam 88`),
    step(2, 4, 'Classroom holds students',
      "Classroom has a list of Students.",
      `class Student:\n    def __init__(self, name, grade):\n        self.name = name; self.grade = grade\n\nclass Classroom:\n    def __init__(self, room):\n        self.room = room\n        self.students = []\n    def add(self, student):\n        self.students.append(student)\n\nc = Classroom("A-101")\nc.add(Student("Sam", 88))\nc.add(Student("Lila", 92))\nprint(c.room, "has", len(c.students), "students")\n`,
      `A-101 has 2 students`),
    step(3, 4, 'School holds classrooms',
      "School with a list of Classroom objects.",
      `class Student:\n    def __init__(self, n, g): self.name = n; self.grade = g\nclass Classroom:\n    def __init__(self, r): self.room = r; self.students = []\n    def add(self, s): self.students.append(s)\nclass School:\n    def __init__(self, name): self.name = name; self.classrooms = []\n    def add(self, c): self.classrooms.append(c)\n\nsch = School("Applity Academy")\nc1 = Classroom("A-101"); c1.add(Student("Sam", 88))\nc2 = Classroom("B-202"); c2.add(Student("Lila", 92)); c2.add(Student("Theo", 75))\nsch.add(c1); sch.add(c2)\nprint(sch.name, "—", len(sch.classrooms), "classrooms")\n`,
      `Applity Academy — 2 classrooms`),
    step(4, 4, 'Count all students across the whole school',
      "Method on School that loops through classrooms and totals students.",
      `class Student:\n    def __init__(self, n, g): self.name = n; self.grade = g\nclass Classroom:\n    def __init__(self, r): self.room = r; self.students = []\n    def add(self, s): self.students.append(s)\nclass School:\n    def __init__(self, name): self.name = name; self.classrooms = []\n    def add(self, c): self.classrooms.append(c)\n    def total_students(self):\n        return sum(len(c.students) for c in self.classrooms)\n\nsch = School("Applity Academy")\nfor room in ["A-101", "B-202", "C-303"]:\n    c = Classroom(room)\n    for n in ["Sam", "Lila", "Theo"]: c.add(Student(n, 90))\n    sch.add(c)\nprint("Total students:", sch.total_students())\n`,
      `Total students: 9`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Assemble the course
// ════════════════════════════════════════════════════════════════════

const course = {
  slug: 'python-object-oriented',
  title: 'Python: Object-Oriented Programming',
  description:
    "Learn the four pillars of OOP — classes & objects, encapsulation, inheritance, polymorphism — plus composition. Every concept is tied to something you already know: cookie cutters, dogs, bank accounts, cars and engines, media players, schools and classrooms.",
  language: 'python',
  lockLessons: false,
  isPublished: true,
  sortOrder: 12,
  modules: [
    module_('classes-and-objects', 'Module 1: Classes & Objects',
      "🍪 The blueprint idea. A class describes the shape; objects are the real things made from it. Cookie cutters, dogs, bank accounts.",
      [m1l1, m1l2, m1l3]),
    module_('attributes-and-methods', 'Module 2: Attributes & Methods',
      "🎬 Attributes = what an object KNOWS. Methods = what it can DO. Build a BankAccount with deposit and withdraw.",
      [m2l1, m2l2, m2l3]),
    module_('encapsulation', 'Module 3: Encapsulation',
      '🚗 Hide the internals. Use `_underscore` and `@property` to protect the data. A Temperature class that refuses values below absolute zero.',
      [m3l1, m3l2, m3l3]),
    module_('inheritance', 'Module 4: Inheritance',
      '🧬 Family trees for classes. Dog IS-A Animal; ElectricCar IS-A Car IS-A Vehicle. `super()` chains parent setup.',
      [m4l1, m4l2, m4l3]),
    module_('polymorphism', 'Module 5: Polymorphism',
      "🎭 Same method call, different behaviour. Mixed shape list calling .area(); a media player that plays songs, videos and podcasts.",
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
