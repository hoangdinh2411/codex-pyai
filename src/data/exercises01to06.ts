import { ExerciseData } from "./types";

export const EXERCISES_01_TO_06: Record<string, ExerciseData> = {
  "01": {
    id: "01",
    moduleTitle: "Hello, World",
    intro:
      "The exercises are optional, and they are not graded. They are how you practice. Tasks 2 and 3 are only reading and thinking. The others use your project folder and its environment, from Your First Program.",
    sections: [
      {
        id: "the-ai-field",
        title: "The AI Field",
        intro: "Three tasks on the map of the field from The AI Landscape. You write no Python here.",
        tasks: [
          {
            number: 1,
            title: "AI in Your Week",
            blocks: [
              {
                type: "p",
                text: "Notes go in a folder of their own, `docs`, so that they stay out of your Python files. Create `docs/ai-in-daily-life.md` and write down three machine learning systems you encounter in your week, what each predicts, and what happens when it is wrong.",
              },
            ],
            solutionLabel: "Show a solution",
            solutionBlocks: [
              {
                type: "code",
                code: "# AI in Daily Life\n\n1. **Music recommendation**: predicts which song I will listen to next. Mistake cost: low (I skip the track).\n2. **Bank fraud alert**: predicts whether a card payment is unauthorized. Mistake cost: high (blocked card or missed fraud).\n3. **Maps ETA**: predicts travel time. Mistake cost: medium (arriving late).",
                language: "Markdown",
              },
            ],
          },
          {
            number: 2,
            title: "The Steps of an AI Project",
            blocks: [
              {
                type: "p",
                text: "Order these scrambled project notes into the 7 steps of an AI project, identify which step loops back, and explain why evaluating per subgroup matters.",
              },
            ],
            solutionLabel: "Show the solution",
            solutionBlocks: [
              {
                type: "p",
                text: "1. Ask the question -> 2. Collect -> 3. Prepare -> 4. Explore -> 5. Train -> 6. Evaluate (loops back to Prepare when data issues appear) -> 7. Make it usable. Overall averages can hide poor accuracy on smaller subgroups.",
              },
            ],
          },
          {
            number: 3,
            title: "Training or Predicting?",
            blocks: [
              {
                type: "p",
                text: "Classify whether each scenario is **training** (learning a pattern from examples) or **predicting** (applying a learned pattern to a new input).",
              },
            ],
            solutionLabel: "Show the solution",
            solutionBlocks: [
              {
                type: "p",
                text: "Fitting on historical sales = **Training**. Estimating a new apartment's price, flagging a live email as spam, or estimating today's commute = **Predicting**.",
              },
            ],
          },
        ],
      },
      {
        id: "dictionaries-and-errors",
        title: "Dictionaries and Errors",
        tasks: [
          {
            number: 4,
            title: "A Car for Sale",
            blocks: [
              {
                type: "p",
                text: "In `practice/module_01/task_04.py`, create a dictionary `car` for a 2019 Volvo V60 priced at `189_000` and print each field.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'car = {"make": "Volvo", "model": "V60", "year": 2019, "price": 189_000}\nprint("Make:", car["make"])\nprint("Model:", car["model"])\nprint("Year:", car["year"])\nprint("Price:", car["price"])',
                language: "Python",
              },
            ],
          },
          {
            number: 5,
            title: "Read the Error",
            blocks: [
              {
                type: "p",
                text: 'Access `car["Year"]` with a capital `Y` and read the resulting traceback from the bottom up.',
              },
            ],
            solutionBlocks: [
              {
                type: "p",
                text: "Python stops with `KeyError: 'Year'` because dictionary keys are case-sensitive (`\"year\"` != `\"Year\"`).",
              },
            ],
          },
        ],
      },
      {
        id: "lists-and-loops",
        title: "Lists and Loops",
        tasks: [
          {
            number: 6,
            title: "A Shopping Basket",
            blocks: [
              {
                type: "p",
                text: "Create a list `basket` of 5 item/price dictionaries and loop over them to print `<item> costs <price> SEK`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'for product in basket:\n    print(product["item"], "costs", product["price"], "SEK")',
                language: "Python",
              },
            ],
          },
          {
            number: 7,
            title: "The Median Price in the Basket",
            blocks: [
              {
                type: "p",
                text: "Collect the prices into a list and print `median(prices)` from the `statistics` module.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'from statistics import median\n\nprices = [product["price"] for product in basket]\nprint("Median price:", median(prices), "SEK")',
                language: "Python",
              },
            ],
          },
          {
            number: 8,
            title: "The Median Price per Bike Type",
            blocks: [
              {
                type: "p",
                text: "Group bike prices by type (`City`, `Road`, `Mountain`) into `prices_by_type` and print formatted medians.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'for bike_type, prices in prices_by_type.items():\n    print(f"{bike_type}: {median(prices):,.0f} SEK")',
                language: "Python",
              },
            ],
          },
          {
            number: 9,
            title: "Price per Square Meter",
            blocks: [
              {
                type: "p",
                text: "Copy `first_program.py` to `task_09.py` and compute `price_per_sqm = apartment[\"price\"] / apartment[\"living_area\"]` per district.",
              },
            ],
            solutionBlocks: [
              {
                type: "p",
                text: "Majorna ~48,966 SEK/sqm, Angered ~24,916 SEK/sqm, Centrum ~65,288 SEK/sqm. The ranking stays the same, though the ratio shrinks because Centrum apartments tend to be larger.",
              },
            ],
          },
        ],
      },
      {
        id: "fix-the-errors",
        title: "Fix the Errors",
        tasks: [
          {
            number: 10,
            title: "Fix Two Errors",
            blocks: [
              {
                type: "p",
                text: "Fix the `IndentationError` and `KeyError: 'Celsius'` in `task_10.py` so all 5 days and the median temperature print.",
              },
            ],
            solutionBlocks: [
              {
                type: "p",
                text: "Indent the loop body by 4 spaces and change `reading[\"Celsius\"]` to `reading[\"celsius\"]`.",
              },
            ],
          },
        ],
      },
      {
        id: "save-your-practice",
        title: "Save Your Practice",
        tasks: [
          {
            number: 11,
            title: "Send Your Practice to GitHub",
            blocks: [
              {
                type: "code",
                code: 'git add practice/module_01\ngit commit -m "Add my practice for Module 01"\ngit push',
                language: "Terminal",
                explain: [
                  "`git add` stages your practice folder.",
                  "`git commit` records the snapshot locally.",
                  "`git push` uploads it to GitHub.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  "02": {
    id: "02",
    moduleTitle: "Python Essentials",
    intro:
      "Tasks 1–14 use practice/module_02/apartments.py, and Tasks 15–18 use practice/data/apartments_small.csv. Save each task as task_01.py to task_18.py.",
    sections: [
      {
        id: "values-and-collections",
        title: "Values, Collections, and Loops",
        tasks: [
          {
            number: 1,
            title: "Print the First Apartment",
            blocks: [{ type: "p", text: "Print the district and formatted price of `apartments[0]`." }],
            solutionBlocks: [
              {
                type: "code",
                code: 'first = apartments[0]\nprint(f"{first[\'district\']}: {first[\'price\']:,.0f} SEK")',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Each District Once",
            blocks: [{ type: "p", text: "Use a set comprehension and `sorted()` to list unique districts." }],
            solutionBlocks: [
              {
                type: "code",
                code: 'districts = sorted({a["district"] for a in apartments})\nprint(districts)',
                language: "Python",
              },
            ],
          },
          {
            number: 3,
            title: "A Key That Is Missing",
            blocks: [{ type: "p", text: 'Compare `first.get("balcony", "unknown")` against `first["balcony"]`.' }],
            solutionBlocks: [
              {
                type: "p",
                text: '`.get("balcony", "unknown")` returns `"unknown"` safely, whereas `first["balcony"]` raises `KeyError`.',
              },
            ],
          },
          {
            number: 4,
            title: "A List Comprehension",
            blocks: [{ type: "p", text: "Compute rounded price per square meter for every apartment in one list comprehension." }],
            solutionBlocks: [
              {
                type: "code",
                code: 'ppsqm = [round(a["price"] / a["living_area"]) for a in apartments]',
                language: "Python",
              },
            ],
          },
        ],
      },
      {
        id: "functions-and-files",
        title: "Functions and CSV/JSON Files",
        tasks: [
          {
            number: 5,
            title: "Apartments Within Budget",
            blocks: [{ type: "p", text: "Write `within_budget(listings, budget)` with `assert` checks." }],
            solutionBlocks: [
              {
                type: "code",
                code: 'def within_budget(listings, budget):\n    return [a for a in listings if a["price"] <= budget]\n\nassert len(within_budget(apartments, 1_000_000)) == 2\nassert within_budget(apartments, 0) == []',
                language: "Python",
              },
            ],
          },
          {
            number: 6,
            title: "Read CSV and Save Affordable JSON",
            blocks: [
              {
                type: "p",
                text: "Read `practice/data/apartments_small.csv` with `csv.DictReader`, filter `int(row[\"price\"]) <= 2_000_000`, and write `practice/data/affordable.json`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import csv, json\nfrom pathlib import Path\n\nwith open(Path("practice/data/apartments_small.csv"), encoding="utf-8", newline="") as f:\n    rows = list(csv.DictReader(f))\n\naffordable = [r for r in rows if int(r["price"]) <= 2_000_000]\nPath("practice/data/affordable.json").write_text(\n    json.dumps(affordable, ensure_ascii=False, indent=2), encoding="utf-8"\n)',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },

  "03": {
    id: "03",
    moduleTitle: "OOP: Fundamentals",
    intro: "Practice building classes, validation rules, __repr__, and inheritance in practice/module_03/.",
    sections: [
      {
        id: "your-first-class",
        title: "Your First Class & Rules",
        tasks: [
          {
            number: 1,
            title: "Create the Home Class",
            blocks: [
              {
                type: "p",
                text: "Create `Home(listing_id, district, living_area, price)` with `price_per_sqm()`, `is_within(budget)`, `__repr__`, and `ValueError` validation for `living_area <= 0` or `price < 0`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'class Home:\n    def __init__(self, listing_id: str, district: str, living_area: int, price: int):\n        if living_area <= 0 or price < 0:\n            raise ValueError("Invalid living_area or price")\n        self.listing_id = listing_id\n        self.district = district\n        self.living_area = living_area\n        self.price = price\n\n    def price_per_sqm(self) -> int:\n        return round(self.price / self.living_area)\n\n    def is_within(self, budget: int) -> bool:\n        return self.price <= budget\n\n    def __repr__(self) -> str:\n        return f"Home({self.listing_id!r}, {self.district!r}, {self.living_area}, {self.price})"',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Inheritance with Animal, Cow, and Horse",
            blocks: [
              {
                type: "p",
                text: "Create `Animal(name)` using `type(self).__name__` in `__repr__`, then subclass `Cow` and `Horse(name, height)` using `super().__init__(name)`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'class Animal:\n    def __init__(self, name: str):\n        self.name = name\n    def speak(self) -> str:\n        return "..."\n    def __repr__(self) -> str:\n        return f"{type(self).__name__}({self.name!r})"\n\nclass Horse(Animal):\n    def __init__(self, name: str, height: int):\n        super().__init__(name)\n        self.height = height\n    def speak(self) -> str:\n        return "Neigh"',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },

  "04": {
    id: "04",
    moduleTitle: "OOP: Advanced",
    intro: "Practice dataclasses, composition, properties, and unit testing with pytest.",
    sections: [
      {
        id: "dataclasses-and-properties",
        title: "Dataclasses, Composition & Properties",
        tasks: [
          {
            number: 1,
            title: "A Home Dataclass",
            blocks: [
              {
                type: "p",
                text: "Rewrite `Home` using `@dataclass` with `elevator: str = \"unknown\"` and compare two identical instances with `==`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'from dataclasses import dataclass\n\n@dataclass\nclass Home:\n    listing_id: str\n    district: str\n    living_area: int\n    price: int\n    elevator: str = "unknown"\n\n    def price_per_sqm(self) -> int:\n        return round(self.price / self.living_area)',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Testing with pytest",
            blocks: [
              {
                type: "p",
                text: "Write `test_listings.py` testing `Home.price_per_sqm()` and default `elevator`, then run `python -m pytest`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'from listings import Home\n\ndef test_price_per_sqm():\n    h = Home("A01", "Majorna", 50, 2_453_000)\n    assert h.price_per_sqm() == 49060\n    assert h.elevator == "unknown"',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },

  "05": {
    id: "05",
    moduleTitle: "Works on My Machine",
    intro: "Practice Git staging, inspecting diffs, branching, resolving a merge conflict, and freezing requirements.txt.",
    sections: [
      {
        id: "git-workflows",
        title: "Branches, Conflicts & Reproducibility",
        tasks: [
          {
            number: 1,
            title: "Branch, Edit, and Merge",
            blocks: [
              {
                type: "p",
                text: "Create a branch `feature-notes`, add a note to `notes.md`, commit it, switch back to `main`, merge, and delete the branch.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'git switch -c feature-notes\n# edit notes.md\ngit add notes.md\ngit commit -m "Add project notes"\ngit switch main\ngit merge feature-notes\ngit branch -d feature-notes',
                language: "Terminal",
              },
            ],
          },
          {
            number: 2,
            title: "Freeze Dependencies",
            blocks: [
              {
                type: "p",
                text: "Save your installed packages to `requirements.txt` and verify it is tracked in Git.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'python -m pip freeze > requirements.txt\ngit add requirements.txt\ngit commit -m "Pin dependencies in requirements.txt"',
                language: "Terminal",
              },
            ],
          },
        ],
      },
    ],
  },

  "06": {
    id: "06",
    moduleTitle: "Data: Exploration",
    intro: "Practice loading, inspecting, filtering, and grouping apartment datasets with pandas.",
    sections: [
      {
        id: "pandas-basics",
        title: "Inspect, Filter, and Group",
        tasks: [
          {
            number: 1,
            title: "Check the pandas Version and Load Data",
            blocks: [
              {
                type: "p",
                text: "Print `pd.__version__`, load `apartments.csv`, and inspect `.shape`, `.head()`, `.info()`, and `.describe()`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import pandas as pd\nprint(pd.__version__)\ndf = pd.read_csv("practice/data/apartments.csv")\nprint(df.shape)\nprint(df.info())',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Filter and Group by District",
            blocks: [
              {
                type: "p",
                text: "Find apartments in Majorna under `2_500_000` SEK and compute the median price per district.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'subset = df[(df["district"] == "Majorna") & (df["price"] < 2_500_000)]\nprint(len(subset))\nprint(df.groupby("district")["price"].median().sort_values(ascending=False))',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },
};
