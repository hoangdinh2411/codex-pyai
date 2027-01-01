import { ModuleData } from "./types";

export const MODULES_01_TO_06: Record<string, ModuleData> = {
  "01": {
    id: "01",
    title: "Hello, World",
    intro:
      "Goal: Your first program runs, and your repository is on GitHub. Along the way, a short map of the AI field.",
    objectives: [
      "Understand how the course works and how you are assessed (Digital Exam + Project).",
      "Place AI, machine learning, deep learning, and language models in context.",
      "Set up Python, an editor (VS Code or PyCharm), Git, Git Credential Manager, and a virtual environment (.venv).",
      "Push your first Python program to a private GitHub repository.",
    ],
    steps: [
      {
        id: "overview",
        number: 1,
        title: "Overview",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Welcome to Module 01. By the end of this module you will have Python, Git, and your editor configured, a virtual environment active, and your first program pushed to GitHub.",
          },
          {
            type: "callout",
            variant: "note",
            title: "NOTE",
            paragraphs: [
              "Each module has two views: **Guide** (interactive step-by-step list and map) and **Full page** (everything on one scrollable page). Switch anytime in the top-right corner.",
            ],
          },
          {
            type: "p",
            text: "Your project repository starts small: `README.md`, `.gitignore`, `check_environment.py`, and `first_program.py`, plus optional `docs/` and `practice/` folders.",
          },
        ],
      },
      {
        id: "before-you-start",
        number: 2,
        title: "Before You Start",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "You need a computer where you can install programs, a free GitHub account, and time to work through the steps. Nothing needs to be purchased.",
          },
          {
            type: "callout",
            variant: "tip",
            title: "TIP",
            paragraphs: [
              "Two things are graded in this course: **The Digital Exam** (`IG` / `G`) and **The Project** (`IG` / `G` / `VG`). Read **The Project** page early so you know what you are building toward.",
            ],
          },
        ],
      },
      {
        id: "the-ai-landscape",
        number: 3,
        title: "The AI Landscape",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Artificial intelligence is the broad field. Inside it sits **Machine Learning** (systems that learn patterns from data instead of following hand-written rules). Inside ML sits **Deep Learning** (multi-layer neural networks), and inside deep learning sit **Language Models** (models trained on huge collections of text).",
          },
          {
            type: "table",
            headers: ["Everyday AI", "What it predicts", "Cost of a mistake"],
            rows: [
              ["Streaming / shop recommendations", "What you might watch or buy next", "Low (you scroll past)"],
              ["Email spam filter", "Whether an email is spam", "Medium (a real email hidden in spam)"],
              ["Bank fraud detection", "Whether a transaction is fraudulent", "High (blocked card or stolen money)"],
              ["Maps ETA", "Travel time on a route", "Medium (arriving late)"],
            ],
          },
          {
            type: "h3",
            text: "The 7-Step AI Project Loop",
          },
          {
            type: "ol",
            items: [
              "**Ask the question**: Decide what the model should predict and for whom.",
              "**Collect**: Gather the data.",
              "**Prepare**: Clean missing values, fix types, and handle errors.",
              "**Explore**: Inspect distributions and relationships with charts and statistics.",
              "**Train**: Fit a machine learning model on training examples.",
              "**Evaluate**: Measure how well the model performs on held-out data (often loops back to Prepare).",
              "**Make it usable**: Save the model and build a script or interface others can run.",
            ],
          },
        ],
      },
      {
        id: "set-up-your-computer",
        number: 4,
        title: "Set Up Your Computer",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Install Python 3.14 (3.12–3.15 also work), an editor (VS Code or PyCharm), Git, and Git Credential Manager. See the **Software** page for download links.",
          },
          {
            type: "os-tabs",
            macLinux: {
              text: "Open Terminal and verify Python and Git:",
              code: "python3 --version\ngit --version",
              language: "Terminal",
            },
            windows: {
              text: "Open Git Bash and verify Python and Git:",
              code: "python --version\ngit --version",
              language: "Terminal (Git Bash)",
            },
          },
          {
            type: "code",
            code: 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"\ngit config --global --list',
            language: "Terminal",
            explain: [
              "`user.name` and `user.email` label every commit you make in Git.",
              "You can use your GitHub noreply email if you prefer to keep your personal email private.",
            ],
          },
        ],
      },
      {
        id: "your-project-folder-and-a-virtual-environment",
        number: 5,
        title: "Your Project Folder and a Virtual Environment",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Create a dedicated folder for your project, open it in your editor, and create a `.venv` virtual environment so this project's packages stay isolated.",
          },
          {
            type: "os-tabs",
            macLinux: {
              code: "mkdir ~/python-ai-project\ncd ~/python-ai-project\npython3 -m venv .venv\nsource .venv/bin/activate",
              language: "Terminal",
            },
            windows: {
              code: "mkdir ~/python-ai-project\ncd ~/python-ai-project\npython -m venv .venv\nsource .venv/Scripts/activate",
              language: "Terminal (Git Bash)",
            },
          },
          {
            type: "downloads",
            title: "Download environment check script",
            files: [
              {
                label: "check_environment.py",
                href: "/files/module-01/check_environment.py",
                description: "Verifies your Python version, active .venv, and Git configuration",
              },
            ],
          },
          {
            type: "code",
            code: "python check_environment.py",
            language: "Terminal",
            explain: [
              "Run this inside your active `.venv` — every check should print `ok`.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "WARNING",
            paragraphs: [
              "Always activate `.venv` when you open a new terminal. Your prompt should show `(.venv)` before you install packages or run Python.",
            ],
          },
        ],
      },
      {
        id: "your-repository",
        number: 6,
        title: "Your Repository",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Create `README.md` (`# python-ai-project`) and `.gitignore` so `.venv/` and editor files are never committed to Git.",
          },
          {
            type: "code",
            code: ".venv/\n__pycache__/\n.DS_Store\nThumbs.db\n.vscode/\n.idea/",
            language: ".gitignore",
          },
          {
            type: "code",
            code: 'git init -b main\ngit status\ngit add README.md .gitignore\ngit commit -m "Initial commit"\ngit remote add origin https://github.com/YOUR_USERNAME/python-ai-project.git\ngit push -u origin main',
            language: "Terminal",
          },
        ],
      },
      {
        id: "your-first-program",
        number: 7,
        title: "Your First Program",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Create `first_program.py` and build it up from `print(\"Hello, World\")` to grouping apartment prices by district and computing medians with Python's standard library.",
          },
          {
            type: "code",
            code: 'from statistics import median\n\napartments = [\n    {"district": "Majorna", "living_area": 68, "price": 3_350_000},\n    {"district": "Majorna", "living_area": 52, "price": 2_540_000},\n    {"district": "Angered", "living_area": 74, "price": 1_840_000},\n    {"district": "Centrum", "living_area": 85, "price": 5_550_000},\n]\n\nprices_by_district: dict[str, list[int]] = {}\nfor apartment in apartments:\n    district = apartment["district"]\n    prices_by_district.setdefault(district, []).append(apartment["price"])\n\nfor district, prices in prices_by_district.items():\n    print(f"{district}: median price {median(prices):,.0f} SEK")',
            language: "Python",
            explain: [
              "`from statistics import median` imports a built-in function from Python's standard library.",
              "`:,.0f` formats a number with thousand-separator commas and zero decimal places.",
            ],
          },
          {
            type: "code",
            code: 'git add first_program.py\ngit commit -m "Add the first program"\ngit push',
            language: "Terminal",
          },
        ],
      },
      {
        id: "your-project-this-module",
        number: 8,
        title: "Your Project This Module",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Verify your repository has `README.md`, `.gitignore`, and `first_program.py` pushed to GitHub. Optionally write 3 sentences in `README.md` describing a domain you might explore for your project.",
          },
        ],
      },
      {
        id: "theory-in-brief",
        title: "Theory in Brief",
        kind: "theory",
        badge: "Theory",
        blocks: [
          {
            type: "ul",
            items: [
              "**AI hierarchy**: Language models sit inside deep learning, which sits inside machine learning, which sits inside AI.",
              "**Training vs. Predicting**: Training finds patterns from past examples; predicting (inference) applies those patterns to new inputs.",
              "**7-step loop**: Ask -> Collect -> Prepare -> Explore -> Train -> Evaluate -> Make it usable.",
              "**Standard library**: Built-in modules like `statistics` come with Python; third-party tools like `pandas` are installed into `.venv`.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [
          {
            type: "p",
            text: "Test your understanding of Module 01 with these 8 exam-style questions.",
          },
        ],
      },
      {
        id: "summary",
        title: "Summary",
        kind: "summary",
        badge: "Key points",
        blocks: [
          {
            type: "ul",
            items: [
              "Only The Digital Exam and The Project are graded.",
              "A learned model is never 100% accurate—the cost of mistakes matters.",
              "Keep one `.venv` per project and never commit `.venv/` to Git.",
              "Read Python tracebacks from the bottom line upward.",
            ],
          },
        ],
      },
    ],
    optionalItems: [
      {
        id: "teachable-machine",
        title: "Train a Model in Your Browser",
        kind: "optional",
        optionalTag: "after Self-Check",
        blocks: [
          {
            type: "p",
            text: "Try Google Teachable Machine (`teachablemachine.withgoogle.com`) to train an image or sound classifier in 2–3 classes directly in your browser and observe how training examples affect predictions.",
          },
        ],
      },
      {
        id: "checklist",
        title: "Checklist",
        kind: "optional",
        optionalTag: "after Self-Check",
        blocks: [
          {
            type: "checklist",
            scopeKey: "01",
            items: [
              { id: "c1", label: "I know how the course is graded (Digital Exam + Project)." },
              { id: "c2", label: "I can explain the difference between AI, ML, Deep Learning, and LLMs." },
              { id: "c3", label: "I can explain training vs. predicting (inference)." },
              { id: "c4", label: "I know the 7-step AI project loop." },
              { id: "c5", label: "My .venv is created and activated." },
              { id: "c6", label: "My first_program.py runs and is pushed to GitHub." },
            ],
          },
        ],
      },
      {
        id: "going-further",
        title: "Going Further",
        kind: "optional",
        optionalTag: "after step 5",
        blocks: [
          {
            type: "p",
            text: "**Why Python Is the Language of AI**: Heavy numerical libraries (NumPy, pandas, scikit-learn) run C/C++/Fortran under the hood while giving you clean, readable Python on top.",
          },
        ],
      },
    ],
    quiz: [
      {
        question: "Which of these sits inside all the others?",
        options: [
          { key: "A", text: "Artificial intelligence" },
          { key: "B", text: "Machine learning" },
          { key: "C", text: "Deep learning" },
          { key: "D", text: "Language models" },
        ],
        correct: "D",
        explanation: "Language models sit inside deep learning, which sits inside machine learning, which sits inside AI.",
      },
      {
        question: "A model has learned from thousands of apartment sales. You show it a new apartment, and it gives a price. What is the model doing?",
        options: [
          { key: "A", text: "Training" },
          { key: "B", text: "Predicting" },
          { key: "C", text: "Collecting data" },
          { key: "D", text: "Cleaning the data" },
        ],
        correct: "B",
        explanation: "Using a learned pattern on new input is predicting (inference); training is finding the pattern.",
      },
      {
        question: "A streaming service suggests a film you might like. What has it learned from?",
        options: [
          { key: "A", text: "A rule a person wrote for each film" },
          { key: "B", text: "A list of the newest films" },
          { key: "C", text: "What you and many others watched before" },
          { key: "D", text: "Nothing, the suggestion is random" },
        ],
        correct: "C",
        explanation: "The model learned a pattern from what similar users watched previously.",
      },
      {
        question: "A spam filter sometimes puts a real message among the spam. Why can that happen?",
        options: [
          { key: "A", text: "The filter is broken, and needs to be installed again" },
          { key: "B", text: "A learned pattern is never the whole truth" },
          { key: "C", text: "Email cannot be used for machine learning" },
          { key: "D", text: "Someone wrote the wrong rule by hand" },
        ],
        correct: "B",
        explanation: "Learned patterns never cover every edge case; that is why the cost of mistakes matters.",
      },
      {
        question: "What does the model in a chatbot learn from?",
        options: [
          { key: "A", text: "Rules for grammar, written by hand" },
          { key: "B", text: "Pictures with labels" },
          { key: "C", text: "Huge collections of text" },
          { key: "D", text: "The files on your own computer" },
        ],
        correct: "C",
        explanation: "Language models learn from huge collections of text which words tend to follow.",
      },
      {
        question: "Your first program found the median price without installing anything. Where did the median function come from?",
        options: [
          { key: "A", text: "A package downloaded from the internet" },
          { key: "B", text: "Python's standard library" },
          { key: "C", text: "The editor, VS Code" },
          { key: "D", text: "GitHub" },
        ],
        correct: "B",
        explanation: "`statistics` is part of Python's built-in standard library; third-party packages like `pandas` must be installed.",
      },
      {
        question: "What is the first step in the workflow of an AI project?",
        options: [
          { key: "A", text: "Ask the question" },
          { key: "B", text: "Collect the data" },
          { key: "C", text: "Train a model" },
          { key: "D", text: "Make it usable" },
        ],
        correct: "A",
        explanation: "Everything else depends on what the model should predict and for whom.",
      },
      {
        question: "You draw a chart of the prices before any model exists. Which step is that?",
        options: [
          { key: "A", text: "Evaluate" },
          { key: "B", text: "Collect" },
          { key: "C", text: "Make it usable" },
          { key: "D", text: "Explore" },
        ],
        correct: "D",
        explanation: "Exploring data happens before training; evaluating happens after training on held-out data.",
      },
    ],
  },

  "02": {
    id: "02",
    title: "Python Essentials",
    intro:
      "Goal: You write the Python the rest of the course uses. Most of it you know from another language, written differently.",
    objectives: [
      "Work with core Python types (int, float, str, bool, None) and f-strings.",
      "Choose between list, tuple, dict, and set, and write list comprehensions.",
      "Write functions with assert checks and use standard library modules (csv, json, pathlib, statistics, collections).",
      "Read CSV files safely and interpret common Python errors bottom-up.",
    ],
    steps: [
      {
        id: "overview",
        number: 1,
        title: "Overview",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "This module covers the Python syntax and standard library tools used throughout the rest of the course, plus 18 optional practice tasks.",
          },
        ],
      },
      {
        id: "before-you-start",
        number: 2,
        title: "Before You Start",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Activate your `.venv` and create `practice/module_02/apartments.py` and `practice/data/apartments_small.csv` to practice with realistic Gothenburg apartment listings.",
          },
        ],
      },
      {
        id: "python-next-to-c-and-java",
        number: 3,
        title: "Python Next to C# and Java",
        kind: "step",
        blocks: [
          {
            type: "table",
            headers: ["Concept", "C# / Java", "Python"],
            rows: [
              ["Empty value", "`null`", "`None`"],
              ["Code blocks", "`{ ... }`", "`:` and 4-space indentation"],
              ["Else-if", "`else if`", "`elif`"],
              ["For-each loop", "`foreach (var x in items)`", "`for x in items:`"],
              ["Function", "`int add(int a, int b)`", "`def add(a, b):`"],
              ["String formatting", "`$\"{x:N0}\"`", "`f\"{x:,.0f}\"`"],
            ],
          },
        ],
      },
      {
        id: "what-you-need-to-know",
        number: 4,
        title: "What You Need to Know",
        kind: "step",
        blocks: [
          {
            type: "h3",
            text: "Collections & Comprehensions",
          },
          {
            type: "code",
            code: 'prices = [2_453_000, 1_890_000, 3_200_000]\nlocation = (57.7089, 11.9746)  # immutable tuple\ndistricts = {a["district"] for a in apartments}  # unique set\n\n# List comprehension\naffordable = [a for a in apartments if a["price"] <= 2_000_000]\n\n# Safe dictionary lookup\nbalcony = apartments[0].get("balcony", "unknown")',
            language: "Python",
          },
          {
            type: "h3",
            text: "Reading a CSV File with the Standard Library",
          },
          {
            type: "code",
            code: 'import csv\nfrom pathlib import Path\n\npath = Path("practice") / "data" / "apartments_small.csv"\nwith open(path, encoding="utf-8", newline="") as file:\n    rows = list(csv.DictReader(file))\n\n# csv values are strings—convert before math!\nfirst_price = int(rows[0]["price"])',
            language: "Python",
            explain: [
              "`pathlib.Path` builds OS-independent file paths.",
              "`csv.DictReader` yields every column as a `str`, so convert numbers with `int()` or `float()`.",
            ],
          },
        ],
      },
      {
        id: "your-project-this-module",
        number: 5,
        title: "Your Project This Module",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'git add practice\ngit commit -m "Add the Module 02 practice"\ngit push',
            language: "Terminal",
          },
        ],
      },
      {
        id: "theory-in-brief",
        title: "Theory in Brief",
        kind: "theory",
        badge: "Theory",
        blocks: [
          {
            type: "ul",
            items: [
              "`list` is mutable; `tuple` is immutable; `dict` maps keys to values; `set` stores unique items.",
              "Use `.get(key, default)` when a dictionary key might be missing.",
              "`csv` is in Python's standard library; `pandas` is installed separately via `pip`.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "7 quick questions on Python essentials." }],
      },
      {
        id: "summary",
        title: "Summary",
        kind: "summary",
        badge: "Key points",
        blocks: [
          {
            type: "ul",
            items: [
              "Indentation defines blocks in Python.",
              "Convert strings from `csv.DictReader` with `int()` or `float()` before comparing or doing math.",
              "Always read tracebacks from the last line upward.",
            ],
          },
        ],
      },
    ],
    optionalItems: [
      {
        id: "python-tutor",
        title: "Watch a Loop Run, Step by Step",
        kind: "optional",
        optionalTag: "after step 4",
        blocks: [
          {
            type: "p",
            text: "Paste a small 2-apartment list and loop into `pythontutor.com` to watch variables and references update line by line.",
          },
        ],
      },
      {
        id: "checklist",
        title: "Checklist",
        kind: "optional",
        optionalTag: "after Self-Check",
        blocks: [
          {
            type: "checklist",
            scopeKey: "02",
            items: [
              { id: "c1", label: "I know Python's 5 core types (int, float, str, bool, None)." },
              { id: "c2", label: "I know when to use list, tuple, dict, and set." },
              { id: "c3", label: "I can write functions with assert checks." },
              { id: "c4", label: "I can read a CSV with csv.DictReader and convert numeric strings." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "You want to read a CSV file in your program. What do you need to install?",
        options: [
          { key: "A", text: "The pandas package, with pip" },
          { key: "B", text: "Nothing, csv is in the standard library" },
          { key: "C", text: "A CSV extension for VS Code" },
          { key: "D", text: "A newer version of Python" },
        ],
        correct: "B",
        explanation: "`csv` is built into Python's standard library.",
      },
      {
        question: "An apartment has two and a half rooms. Which type holds a number with decimals?",
        options: [
          { key: "A", text: "int" },
          { key: "B", text: "str" },
          { key: "C", text: "float" },
          { key: "D", text: "bool" },
        ],
        correct: "C",
        explanation: "`float` holds decimal numbers like `2.5`.",
      },
      {
        question: "In C# a block is written in curly braces. What shows a block in Python?",
        options: [
          { key: "A", text: "A colon, and the lines under it indented" },
          { key: "B", text: "Curly braces, the same as in C#" },
          { key: "C", text: "A semicolon at the end of each line" },
          { key: "D", text: "The word end after the last line" },
        ],
        correct: "A",
        explanation: "Python uses a colon `:` followed by 4-space indentation.",
      },
      {
        question: "A position on a map is two numbers that must never change. Which type fits best?",
        options: [
          { key: "A", text: "A list" },
          { key: "B", text: "A set" },
          { key: "C", text: "A dictionary" },
          { key: "D", text: "A tuple" },
        ],
        correct: "D",
        explanation: "A `tuple` is immutable and cannot be changed after creation.",
      },
      {
        question: 'You get an apartment\'s price with apartment["price"]. What is "price" in that line?',
        options: [
          { key: "A", text: "An index, the position in a list" },
          { key: "B", text: "A key" },
          { key: "C", text: "A type" },
          { key: "D", text: "A method" },
        ],
        correct: "B",
        explanation: "Dictionaries map keys (like `\"price\"`) to values.",
      },
      {
        question: "A program reads prices from a CSV file with csv, compares one with 1,000,000, and stops with a TypeError. Why?",
        options: [
          { key: "A", text: "The file has too many rows" },
          { key: "B", text: "The number must be written with commas" },
          { key: "C", text: "The price is text, not a number" },
          { key: "D", text: "csv reads only the first column" },
        ],
        correct: "C",
        explanation: "`csv` reads every cell as `str`; convert with `int(row[\"price\"])`.",
      },
      {
        question: "A program stops and prints a long error message. Where do you start reading?",
        options: [
          { key: "A", text: "At the first line" },
          { key: "B", text: "At the line that says Traceback" },
          { key: "C", text: "At the last line" },
          { key: "D", text: "At the line with the file's path" },
        ],
        correct: "C",
        explanation: "The last line states the error type and message; the lines above show the call stack.",
      },
    ],
  },

  "03": {
    id: "03",
    title: "OOP: Fundamentals",
    intro:
      "Goal: You write your own classes, and make one inherit from another. A class keeps data and the code that works on it together, and can stop wrong data before it gets in.",
    objectives: [
      "Define classes with __init__, self, attributes, and methods.",
      "Validate inputs in __init__ and methods using raise ValueError.",
      "Implement __repr__ and __str__ for developers and end users.",
      "Use inheritance, super(), method overriding, polymorphism, and isinstance().",
    ],
    steps: [
      {
        id: "overview",
        number: 1,
        title: "Overview",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "A class bundles data and the functions (methods) that operate on it, while enforcing rules so invalid objects cannot be created.",
          },
        ],
      },
      {
        id: "before-you-start",
        number: 2,
        title: "Before You Start",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: "mkdir -p practice/module_03",
            language: "Terminal",
          },
        ],
      },
      {
        id: "what-you-need-to-know",
        number: 3,
        title: "What You Need to Know",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'class EstateAgent:\n    def __init__(self, name: str):\n        self.name = name\n        self.sales: list[int] = []\n\n    def add_sale(self, price: int) -> None:\n        if price <= 0:\n            raise ValueError("Price must be positive")\n        self.sales.append(price)\n\n    def total(self) -> int:\n        return sum(self.sales)\n\n    def __repr__(self) -> str:\n        return f"EstateAgent({self.name!r})"\n\n    def __str__(self) -> str:\n        return f"{self.name} ({len(self.sales)} sales)"',
            language: "Python",
            explain: [
              "`__init__` runs automatically whenever you call `EstateAgent(...)`.",
              "`self` refers to the specific object instance.",
              "`__str__` is for human-readable output (`print(kim)`); `__repr__` is for debugging and lists (`print([kim])`).",
            ],
          },
          {
            type: "h3",
            text: "Inheritance and Polymorphism",
          },
          {
            type: "code",
            code: 'class Animal:\n    def __init__(self, name: str):\n        self.name = name\n    def speak(self) -> str:\n        return "..."\n\nclass Dog(Animal):\n    def __init__(self, name: str, breed: str):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self) -> str:\n        return "Woof"',
            language: "Python",
          },
        ],
      },
      {
        id: "your-project-this-module",
        number: 4,
        title: "Your Project This Module",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'git add practice\ngit commit -m "Add the Module 03 practice"\ngit push',
            language: "Terminal",
          },
        ],
      },
      {
        id: "theory-in-brief",
        title: "Theory in Brief",
        kind: "theory",
        badge: "Theory",
        blocks: [
          {
            type: "ul",
            items: [
              "One class definition can create many independent object instances.",
              "Use inheritance only for clear **is-a** relationships (a `Dog` is an `Animal`).",
              "Use a plain function instead of a class for stateless input -> output transformations.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "8 questions on classes, objects, and inheritance." }],
      },
      {
        id: "summary",
        title: "Summary",
        kind: "summary",
        badge: "Key points",
        blocks: [
          {
            type: "ul",
            items: [
              "`__init__` initializes attributes; `raise ValueError` blocks invalid state early.",
              "`__str__` formats for people; `__repr__` formats for developers and containers.",
              "Polymorphism lets different subclasses respond to the same method call.",
            ],
          },
        ],
      },
    ],
    optionalItems: [
      {
        id: "checklist",
        title: "Checklist",
        kind: "optional",
        optionalTag: "after Self-Check",
        blocks: [
          {
            type: "checklist",
            scopeKey: "03",
            items: [
              { id: "c1", label: "I can write a class with __init__, attributes, and methods." },
              { id: "c2", label: "I know the difference between __str__ and __repr__." },
              { id: "c3", label: "I can use inheritance with super() and method overriding." },
              { id: "c4", label: "I know when to choose a function over a class." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "You make 24 apartments from the class Home. How many classes and objects is that?",
        options: [
          { key: "A", text: "24 classes and 24 objects" },
          { key: "B", text: "One class and 24 objects" },
          { key: "C", text: "24 classes and one object" },
          { key: "D", text: "One class and one object" },
        ],
        correct: "B",
        explanation: "`Home` is defined once; each apartment is its own object instance.",
      },
      {
        question: "When does the method __init__ run?",
        options: [
          { key: "A", text: "When you print the object" },
          { key: "B", text: "When the program ends" },
          { key: "C", text: "Each time Home(...) runs" },
          { key: "D", text: "Only when you call __init__() yourself" },
        ],
        correct: "C",
        explanation: "Instantiating `Home(...)` automatically invokes `__init__`.",
      },
      {
        question: "Which of these calls a method on the object kim?",
        options: [
          { key: "A", text: "kim.name" },
          { key: "B", text: "kim.sales" },
          { key: "C", text: "EstateAgent" },
          { key: "D", text: "kim.total()" },
        ],
        correct: "D",
        explanation: "Methods are called with parentheses; `name` and `sales` are attributes.",
      },
      {
        question: "A method is written def add_sale(self, price):. How many values do you write in the brackets when you call it as kim.add_sale(...)?",
        options: [
          { key: "A", text: "One, the price" },
          { key: "B", text: "Two, self and the price" },
          { key: "C", text: "Two, kim and the price" },
          { key: "D", text: "None, self fills in both" },
        ],
        correct: "A",
        explanation: "Python passes `kim` automatically as `self`.",
      },
      {
        question: "Someone makes a Home with a living area of 0. What should __init__ do?",
        options: [
          { key: "A", text: "Keep it, and correct it afterward" },
          { key: "B", text: "Raise a ValueError" },
          { key: "C", text: "Print a warning, and go on" },
          { key: "D", text: "Change it to 1" },
        ],
        correct: "B",
        explanation: "Raising `ValueError` prevents invalid objects from entering the program.",
      },
      {
        question: "A class has both __str__ and __repr__. Which one does print([kim]) use for kim?",
        options: [
          { key: "A", text: "__str__, because print always uses it" },
          { key: "B", text: "Both, one after the other" },
          { key: "C", text: "Neither, it shows a memory address" },
          { key: "D", text: "__repr__, because kim is inside a list" },
        ],
        correct: "D",
        explanation: "Containers like lists format their items with `__repr__`.",
      },
      {
        question: "Which pair fits inheritance?",
        options: [
          { key: "A", text: "Dog and Owner" },
          { key: "B", text: "Cat and Dog" },
          { key: "C", text: "Bird and Animal" },
          { key: "D", text: "Collar and Dog" },
        ],
        correct: "C",
        explanation: "A bird *is an* animal.",
      },
      {
        question: "You need to round a price to the nearest thousand kronor. What fits best?",
        options: [
          { key: "A", text: "A function" },
          { key: "B", text: "A class with an __init__" },
          { key: "C", text: "A class that inherits from Home" },
          { key: "D", text: "A dictionary" },
        ],
        correct: "A",
        explanation: "A stateless input -> output calculation is best written as a plain function.",
      },
    ],
  },

  "04": {
    id: "04",
    title: "OOP: Advanced",
    intro:
      "Goal: Your classes get shorter, use each other, and are tested. Dataclasses, composition and properties, and your first tests with pytest.",
    objectives: [
      "Reduce boilerplate with @dataclass (and frozen=True) and type hints.",
      "Prefer composition ('has a') over inheritance ('is a') when objects collaborate.",
      "Use @property and setters to encapsulate and validate attribute updates.",
      "Install pytest and write automated unit tests.",
    ],
    steps: [
      {
        id: "overview",
        number: 1,
        title: "Overview",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "This module introduces `@dataclass`, composition, `@property` encapsulation, and `pytest`.",
          },
        ],
      },
      {
        id: "before-you-start",
        number: 2,
        title: "Before You Start",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: "mkdir -p practice/module_04\npython -m pip install pytest",
            language: "Terminal",
          },
        ],
      },
      {
        id: "what-you-need-to-know",
        number: 3,
        title: "What You Need to Know",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'from dataclasses import dataclass\n\n@dataclass\nclass EstateAgent:\n    name: str\n    phone: str\n    sales: int = 0\n\n@dataclass\nclass Office:\n    city: str\n    agents: list[EstateAgent]  # Composition: Office "has" agents',
            language: "Python",
            explain: [
              "`@dataclass` automatically generates `__init__`, `__repr__`, and `==` value comparison.",
              "Storing `EstateAgent` objects inside `Office` is composition ('has a').",
            ],
          },
          {
            type: "h3",
            text: "Properties & First Test with pytest",
          },
          {
            type: "code",
            code: '# practice/module_04/test_vat.py\ndef add_vat(price: float) -> float:\n    return round(price * 1.25, 2)\n\ndef test_add_vat():\n    assert add_vat(100) == 125.0',
            language: "Python",
          },
          {
            type: "code",
            code: "python -m pytest practice/module_04/test_vat.py",
            language: "Terminal",
          },
        ],
      },
      {
        id: "your-project-this-module",
        number: 4,
        title: "Your Project This Module",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'git add practice\ngit commit -m "Add the Module 04 practice"\ngit push',
            language: "Terminal",
          },
        ],
      },
      {
        id: "theory-in-brief",
        title: "Theory in Brief",
        kind: "theory",
        badge: "Theory",
        blocks: [
          {
            type: "ul",
            items: [
              "`@dataclass` generates `__init__`, `__repr__`, and `__eq__`.",
              "When unsure between inheritance and composition, choose composition.",
              "`_rate` with a leading underscore is a convention meaning 'use the property, not this internal attribute'.",
              "`pytest` automatically discovers `test_*` functions in `test_*.py` files.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "7 questions on dataclasses, composition, properties, and pytest." }],
      },
      {
        id: "summary",
        title: "Summary",
        kind: "summary",
        badge: "Key points",
        blocks: [
          {
            type: "ul",
            items: [
              "Dataclasses compare by field values with `==`.",
              "`@property` and `@name.setter` protect invariants after construction.",
              "Run `python -m pytest` inside `.venv` to verify code changes fast.",
            ],
          },
        ],
      },
    ],
    optionalItems: [
      {
        id: "checklist",
        title: "Checklist",
        kind: "optional",
        optionalTag: "after Self-Check",
        blocks: [
          {
            type: "checklist",
            scopeKey: "04",
            items: [
              { id: "c1", label: "I can write a @dataclass with default values." },
              { id: "c2", label: "I can distinguish composition ('has a') from inheritance ('is a')." },
              { id: "c3", label: "I can write a @property and setter for validation." },
              { id: "c4", label: "I have pytest installed and test_vat.py passing." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "You put @dataclass above a class with the lines name: str and phone: str. What do you no longer write yourself?",
        options: [
          { key: "A", text: "The attributes" },
          { key: "B", text: "__init__, __repr__ and ==" },
          { key: "C", text: "Every method the class needs" },
          { key: "D", text: "Nothing, it only makes the class faster" },
        ],
        correct: "B",
        explanation: "`@dataclass` generates `__init__`, `__repr__`, and `__eq__`.",
      },
      {
        question: "Two objects of a dataclass have exactly the same values. What does == give?",
        options: [
          { key: "A", text: "False, they are two objects" },
          { key: "B", text: "An error" },
          { key: "C", text: "True" },
          { key: "D", text: "None" },
        ],
        correct: "C",
        explanation: "Dataclasses compare field values rather than object identity.",
      },
      {
        question: "The class Office keeps a list of EstateAgent objects in its attribute agents. What is that called?",
        options: [
          { key: "A", text: "Inheritance" },
          { key: "B", text: "A property" },
          { key: "C", text: "A dataclass" },
          { key: "D", text: "Composition" },
        ],
        correct: "D",
        explanation: "One object holding another object (or list of objects) is composition.",
      },
      {
        question: "Which pair is 'has a'?",
        options: [
          { key: "A", text: "A listing and an agent" },
          { key: "B", text: "A cat and an animal" },
          { key: "C", text: "A violin and an instrument" },
          { key: "D", text: "A rose and a flower" },
        ],
        correct: "A",
        explanation: "A listing *has* an agent; the other pairs are 'is a' relationships.",
      },
      {
        question: "commission.rate = 0.5 stops with a ValueError. Which code ran?",
        options: [
          { key: "A", text: "__init__" },
          { key: "B", text: "__repr__" },
          { key: "C", text: "The method under @rate.setter" },
          { key: "D", text: "The method under @property" },
        ],
        correct: "C",
        explanation: "Assigning to `commission.rate` invokes the `@rate.setter` method.",
      },
      {
        question: "What does the _ at the start of _rate mean?",
        options: [
          { key: "A", text: "Python refuses every change to it" },
          { key: "B", text: "Use the property, not this name. Python does not stop anyone" },
          { key: "C", text: "The value is a secret, and is hidden from print" },
          { key: "D", text: "The attribute is deleted when __init__ ends" },
        ],
        correct: "B",
        explanation: "A leading underscore is a naming convention, not an enforced lock.",
      },
      {
        question: "Which function does pytest run as a test?",
        options: [
          { key: "A", text: "check_price() in prices.py" },
          { key: "B", text: "price_test() in listings.py" },
          { key: "C", text: "main() in test_listings.py" },
          { key: "D", text: "test_price_per_sqm() in test_listings.py" },
        ],
        correct: "D",
        explanation: "`pytest` discovers functions starting with `test_` inside files starting with `test_`.",
      },
    ],
  },

  "05": {
    id: "05",
    title: "Works on My Machine",
    intro:
      "Goal: Your history is in Git, and anyone can rebuild your project. Staging, branches, a conflict on purpose, and the file that lists your packages.",
    objectives: [
      "Understand Git's four places: working folder, staging area, commit history, and GitHub.",
      "Write clear, imperative commit messages.",
      "Create, switch, merge, and delete branches, and resolve merge conflicts.",
      "Export and reinstall exact dependencies using requirements.txt.",
    ],
    steps: [
      {
        id: "overview",
        number: 1,
        title: "Overview",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "This module makes your repository truly reproducible: clean Git history, safe branching, conflict resolution, and `requirements.txt`.",
          },
        ],
      },
      {
        id: "before-you-start",
        number: 2,
        title: "Before You Start",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: "git status",
            language: "Terminal",
          },
          {
            type: "p",
            text: "Make sure your working tree is clean (`nothing to commit, working tree clean`) and your `.venv` is active.",
          },
        ],
      },
      {
        id: "what-you-need-to-know",
        number: 3,
        title: "What You Need to Know",
        kind: "step",
        blocks: [
          {
            type: "h3",
            text: "Branches & Conflicts",
          },
          {
            type: "code",
            code: "git switch -c try-cleaning\n# make edits, add, and commit\ngit switch main\ngit merge try-cleaning\ngit branch -d try-cleaning",
            language: "Terminal",
          },
          {
            type: "p",
            text: "When two branches edit the same line, Git pauses the merge and marks the file with `<<<<<<< HEAD`, `=======`, and `>>>>>>>`. Edit the file to keep the right version, remove the markers, then `git add` and `git commit`.",
          },
        ],
      },
      {
        id: "your-project-this-module",
        number: 4,
        title: "Your Project This Module",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'python -m pip freeze > requirements.txt\ngit add requirements.txt\ngit commit -m "Add requirements.txt"\ngit push',
            language: "Terminal",
          },
        ],
      },
      {
        id: "theory-in-brief",
        title: "Theory in Brief",
        kind: "theory",
        badge: "Theory",
        blocks: [
          {
            type: "ul",
            items: [
              "`git status`, `git diff`, and `git log` are read-only.",
              "Good commit messages complete the sentence: 'this commit will ...'.",
              "`.venv/` stays out of Git; `requirements.txt` goes into Git.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "7 questions on Git workflows and reproducible environments." }],
      },
      {
        id: "summary",
        title: "Summary",
        kind: "summary",
        badge: "Key points",
        blocks: [
          {
            type: "ul",
            items: [
              "Stage selective files with `git add` before committing.",
              "Use branches for experiments so `main` stays working.",
              "Anyone can recreate your `.venv` with `python -m pip install -r requirements.txt`.",
            ],
          },
        ],
      },
    ],
    optionalItems: [
      {
        id: "checklist",
        title: "Checklist",
        kind: "optional",
        optionalTag: "after Self-Check",
        blocks: [
          {
            type: "checklist",
            scopeKey: "05",
            items: [
              { id: "c1", label: "I understand working folder, staging area, commit history, and GitHub." },
              { id: "c2", label: "I can create, merge, and delete a Git branch." },
              { id: "c3", label: "I know how to resolve a merge conflict." },
              { id: "c4", label: "requirements.txt is committed and pushed to GitHub." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "Your program worked yesterday, and today it does not. How can Git help?",
        options: [
          { key: "A", text: "It shows which lines are slow" },
          { key: "B", text: "It installs the packages that are missing" },
          { key: "C", text: "It shows what changed since it worked" },
          { key: "D", text: "It checks your code for errors before you run it" },
        ],
        correct: "C",
        explanation: "Commits let you inspect diffs and restore earlier working states.",
      },
      {
        question: "You changed two files, but only one is ready. How do you put only that one in the next commit?",
        options: [
          { key: "A", text: "git push that file" },
          { key: "B", text: "git add that file, then git commit" },
          { key: "C", text: "git commit both, then delete one" },
          { key: "D", text: "git log that file" },
        ],
        correct: "B",
        explanation: "`git add` chooses which changes enter the next commit.",
      },
      {
        question: "Which of these only shows you something, and changes nothing?",
        options: [
          { key: "A", text: "git status" },
          { key: "B", text: "git commit" },
          { key: "C", text: "git merge" },
          { key: "D", text: "git push" },
        ],
        correct: "A",
        explanation: "`git status`, `git diff`, and `git log` are read-only.",
      },
      {
        question: "You read a good message as 'this commit will …'. Which message fits?",
        options: [
          { key: "A", text: "Final version" },
          { key: "B", text: "Work from Tuesday" },
          { key: "C", text: "Changed some files" },
          { key: "D", text: "Add a description to the README" },
        ],
        correct: "D",
        explanation: "Imperative, specific messages describe what the commit does.",
      },
      {
        question: "You want to try a new way to clean the data, and you are not sure it works. What do you do?",
        options: [
          { key: "A", text: "Try it on a branch" },
          { key: "B", text: "Try it on main, and push" },
          { key: "C", text: "Try it in a copied folder" },
          { key: "D", text: "Wait until the project is done" },
        ],
        correct: "A",
        explanation: "Branches isolate experiments while keeping `main` clean.",
      },
      {
        question: "A merge stops, because two branches changed the same line. What does Git want from you?",
        options: [
          { key: "A", text: "Delete one of the two branches" },
          { key: "B", text: "Push both of the branches" },
          { key: "C", text: "Choose the line, then add and commit" },
          { key: "D", text: "Install Git again" },
        ],
        correct: "C",
        explanation: "Choose the intended text, remove conflict markers, `git add`, and `git commit`.",
      },
      {
        question: "A classmate clones your repository and needs your packages. What do they install from?",
        options: [
          { key: "A", text: "Your .venv folder, from GitHub" },
          { key: "B", text: "requirements.txt, with pip" },
          { key: "C", text: ".gitignore" },
          { key: "D", text: "README.md" },
        ],
        correct: "B",
        explanation: "`python -m pip install -r requirements.txt` installs exact package versions.",
      },
    ],
  },

  "06": {
    id: "06",
    title: "Data: Exploration",
    intro:
      "Goal: You read a dataset into pandas, and explore it. The course's data in your project, a table in Python, and the question your project will answer.",
    objectives: [
      "Install pandas and download the course apartment datasets.",
      "Understand DataFrame, Series, and Index.",
      "Inspect datasets with .shape, .head(), .info(), .describe(), and .value_counts().",
      "Filter rows with & (not and), add computed columns, sort, and group with .groupby().",
    ],
    steps: [
      {
        id: "overview",
        number: 1,
        title: "Overview",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Module 06 moves from standard-library Python into `pandas`—the core library for loading, inspecting, and summarizing tabular data.",
          },
        ],
      },
      {
        id: "before-you-start",
        number: 2,
        title: "Before You Start",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: "python -m pip install pandas\npython -m pip freeze > requirements.txt",
            language: "Terminal",
          },
          {
            type: "p",
            text: "Download the 5 course datasets into `practice/data/` using the direct download buttons below (or via `curl` from `/data/...`):",
          },
          {
            type: "downloads",
            title: "Course datasets (Module 06)",
            files: [
              { label: "apartments.csv", href: "/data/apartments.csv", description: "443 cleaned Gothenburg apartment listings" },
              { label: "apartments.json", href: "/data/apartments.json", description: "40 apartment records in JSON format" },
              { label: "apartments_excel.csv", href: "/data/apartments_excel.csv", description: "Swedish Excel format (semicolon separator, comma decimals)" },
              { label: "apartments_raw.csv", href: "/data/apartments_raw.csv", description: "492 raw rows with intentional quality issues (used in Module 07)" },
              { label: "districts.csv", href: "/data/districts.csv", description: "6 Gothenburg districts summary table" },
            ],
          },
        ],
      },
      {
        id: "what-you-need-to-know",
        number: 3,
        title: "What You Need to Know",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'import pandas as pd\nfrom pathlib import Path\n\ndf = pd.read_csv(Path("practice/data/apartments.csv"))\nprint(df.shape)\nprint(df.info())\n\n# Filtering with & (parentheses required!)\nmajorna_under_2m = df[(df["district"] == "Majorna") & (df["price"] < 2_000_000)]\n\n# New column + groupby\ndf["price_per_sqm"] = df["price"] / df["living_area"]\nprint(df.groupby("district")["price"].median())',
            language: "Python",
            explain: [
              "`&` compares Series element-by-element; `and` raises a `ValueError` on Series.",
              "Swedish Excel CSVs often use `sep=\";\"` and `decimal=\",\"`.",
            ],
          },
        ],
      },
      {
        id: "your-project-this-module",
        number: 4,
        title: "Your Project This Module",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "Choose your project dataset (your own dataset from Kaggle/UCI/dataportal, or `apartments_raw.csv` from Module 07) and write your 1-sentence project question in `README.md`. Commit and push.",
          },
        ],
      },
      {
        id: "theory-in-brief",
        title: "Theory in Brief",
        kind: "theory",
        badge: "Theory",
        blocks: [
          {
            type: "ul",
            items: [
              "A `DataFrame` is a table; a single column is a `Series`.",
              "Integer columns with missing values (`NaN`) become `float64` in pandas.",
              "Always check `.shape`, `.head()`, `.info()`, and `.describe()` first.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "7 questions on pandas DataFrames and exploration." }],
      },
      {
        id: "summary",
        title: "Summary",
        kind: "summary",
        badge: "Key points",
        blocks: [
          {
            type: "ul",
            items: [
              "Use `&` and `|` with parentheses for multi-condition DataFrame filters.",
              "Use `.groupby(\"col\")[\"target\"].median()` for group summaries.",
              "Pass `sep=\";\"` and `decimal=\",\"` when reading Swedish Excel CSVs.",
            ],
          },
        ],
      },
    ],
    optionalItems: [
      {
        id: "checklist",
        title: "Checklist",
        kind: "optional",
        optionalTag: "after Self-Check",
        blocks: [
          {
            type: "checklist",
            scopeKey: "06",
            items: [
              { id: "c1", label: "pandas is installed and saved in requirements.txt." },
              { id: "c2", label: "I can inspect a DataFrame with .shape, .head(), .info(), and .describe()." },
              { id: "c3", label: "I can filter with & and summarize with .groupby()." },
              { id: "c4", label: "My project dataset and 1-sentence question are in README.md." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "What is one column of a DataFrame, on its own?",
        options: [
          { key: "A", text: "A list of dictionaries" },
          { key: "B", text: "A tuple" },
          { key: "C", text: "A Series" },
          { key: "D", text: "An index" },
        ],
        correct: "C",
        explanation: "One column of a DataFrame paired with its index is a `Series`.",
      },
      {
        question: "You have just read a new file. Which method shows each column's type, and how many values it has?",
        options: [
          { key: "A", text: ".info()" },
          { key: "B", text: ".head()" },
          { key: "C", text: ".sort_values()" },
          { key: "D", text: ".to_csv()" },
        ],
        correct: "A",
        explanation: "`.info()` prints column names, non-null counts, and dtypes.",
      },
      {
        question: "A table has 1,000 rows. .info() says that one column has 950 values. What does that tell you?",
        options: [
          { key: "A", text: "50 rows are there twice" },
          { key: "B", text: "50 values in that column are missing" },
          { key: "C", text: "50 values in that column are decimal numbers" },
          { key: "D", text: "50 values in that column are zero" },
        ],
        correct: "B",
        explanation: "1,000 minus 950 non-null values means 50 missing (`NaN`) cells.",
      },
      {
        question: "A column of whole numbers has a few empty cells. What type does pandas give it?",
        options: [
          { key: "A", text: "int64" },
          { key: "B", text: "str" },
          { key: "C", text: "bool" },
          { key: "D", text: "float64" },
        ],
        correct: "D",
        explanation: "`NaN` is a floating-point value, so the column becomes `float64`.",
      },
      {
        question: "You want the apartments that are in Majorna and cost less than 2,000,000. How do you join the two conditions?",
        options: [
          { key: "A", text: "Name each condition, join them with &" },
          { key: "B", text: "With and, each condition in parentheses" },
          { key: "C", text: "With a comma, each condition in parentheses" },
          { key: "D", text: "With two for loops" },
        ],
        correct: "A",
        explanation: "`&` performs element-wise boolean AND on pandas Series.",
      },
      {
        question: "You want the median price in each district. Which line gives it?",
        options: [
          { key: "A", text: 'apartments.sort_values("price").head()' },
          { key: "B", text: 'apartments["district"].value_counts()' },
          { key: "C", text: 'apartments.groupby("district")["price"].median()' },
          { key: "D", text: 'apartments.groupby("district")["price"].count()' },
        ],
        correct: "C",
        explanation: "`.groupby(\"district\")[\"price\"].median()` computes the median price per district.",
      },
      {
        question: "You read a CSV file from Excel, and the whole table lands in one single column. What went wrong?",
        options: [
          { key: "A", text: "The file is too large for pandas" },
          { key: "B", text: "The columns are separated with ;, not ," },
          { key: "C", text: "The file has missing values" },
          { key: "D", text: "pandas cannot read files from Excel" },
        ],
        correct: "B",
        explanation: "Swedish Excel exports use `;` as delimiter and `,` as decimal separator.",
      },
    ],
  },
};
