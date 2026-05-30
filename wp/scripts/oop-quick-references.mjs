#!/usr/bin/env node
/**
 * Adds a full `quickReference` teaching doc to every module of the Python
 * OOP course. The reference is opened from the module page via the
 * "📖 Quick Reference" button (rendered in ModulePage.tsx).
 *
 * Run:   node wp/scripts/oop-quick-references.mjs
 * Then:  npm run import-courses
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILE = join(__dirname, '..', 'applity', 'seeds', 'courses', 'python-object-oriented.json');

// ─── Quick References keyed by module slug ───────────────────────────────────
const QR = {

'classes-and-objects': `# 📦 Classes & Objects — Quick Reference

A complete tour of Python classes, the building block of every object-oriented program. Use this page as your cheat sheet whenever you forget how something works.

---

## 🧱 What is a class?

A **class** is a *blueprint* that describes a kind of thing. An **object** (or *instance*) is a real thing made from that blueprint. A cookie cutter is a class; the actual cookies are objects.

\`\`\`python
class Dog:
    pass               # an empty blueprint — does nothing yet

rex = Dog()            # create an OBJECT from the blueprint
bella = Dog()          # another object, independent of rex
\`\`\`

Two important checks:

\`\`\`python
print(type(rex).__name__)   # 'Dog'
print(rex is bella)         # False — separate objects
print(isinstance(rex, Dog)) # True
\`\`\`

---

## 🛠️ Defining a class — the basic shape

\`\`\`python
class Dog:
    def __init__(self, name, age):       # the constructor
        self.name = name                  # instance attributes
        self.age = age

    def bark(self):                       # an instance method
        print(self.name + " says: Woof!")
\`\`\`

Key parts:

- \`class Dog:\` — declares the class. **PascalCase** is the convention for class names (\`Dog\`, \`BankAccount\`, not \`dog\` or \`bank_account\`).
- \`def __init__(self, …):\` — the **constructor**, called automatically when you do \`Dog(…)\`.
- \`self.name = name\` — stores the value on the object so other methods can use it.
- \`def bark(self):\` — a method. Always takes \`self\` as its first parameter.

---

## 🪄 \`__init__\` — the constructor

\`__init__\` (read "dunder init", short for double-underscore init) is the **constructor**. Python calls it for you the moment you create an object. Its job is to set up the object's starting **state** (its attributes).

\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

rex = Dog("Rex", 4)
print(rex.name, rex.age)   # Rex 4
\`\`\`

You **don't call \`__init__\` yourself** — calling \`Dog("Rex", 4)\` does it automatically. The arguments you pass go to the parameters after \`self\`.

If you don't write an \`__init__\`, Python uses a default one that takes no arguments and sets up nothing.

---

## 🧠 Why is \`self\` the first parameter?

When you write \`rex.bark()\`, Python turns it into \`Dog.bark(rex)\` behind the scenes — it passes \`rex\` as the *first argument*. That first argument lands in the parameter named \`self\`.

So **\`self\` is "this specific object I'm working on."** Every method needs it so it knows *which* dog is barking, *which* account is depositing, etc.

\`\`\`python
class Dog:
    def __init__(self, name):
        self.name = name        # 'self' here is the new object being set up
    def bark(self):
        print(self.name)        # 'self' here is the dog that called .bark()

rex = Dog("Rex"); rex.bark()    # prints Rex
\`\`\`

You can technically name it anything (\`def bark(this):\`), but **always call it \`self\`** — it's a strong universal convention.

---

## 🏷️ Attributes — what an object KNOWS

Attributes are variables stored on an object. The most common kind are **instance attributes**, set inside \`__init__\`:

\`\`\`python
class Dog:
    def __init__(self, name):
        self.name = name        # instance attribute
\`\`\`

You read and write them with a dot:

\`\`\`python
rex = Dog("Rex")
print(rex.name)         # read
rex.name = "Rexy"       # write
\`\`\`

You can also add attributes after the object exists — Python is flexible:

\`\`\`python
rex.colour = "brown"    # adds a new attribute on the fly
\`\`\`

(Bonus: \`vars(rex)\` shows every attribute on an object as a dict.)

---

## 🏛️ Class attributes (shared across all instances)

A **class attribute** belongs to the class itself, not any one object. All instances share it.

\`\`\`python
class Dog:
    species = "Canis familiaris"   # class attribute
    def __init__(self, name):
        self.name = name

print(Dog.species)        # via the class
print(Dog("Rex").species) # via an instance — same value
\`\`\`

Use class attributes for values that are the same for **every** object of that class (a constant, a shared counter, a default).

---

## 🎬 Methods — what an object can DO

A **method** is a function defined inside a class. The first parameter is \`self\`. Inside the body you can read/modify the object's attributes.

\`\`\`python
class Dog:
    def __init__(self, name):
        self.name = name
        self.treats = 0
    def give_treat(self):
        self.treats += 1            # changes the object's state
    def is_happy(self):
        return self.treats > 0      # returns a value
\`\`\`

Methods can take extra arguments after \`self\`:

\`\`\`python
class Dog:
    def __init__(self, name): self.name = name
    def fetch(self, toy):
        print(self.name + " runs after the " + toy)

Dog("Rex").fetch("ball")
\`\`\`

---

## ⚙️ Static methods — \`@staticmethod\`

A **static method** belongs to the class but doesn't use \`self\` (or any instance). It's basically a regular function that you put inside the class for organisation.

\`\`\`python
class Math:
    @staticmethod
    def square(x):
        return x * x

print(Math.square(5))   # 25 — no Math() needed
\`\`\`

Use static methods for helper functions that are logically tied to the class but don't need to look at any specific object.

---

## 🏛️ Class methods — \`@classmethod\`

A **class method** receives the class itself as its first argument (named \`cls\` by convention) instead of an instance.

\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    @classmethod
    def puppy(cls, name):
        return cls(name, 0)       # convenient way to make a puppy

p = Dog.puppy("Bella")
print(p.name, p.age)              # Bella 0
\`\`\`

The most common use is **alternative constructors** like \`Dog.puppy(...)\`, \`Date.from_iso_string(...)\`, \`BankAccount.empty()\` — different ways to build the same kind of object.

---

## 🖨️ \`__str__\` — make printing pretty

By default, \`print(dog)\` shows something like \`<__main__.Dog object at 0x10a4b3e80>\`. Useless! Define \`__str__\` to give it a friendly string:

\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name; self.age = age
    def __str__(self):
        return f"{self.name} (age {self.age})"

print(Dog("Rex", 4))     # Rex (age 4)
\`\`\`

\`__repr__\` is similar but meant for *debugging output* — show something unambiguous about the object, often the constructor call.

---

## 🪤 Common pitfalls

- **Forgetting \`self\`** in a method definition: \`def bark():\` (missing \`self\`) — Python crashes with "missing argument" when you call it on an instance.
- **Calling \`__init__\` yourself**: do \`Dog(…)\` not \`Dog.__init__(…)\`.
- **Using mutable default arguments** (\`def __init__(self, items=[])\`) — all instances share the same list. Use \`items=None\` then \`self.items = items or []\` inside.
- **Confusing class attributes with instance attributes**: if you set \`Dog.species\` you change it for every dog; if you set \`rex.species\` you shadow the class one just for \`rex\`.

---

## ✅ Mini-cheat-sheet

| Concept | Syntax |
|---|---|
| Define a class | \`class Dog:\` |
| Constructor | \`def __init__(self, …):\` |
| Instance attribute | \`self.name = name\` |
| Class attribute | declared in the class body (outside any method) |
| Instance method | \`def bark(self, …):\` |
| Static method | \`@staticmethod\` above \`def name(…):\` |
| Class method | \`@classmethod\` above \`def name(cls, …):\` |
| Create object | \`rex = Dog("Rex", 4)\` |
| Read attribute | \`rex.name\` |
| Check type | \`isinstance(rex, Dog)\` |
| Pretty print | define \`__str__\` |
`,

'attributes-and-methods': `# 🎬 Attributes & Methods — Quick Reference

Everything you can do with an object's **data** and **actions**.

---

## 🏷️ Instance attributes — per-object data

Set in \`__init__\` (or anywhere on the object). Each object has its own:

\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

rex = Dog("Rex", 4)
bella = Dog("Bella", 2)
print(rex.name, bella.name)    # Rex Bella — totally independent
\`\`\`

Reading and writing uses the dot:

\`\`\`python
rex.age = 5            # update
print(rex.age)         # read
del rex.age            # remove (rare)
\`\`\`

---

## 🏛️ Class attributes — shared across instances

Defined in the class body (outside any method):

\`\`\`python
class Dog:
    species = "Canis familiaris"
    legs = 4
    def __init__(self, name):
        self.name = name

print(Dog.species)        # accessed via class
print(Dog("Rex").legs)    # also accessed via instance
\`\`\`

Useful for constants, shared defaults, or a class-wide counter:

\`\`\`python
class Dog:
    count = 0
    def __init__(self, name):
        self.name = name
        Dog.count += 1

Dog("Rex"); Dog("Bella"); Dog("Milo")
print(Dog.count)          # 3
\`\`\`

⚠️ **Watch out** for mutable class attributes — they'll be shared between every object, which is rarely what you want.

---

## 🎬 Instance methods — \`self\` required

\`\`\`python
class BankAccount:
    def __init__(self):
        self.balance = 0
    def deposit(self, amount):       # method needs self
        self.balance += amount
    def withdraw(self, amount):
        if amount > self.balance:
            return False             # methods can return anything
        self.balance -= amount
        return True
\`\`\`

The method *belongs to the instance*. Calling \`acct.deposit(50)\` automatically passes \`acct\` as \`self\`.

---

## ⚙️ Static methods — utility functions in the class

A static method **doesn't use \`self\`** (and doesn't have it). It's a normal function nested inside the class because it's logically related.

\`\`\`python
class Math:
    @staticmethod
    def is_even(n):
        return n % 2 == 0

print(Math.is_even(8))   # True — no Math() needed
\`\`\`

Use cases:

- Pure helpers tied to a class but not to any one object.
- Validation rules (\`Email.is_valid(text)\`).
- Conversions (\`Distance.km_to_miles(km)\`).

---

## 🏛️ Class methods — first arg is the class

A class method gets the **class** as its first argument (called \`cls\` by convention) instead of an instance. Useful for **alternative constructors**.

\`\`\`python
class Date:
    def __init__(self, year, month, day):
        self.year, self.month, self.day = year, month, day

    @classmethod
    def today(cls):
        from datetime import date
        d = date.today()
        return cls(d.year, d.month, d.day)

    @classmethod
    def from_string(cls, s):
        y, m, d = map(int, s.split("-"))
        return cls(y, m, d)

print(Date.today().year)
print(Date.from_string("2026-05-30").month)
\`\`\`

You can have **many** constructors via classmethods — handy when there's more than one natural way to build the object.

---

## ✏️ Methods that mutate vs methods that return

Two flavours:

\`\`\`python
class Counter:
    def __init__(self):
        self.value = 0
    def increment(self):        # MUTATES — no return
        self.value += 1
    def doubled(self):          # PURE — returns a new value
        return self.value * 2
\`\`\`

Style tip: avoid having a method that **both** mutates state AND returns something meaningful. It's confusing.

---

## 🪞 \`__str__\` and \`__repr__\` — pretty printing

\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name; self.age = age
    def __str__(self):
        return f"{self.name} (age {self.age})"
    def __repr__(self):
        return f"Dog({self.name!r}, {self.age})"

print(Dog("Rex", 4))       # uses __str__ → "Rex (age 4)"
print([Dog("Rex", 4)])     # uses __repr__ → "[Dog('Rex', 4)]"
\`\`\`

| Method | When it's used |
|---|---|
| \`__str__\` | \`str(x)\`, \`print(x)\` — friendly display |
| \`__repr__\` | \`repr(x)\`, lists in print — unambiguous, often debug-friendly |

If you only write one, write \`__repr__\` — \`__str__\` falls back to it.

---

## ⚖️ Other dunder methods worth knowing

| Dunder | Purpose | Example |
|---|---|---|
| \`__eq__\` | \`a == b\` | so two Dog objects can be compared by name |
| \`__lt__\` | \`a < b\` | enables \`sorted([...dogs...])\` |
| \`__len__\` | \`len(x)\` | make your object \`len\`-able |
| \`__getitem__\` | \`x[0]\` | make your object indexable |
| \`__contains__\` | \`x in y\` | custom \`in\` |
| \`__call__\` | \`x()\` | make the object itself callable |

\`\`\`python
class Playlist:
    def __init__(self):
        self.songs = []
    def __len__(self):
        return len(self.songs)
    def __getitem__(self, i):
        return self.songs[i]

p = Playlist(); p.songs = ["A", "B", "C"]
print(len(p), p[1])     # 3 B
\`\`\`

---

## 🧠 Common gotchas

- **Static method called on instance**: \`Math().is_even(8)\` works but is misleading — call it on the **class**.
- **Forgetting to return** from a method that's supposed to give you a value — Python silently returns \`None\`.
- **Naming clash** between instance attribute and class attribute: setting \`rex.species = "Wolf"\` *only* changes \`rex\`'s view, not the class.
- Using \`@staticmethod\` when you should use a normal function outside the class — only nest if it really belongs there.

---

## ✅ Mini-cheat-sheet

| Need… | Use |
|---|---|
| Per-object data | instance attribute (set in \`__init__\`) |
| Shared constant / counter | class attribute |
| Action that uses object's data | instance method (\`def foo(self):\`) |
| Helper function tied to the class | \`@staticmethod\` |
| Alternative constructor | \`@classmethod def from_…(cls, …)\` |
| Pretty print | \`__str__\` |
| Debug print | \`__repr__\` |
| Custom \`==\` | \`__eq__\` |
| Custom \`len(x)\` | \`__len__\` |
`,

'encapsulation': `# 🚗 Encapsulation — Quick Reference

How to hide an object's internal state and expose a clean, safe interface.

---

## 💡 The idea

When you drive a car, you touch the steering wheel and pedals — you don't reach into the engine. **Encapsulation** is that: keep the inner workings hidden, expose a friendly API.

Why? So calling code can't accidentally break the object (\`account.balance = -9999\`).

---

## 🔓 Public attributes — no protection

By default everything in Python is public:

\`\`\`python
class BankAccount:
    def __init__(self):
        self.balance = 0

acct = BankAccount()
acct.balance = -9999        # 😱 no validation, no protection
\`\`\`

That works but lets anyone bypass your rules. Encapsulation is what stops that.

---

## ⚠️ Single underscore — "internal, please don't touch"

By convention, prefix an attribute with \`_\` to say *"this is internal."* Python doesn't enforce it — it's an honour-system thing every Python coder respects.

\`\`\`python
class BankAccount:
    def __init__(self):
        self._balance = 0        # internal

    def deposit(self, amount):
        if amount < 0: return
        self._balance += amount

    def get_balance(self):
        return self._balance
\`\`\`

You **can** still write \`acct._balance = -9999\`, but a teammate reading your code knows they shouldn't.

---

## 🔒 Double underscore — name mangling

Two leading underscores triggers Python's **name mangling**: the attribute is renamed to \`_ClassName__attr\` behind the scenes.

\`\`\`python
class BankAccount:
    def __init__(self):
        self.__balance = 0    # name-mangled to _BankAccount__balance

acct = BankAccount()
print(acct.__balance)         # 💥 AttributeError
print(acct._BankAccount__balance)   # works (but ugly!)
\`\`\`

Use single underscore by default. Double underscore is mostly for avoiding name clashes in inheritance.

---

## 🪄 \`@property\` — make a method look like an attribute

Writing \`acct.get_balance()\` everywhere is ugly. The \`@property\` decorator lets a method look like an attribute:

\`\`\`python
class BankAccount:
    def __init__(self):
        self._balance = 0

    @property
    def balance(self):           # read like an attribute
        return self._balance

acct = BankAccount()
print(acct.balance)               # NO brackets — calls the method
\`\`\`

Benefits:

- Cleaner syntax — \`acct.balance\` reads like a normal attribute.
- You can later add validation without changing every caller.

---

## 🛡️ Setter properties — validate on write

Add a setter to control how the attribute can be changed:

\`\`\`python
class BankAccount:
    def __init__(self):
        self._balance = 0

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("Balance can't be negative")
        self._balance = value

acct = BankAccount()
acct.balance = 50        # OK — setter runs
acct.balance = -10       # 💥 ValueError
\`\`\`

The decorator chain is: \`@property\` defines the getter, then \`@<name>.setter\` defines the setter for the *same* name.

---

## 🪧 Read-only properties — no setter

A \`@property\` without a setter is **read-only**:

\`\`\`python
class Circle:
    def __init__(self, radius):
        self.radius = radius

    @property
    def area(self):
        return 3.14159 * self.radius * self.radius

c = Circle(5)
print(c.area)         # 78.54...
c.area = 100          # 💥 AttributeError: can't set attribute
\`\`\`

Great for **computed values** (like \`area\` above) where setting wouldn't make sense.

---

## 🧮 Computed properties — fresh value each call

The property runs every time you read it, so the value can depend on other attributes:

\`\`\`python
class Person:
    def __init__(self, first, last):
        self.first = first
        self.last = last

    @property
    def full_name(self):
        return f"{self.first} {self.last}"

p = Person("Sam", "Lee")
print(p.full_name)        # "Sam Lee"
p.last = "Park"
print(p.full_name)        # "Sam Park" — recomputed
\`\`\`

---

## 🌡️ A classic example — Temperature

Store celsius internally; expose **both** \`celsius\` and \`fahrenheit\` as properties:

\`\`\`python
class Temperature:
    def __init__(self, c):
        self._celsius = c

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, v):
        if v < -273.15:
            raise ValueError("Below absolute zero!")
        self._celsius = v

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, f):
        self.celsius = (f - 32) * 5 / 9   # reuse the validated setter

t = Temperature(0)
t.fahrenheit = 212
print(t.celsius)          # 100.0
t.celsius = -500          # 💥 ValueError
\`\`\`

This is **the** textbook encapsulation example: ONE source of truth (\`_celsius\`), TWO views (Celsius + Fahrenheit), validation centralised in one setter.

---

## 🪤 Common gotchas

- Inside the property, **always use \`self._balance\`** (the private name), not \`self.balance\` — otherwise the property calls itself forever (infinite recursion).
- A property setter has the same name as the getter — that's intentional; the \`@balance.setter\` decorator wraps the existing property.
- Don't use \`@property\` for things that are slow — readers expect attribute access to be cheap.

---

## ✅ Mini-cheat-sheet

| Need… | Use |
|---|---|
| Public attribute | just \`self.balance = …\` |
| Mark as internal | prefix \`_\` (\`self._balance\`) |
| Stop accidental write from outside | \`@property\` getter only |
| Read like an attribute, validate on write | \`@property\` + \`@balance.setter\` |
| Computed value | \`@property\` (no setter) |
| Hard-to-collide internal | \`__attr\` (name mangling) |
`,

'inheritance': `# 🧬 Inheritance — Quick Reference

Build new classes on top of existing ones so you don't repeat yourself.

---

## 💡 The idea

A child class **inherits** all the attributes and methods of its parent class for free. You only write what's new or different. Real examples:

- 🐕 Animal → Dog, Cat
- 🚗 Vehicle → Car → ElectricCar
- 🎮 Character → Player, NPC, Boss
- 📱 Widget → Button, TextField, Slider

---

## 🪧 Defining a child class

Put the parent in parentheses:

\`\`\`python
class Animal:
    def eat(self):
        print("munch munch")

class Dog(Animal):     # Dog inherits from Animal
    pass

rex = Dog()
rex.eat()              # works — inherited from Animal!
\`\`\`

\`Dog\` got \`eat\` for free because it inherits from \`Animal\`.

---

## ➕ Adding methods

A child class can add brand-new methods the parent doesn't have:

\`\`\`python
class Animal:
    def eat(self):
        print("munch munch")

class Dog(Animal):
    def bark(self):
        print("Woof!")

class Cat(Animal):
    def purr(self):
        print("Prrr")

Dog().bark()           # works
Cat().purr()           # works
Dog().purr()           # 💥 AttributeError — Dog doesn't have purr
\`\`\`

---

## 🎭 Overriding methods

A child can **replace** a parent method with its own version:

\`\`\`python
class Animal:
    def speak(self):
        return "some animal sound"

class Dog(Animal):
    def speak(self):           # overrides Animal.speak
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow!"

for a in [Animal(), Dog(), Cat()]:
    print(a.speak())           # prints each version
\`\`\`

Python picks the **most specific** version: if a Dog has \`speak\`, that's the one used; otherwise it falls back to Animal's.

---

## 🪜 \`super()\` — call the parent's version

Sometimes you want to *extend* the parent's behaviour rather than replace it. Call \`super().method()\` to invoke the parent's version, then add your bit:

\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name
    def describe(self):
        return f"I am {self.name}"

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)      # let Animal set name
        self.breed = breed          # then add my own
    def describe(self):
        return super().describe() + f" (a {self.breed})"

print(Dog("Rex", "Labrador").describe())
# I am Rex (a Labrador)
\`\`\`

\`super()\` is most commonly used inside \`__init__\` and overridden methods.

---

## 🪜 Multi-level inheritance

A chain works exactly like you'd expect:

\`\`\`python
class Vehicle:
    def __init__(self, wheels):
        self.wheels = wheels

class Car(Vehicle):
    def __init__(self, fuel):
        super().__init__(4)
        self.fuel = fuel

class ElectricCar(Car):
    def __init__(self, battery_kwh):
        super().__init__("electric")
        self.battery_kwh = battery_kwh

tesla = ElectricCar(75)
print(tesla.wheels, tesla.fuel, tesla.battery_kwh)
# 4 electric 75
\`\`\`

Each \`super().__init__(...)\` walks up one level — and each level adds a little.

---

## 🔍 \`isinstance\` and \`issubclass\`

Ask whether an object belongs to a class:

\`\`\`python
class Animal: pass
class Dog(Animal): pass

rex = Dog()
print(isinstance(rex, Dog))      # True
print(isinstance(rex, Animal))   # True (Dog IS an Animal)
print(issubclass(Dog, Animal))   # True
\`\`\`

Prefer \`isinstance\` over \`type(x) == Dog\` — \`isinstance\` understands inheritance, raw \`type\` doesn't.

---

## 🧬 Multiple inheritance (use sparingly)

Python lets a class inherit from more than one parent:

\`\`\`python
class Swimmer:
    def swim(self): print("splash")
class Runner:
    def run(self): print("zoom")

class Triathlete(Swimmer, Runner):
    pass

t = Triathlete()
t.swim()
t.run()
\`\`\`

Powerful but tricky — different parents might define the same method, and Python has to pick one. The order it follows is called the **Method Resolution Order (MRO)**.

\`\`\`python
print(Triathlete.__mro__)
# (<class 'Triathlete'>, <class 'Swimmer'>, <class 'Runner'>, <class 'object'>)
\`\`\`

Rule of thumb: avoid multiple inheritance unless you really need it. **Composition** (next module) is often clearer.

---

## 🪞 \`object\` — the ultimate parent

Every Python class inherits from \`object\` automatically (even if you don't say so). That's where \`__str__\`, \`__repr__\`, \`__eq__\`, etc. come from.

\`\`\`python
class A: pass
print(A.__mro__)        # (<class 'A'>, <class 'object'>)
\`\`\`

---

## 🛑 Abstract base classes — "you MUST override this"

If you want subclasses to be **forced** to implement a method, use \`abc\`:

\`\`\`python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side * self.side

print(Square(4).area())  # 16
Shape()                  # 💥 TypeError: can't instantiate abstract class
\`\`\`

This is *enforced* — Python refuses to make a \`Shape\` directly, and refuses to make any subclass that hasn't overridden \`area\`.

---

## 🪤 Common gotchas

- **Forgetting \`super().__init__()\`** in the child's \`__init__\` — the parent's setup never runs and the parent's attributes don't exist.
- **Overriding with a different signature** (different parameters) — works but can surprise callers expecting the parent's shape.
- **Inheriting "just because"** — if it's not really an *is-a* relationship, use composition (HAS-A) instead.

---

## ✅ Mini-cheat-sheet

| Need… | Use |
|---|---|
| Child class | \`class Dog(Animal):\` |
| Call parent's method | \`super().method(…)\` |
| Override parent's method | redefine it on the child |
| Check is-a | \`isinstance(rex, Animal)\` |
| Force subclasses to implement | \`abc.ABC\` + \`@abstractmethod\` |
| See lookup chain | \`Class.__mro__\` |
`,

'polymorphism': `# 🎭 Polymorphism — Quick Reference

"Many forms" — the same method call doing different things depending on the object.

---

## 💡 The idea

You have a list of mixed shapes. You loop through and call \`.area()\` on each one. Python figures out *which class's* \`area\` to run for each object. You don't write any \`if isinstance(...)\` — that's polymorphism.

\`\`\`python
for shape in shapes:
    print(shape.area())     # works for Circle, Square, Triangle, …
\`\`\`

---

## 🪞 Polymorphism via inheritance

Define a common method on a parent, override it on each child:

\`\`\`python
class Animal:
    def speak(self):
        return "some sound"

class Dog(Animal):
    def speak(self): return "Woof!"

class Cat(Animal):
    def speak(self): return "Meow!"

for a in [Dog(), Cat(), Animal()]:
    print(a.speak())
# Woof!
# Meow!
# some sound
\`\`\`

The looping code didn't change when you added Cat. **Add a new animal — no other code is touched.** That's the magic.

---

## 🪞 Polymorphism without inheritance — duck typing

> "If it walks like a duck and quacks like a duck, treat it like a duck."

Python doesn't care about the *type*. It cares whether the object **has the method you're calling**.

\`\`\`python
class Duck:
    def quack(self):
        return "Quack!"

class Person:
    def quack(self):
        return "I'm a duck, I guess?"

def make_it_quack(thing):
    return thing.quack()

print(make_it_quack(Duck()))
print(make_it_quack(Person()))
\`\`\`

Neither class inherits from the other. They just happen to both define \`quack\`. Python is fine with that — and it's a defining feature of the language.

---

## 🛡️ Safe duck typing — \`hasattr\` and \`try / except\`

If you're not sure the object has the method:

\`\`\`python
class Rock: pass
class Duck:
    def quack(self): return "Quack!"

# Option A — ask first
for x in [Duck(), Rock()]:
    if hasattr(x, "quack"):
        print(x.quack())
    else:
        print("can't quack")

# Option B — Pythonic "easier to ask forgiveness than permission"
for x in [Duck(), Rock()]:
    try:
        print(x.quack())
    except AttributeError:
        print("not a quacker")
\`\`\`

Option B is the more Pythonic style.

---

## 🪞 A real example — media player

Every media kind has its own \`play()\`. The playlist just loops:

\`\`\`python
class Song:
    def __init__(self, name): self.name = name
    def play(self): print("🎵", self.name)

class Video:
    def __init__(self, name): self.name = name
    def play(self): print("📺", self.name)

class Podcast:
    def __init__(self, name): self.name = name
    def play(self): print("🎙️ ", self.name)

playlist = [Song("Espresso"), Video("Cat clip"), Podcast("Tech Talk")]
for item in playlist:
    item.play()
\`\`\`

Add a new media type? Just give it a \`play\` method. The playlist loop never changes. This is the **Open/Closed Principle** at work — code is *open to extension, closed to modification*.

---

## ➕ Operator overloading — polymorphism on built-in operators

Python's operators (\`+\`, \`==\`, \`<\`, \`len\`) call special methods on your object. Define them to make your objects work with the operators:

\`\`\`python
class Money:
    def __init__(self, amount):
        self.amount = amount
    def __add__(self, other):                # enables Money + Money
        return Money(self.amount + other.amount)
    def __eq__(self, other):                 # enables ==
        return self.amount == other.amount
    def __lt__(self, other):                 # enables <
        return self.amount < other.amount
    def __repr__(self):
        return f"Money({self.amount})"

a = Money(50); b = Money(30)
print(a + b)                # Money(80)
print(a == Money(50))       # True
print(sorted([a, b]))       # [Money(30), Money(50)]
\`\`\`

Common operator dunders:

| Operator | Dunder |
|---|---|
| \`+\` | \`__add__\` |
| \`-\` | \`__sub__\` |
| \`*\` | \`__mul__\` |
| \`==\` | \`__eq__\` |
| \`<\` | \`__lt__\` |
| \`>\` | \`__gt__\` |
| \`len(x)\` | \`__len__\` |
| \`x[i]\` | \`__getitem__\` |
| \`in\` | \`__contains__\` |
| \`x()\` (callable) | \`__call__\` |

---

## 🛑 Abstract methods — force a polymorphic contract

When you want a parent to *insist* every child implement \`speak\` (or whatever):

\`\`\`python
from abc import ABC, abstractmethod

class Animal(ABC):
    @abstractmethod
    def speak(self): ...

class Dog(Animal):
    def speak(self): return "Woof"

Animal()    # 💥 — can't instantiate abstract class
\`\`\`

This is useful for libraries / large codebases where you want to **enforce** a polymorphic interface.

---

## 🪤 Common gotchas

- **Inconsistent return types**: if one \`speak\` returns a string and another prints directly, callers can't rely on polymorphism. Pick one shape.
- **Confusing duck typing with inheritance** — both let you call the same method on different types; duck typing just doesn't need a shared parent.
- **Calling \`isinstance\` everywhere defeats polymorphism**. Trust the method.

---

## ✅ Mini-cheat-sheet

| Need… | Use |
|---|---|
| Same method, different behaviour | override in each child |
| No need for shared parent | duck typing — just define the method |
| Safely call a method that might not exist | \`hasattr\` or \`try / except AttributeError\` |
| Make \`==\`, \`+\`, \`len()\`, etc. work | operator dunders (\`__eq__\`, \`__add__\`, \`__len__\`, …) |
| Force every subclass to implement a method | \`abc.ABC\` + \`@abstractmethod\` |
`,

'composition': `# 🧩 Composition — Quick Reference

"Has-a" relationships — building complex things from smaller things.

---

## 💡 The idea

Inheritance is **is-a**: a Dog IS-AN Animal. **Composition** is **has-a**: a Car HAS-AN Engine, a Computer HAS-A CPU + RAM + Disk, a School HAS Classrooms.

You build a bigger object by *storing other objects inside it as attributes*. No inheritance, no complicated class hierarchy.

---

## 🪧 The simplest example

\`\`\`python
class Engine:
    def __init__(self, hp):
        self.horsepower = hp

class Car:
    def __init__(self, name, engine):
        self.name = name
        self.engine = engine           # composition!

mini = Car("Mini", Engine(150))
print(mini.engine.horsepower)         # 150
\`\`\`

The Car HAS an Engine. It doesn't inherit from Engine (a Car is not a kind of Engine). The Engine is just *stored* as an attribute.

---

## ⚖️ Composition vs inheritance — which to use?

| Question | Use |
|---|---|
| Is X a *kind of* Y? | inheritance |
| Does X *contain* a Y? | composition |
| Could X swap its Y for a different one later? | composition |
| Do you only need a few methods from Y? | composition |

There's a famous coding rule: **"prefer composition over inheritance"**. Inheritance is rigid (you can't easily swap a parent at runtime); composition is flexible (just swap the inner object).

---

## 🔄 The "swap the engine" benefit

Composition lets you replace a part without rebuilding the whole:

\`\`\`python
class Engine:
    def __init__(self, hp, kind="petrol"):
        self.hp = hp; self.kind = kind

class Car:
    def __init__(self, name, engine):
        self.name = name; self.engine = engine

my_car = Car("Mini", Engine(150, "petrol"))
my_car.engine = Engine(250, "electric")    # 🔋 instant upgrade
print(my_car.engine.kind, my_car.engine.hp)
\`\`\`

Try doing that with inheritance — you can't reasonably change a parent class at runtime.

---

## 🏗️ Composing complex objects

A real example — a computer is built from parts:

\`\`\`python
class CPU:
    def __init__(self, ghz): self.ghz = ghz
class RAM:
    def __init__(self, gb):  self.gb = gb
class Disk:
    def __init__(self, gb):  self.gb = gb

class Computer:
    def __init__(self, cpu, ram, disk):
        self.cpu = cpu
        self.ram = ram
        self.disk = disk
    def describe(self):
        return f"{self.cpu.ghz}GHz / {self.ram.gb}GB / {self.disk.gb}GB"

print(Computer(CPU(3.2), RAM(16), Disk(512)).describe())
# 3.2GHz / 16GB / 512GB
\`\`\`

Each part is its own little class. The big class just holds them and uses them.

---

## 🏫 Composition all the way down

\`\`\`python
class Student:
    def __init__(self, name, grade):
        self.name = name; self.grade = grade

class Classroom:
    def __init__(self, room):
        self.room = room
        self.students = []
    def add(self, student):
        self.students.append(student)

class School:
    def __init__(self, name):
        self.name = name
        self.classrooms = []
    def add(self, classroom):
        self.classrooms.append(classroom)
    def total_students(self):
        return sum(len(c.students) for c in self.classrooms)
\`\`\`

\`School\` → \`Classroom\` → \`Student\`. Three small classes, each does one thing. The big behaviour (count every student across the school) lives in the level that needs it.

---

## 🧺 Composition vs aggregation

Two flavours:

- **Composition** — the parts can't exist without the whole. Killing the Car kills its Engine.
- **Aggregation** — the parts are independent. A School "has" Students, but Students exist outside the School too.

In Python both look the same in code — it's a *design distinction*. Mostly people just say "composition."

---

## 💉 Dependency injection — pass dependencies in

Instead of a class creating its own dependencies, pass them in. That's **dependency injection**, and it's a sibling of composition.

\`\`\`python
# ❌ harder to test — the Car can ONLY ever have this exact engine
class Car:
    def __init__(self):
        self.engine = Engine(150)   # creates its own

# ✅ flexible — caller decides which engine
class Car:
    def __init__(self, engine):
        self.engine = engine        # accepts what's passed in
\`\`\`

The second version is easier to test (pass a fake engine!) and easier to extend (any engine works).

---

## 🪞 Composition + polymorphism = real power

\`\`\`python
class GasEngine:
    def start(self): return "vroom"
class ElectricEngine:
    def start(self): return "hum"

class Car:
    def __init__(self, engine):
        self.engine = engine
    def go(self):
        print(self.engine.start())

Car(GasEngine()).go()       # vroom
Car(ElectricEngine()).go()  # hum
\`\`\`

The Car doesn't know which kind of engine it has — and doesn't need to. Both engines have a \`start\` method (duck typing!), so the Car just calls it. Polymorphism is the *interface*, composition is the *structure*.

---

## 🪤 Common gotchas

- **Over-engineering** — don't break trivial classes into 5 pieces just because you can.
- **Tight coupling** — if the bigger object pokes deep into its inner objects (\`car.engine.cylinders.firstone.size\`), that's a smell. Add a method on Engine or a property to keep the API clean.
- **Hidden composition** — passing strings/dicts and converting them inside is composition in disguise but messier. If you find yourself doing it, make a real class.

---

## ✅ Mini-cheat-sheet

| Concept | What |
|---|---|
| Composition | object HAS another object as an attribute |
| Aggregation | composition where the part has independent life |
| Dependency injection | pass dependencies in, don't construct them inside |
| When to use vs inheritance | when "has-a" fits and you want flexibility |
| When to combine with polymorphism | when the inner part has variants (gas vs electric engine) |
| Famous rule | "Prefer composition over inheritance" |
`,

};

// ────────────────────────────────────────────────────────────────────
// Apply
// ────────────────────────────────────────────────────────────────────

const course = JSON.parse(readFileSync(FILE, 'utf8'));
let updated = 0;
let missing = 0;
for (const mod of course.modules) {
  const ref = QR[mod.slug];
  if (ref) {
    mod.quickReference = ref;
    updated++;
  } else {
    console.warn(`  ⚠️  no quick reference for slug "${mod.slug}"`);
    missing++;
  }
}
writeFileSync(FILE, JSON.stringify(course, null, 2) + '\n');
console.log(`✏️  Updated ${updated} modules in ${FILE}${missing ? `; ${missing} missing` : ''}`);
