import { InfoPageData } from "./types";

export const RESOURCE_PAGES: Record<string, InfoPageData> = {
  software: {
    slug: "software",
    eyebrow: "Resources",
    title: "Software",
    intro:
      "Every program used in this course, where to install it from, and how to check that it works. Install these before Module 01 if possible.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            type: "table",
            headers: ["Program", "What it does", "First needed"],
            rows: [
              ["Python 3.14", "Runs your code", "Module 01"],
              ["An Environment Tool: `venv`", "Keeps each project's packages apart", "Module 01"],
              ["An Editor: VS Code or PyCharm", "Where you write code", "Module 01"],
              ["Git", "Saves the history of your code", "Module 01"],
              ["Git Credential Manager", "Logs Git in to GitHub, in your browser", "Module 01"],
              ["`curl`", "Downloads the course's data files", "Module 06"],
              ["Python Packages (`pytest`, `pandas`, `matplotlib`, `seaborn`, `scikit-learn`)", "Tests, tables, figures and models", "Modules 04 to 09"],
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "TIP",
            paragraphs: [
              "Close and reopen your terminal after every install so PATH updates. Git Bash has no reload command; if the VS Code terminal still says `command not found`, restart VS Code.",
            ],
          },
        ],
      },
      {
        id: "the-terminal",
        title: "The Terminal",
        blocks: [
          {
            type: "p",
            text: "On macOS, open **Terminal**. On Windows, use **Git Bash** (installed together with Git for Windows). You can set Git Bash as your default terminal in VS Code via `Ctrl+Shift+P` -> `Terminal: Select Default Profile`. On Linux, use your system terminal.",
          },
        ],
      },
      {
        id: "python",
        title: "Python",
        blocks: [
          {
            type: "p",
            text: "The course uses Python 3.14 (3.12, 3.13, and 3.15 also work). Download it from [python.org/downloads](https://www.python.org/downloads/). Outside a virtual environment, use `python3` on Mac/Linux and `python` on Windows Git Bash. Inside an active virtual environment, `python` works everywhere.",
          },
          {
            type: "os-tabs",
            macLinux: { code: "python3 --version", language: "Terminal" },
            windows: { code: "python --version", language: "Terminal (Git Bash)" },
          },
        ],
      },
      {
        id: "an-environment-tool",
        title: "An Environment Tool",
        blocks: [
          {
            type: "table",
            headers: ["Choice", "Tool", "Create command", "Install command"],
            rows: [
              ["1. First choice", "`venv` (built into Python)", "`python -m venv .venv`", "`python -m pip install pandas`"],
              ["2. If you already use it", "`uv` (from Astral)", "`uv venv`", "`uv pip install pandas`"],
            ],
          },
          {
            type: "os-tabs",
            macLinux: { code: "python3 -m venv .venv", language: "Terminal" },
            windows: { code: "python -m venv .venv", language: "Terminal (Git Bash)" },
          },
          {
            type: "details",
            summary: "Only If You Use uv: the same environment, other commands",
            blocks: [
              {
                type: "p",
                text: "If you already use `uv`, check `uv --version`, create environments with `uv venv`, and install packages with `uv pip install` instead of `python -m pip install` (a `uv` venv does not include `pip`).",
              },
            ],
          },
        ],
      },
      {
        id: "an-editor",
        title: "An Editor",
        blocks: [
          {
            type: "p",
            text: "**1. First choice: VS Code** ([code.visualstudio.com](https://code.visualstudio.com/)). Install the official Microsoft Python extension. **2. Alternative: PyCharm** ([jetbrains.com/pycharm](https://www.jetbrains.com/pycharm/), unified free core since 2025, auto-detects `.venv`).",
          },
        ],
      },
      {
        id: "git",
        title: "Git",
        blocks: [
          {
            type: "p",
            text: "Install Git from [git-scm.com/downloads](https://git-scm.com/downloads). On Windows, Git for Windows includes Git Bash and Git Credential Manager.",
          },
          { type: "code", code: "git --version", language: "Terminal" },
        ],
      },
      {
        id: "git-credential-manager",
        title: "Git Credential Manager",
        blocks: [
          {
            type: "p",
            text: "Git Credential Manager opens your browser on your first `git push` so you sign in to GitHub securely without passwords in the terminal. Bundled on Windows; on Mac/Linux install from [Git Credential Manager install docs](https://github.com/git-ecosystem/git-credential-manager/blob/main/docs/install.md).",
          },
        ],
      },
      {
        id: "curl",
        title: "curl",
        blocks: [
          {
            type: "p",
            text: "`curl` is built into macOS and Git Bash on Windows. On Ubuntu/Debian, install with `sudo apt install curl`. Every dataset also has a direct browser download link.",
          },
          { type: "code", code: "curl --version", language: "Terminal" },
        ],
      },
      {
        id: "python-packages",
        title: "Python Packages",
        blocks: [
          {
            type: "table",
            headers: ["Package", "Purpose", "First needed"],
            rows: [
              ["`pytest`", "Automated testing", "Module 04"],
              ["`pandas`", "Tables and data analysis", "Module 06"],
              ["`matplotlib` & `seaborn`", "Figures and charts", "Module 08"],
              ["`scikit-learn`", "Machine learning models", "Module 09"],
            ],
          },
          {
            type: "p",
            text: "Always install packages inside your active virtual environment (`python -m pip install <package>`), save your dependencies with `python -m pip freeze > requirements.txt`, and reinstall with `python -m pip install -r requirements.txt`.",
          },
        ],
      },
    ],
  },

  problems: {
    slug: "problems",
    eyebrow: "Resources",
    title: "Problems and Fixes",
    intro: "Common Python, terminal, virtual environment, and Git issues and how to fix them.",
    sections: [
      {
        id: "python-and-the-terminal",
        title: "Python and the Terminal",
        blocks: [
          {
            type: "details",
            summary: "1. The terminal says command not found",
            blocks: [
              {
                type: "p",
                text: "Close and reopen the terminal after installing a program so `PATH` reloads. On Mac/Linux, use `python3` until `.venv` is activated.",
              },
            ],
          },
          {
            type: "details",
            summary: "2. Windows: Python was not found / Microsoft Store opens",
            blocks: [
              {
                type: "p",
                text: "Windows App Execution Aliases intercept `python`. Install Python from `python.org`, then go to **Settings > Apps > Advanced app settings > App execution aliases** and turn off `python.exe` and `python3.exe`. Open a new Git Bash window.",
              },
            ],
          },
          {
            type: "details",
            summary: "3. A Mac says Python 3.9, though you installed 3.14",
            blocks: [
              {
                type: "p",
                text: "`/usr/bin/python3` is Apple's developer Python (do not delete it). Reopen your terminal, or run `/Applications/Python 3.14/Update Shell Profile.command` and check `which python3`.",
              },
            ],
          },
          {
            type: "details",
            summary: "4. The prompt does not show (.venv)",
            blocks: [
              {
                type: "p",
                text: "You must activate `.venv` in every new terminal session. Run `source .venv/bin/activate` (Mac/Linux) or `source .venv/Scripts/activate` (Windows Git Bash, where `(.venv)` appears on the line above the prompt). Run `ls` to verify you are in your project folder.",
              },
            ],
          },
          {
            type: "details",
            summary: "5. Linux: ensurepip is not available",
            blocks: [
              {
                type: "p",
                text: "On Ubuntu/Debian, install the venv package for your Python version: `sudo apt install python3.14-venv` (or matching version), then rerun `python3 -m venv .venv`.",
              },
            ],
          },
          {
            type: "details",
            summary: "6. ModuleNotFoundError: No module named 'pandas'",
            blocks: [
              {
                type: "p",
                text: "Either `.venv` is not active in this terminal, or the package is not installed yet. Activate `.venv` and run `python -m pip install pandas` (or `python -m pip install -r requirements.txt`).",
              },
            ],
          },
          {
            type: "details",
            summary: "7. Git asks for a password in the terminal",
            blocks: [
              {
                type: "p",
                text: "GitHub no longer accepts account passwords over HTTPS. Press `Ctrl+C`, install Git Credential Manager, or on Mac/Linux run `git credential-manager configure`.",
              },
            ],
          },
          {
            type: "details",
            summary: "8. .gitignore does not work",
            blocks: [
              {
                type: "p",
                text: "Often caused by PowerShell 5.1 `echo` writing UTF-16 encoding or saving as `.gitignore.txt`. Recreate `.gitignore` directly inside VS Code/PyCharm with UTF-8 encoding and no `.txt` extension.",
              },
            ],
          },
        ],
      },
    ],
  },

  "back-into-your-project": {
    slug: "back-into-your-project",
    eyebrow: "Resources",
    title: "Back Into Your Project",
    intro: "A quick checklist whenever you sit down to continue working on your project.",
    sections: [
      {
        id: "checklist",
        title: "Four Steps to Resume",
        blocks: [
          {
            type: "h3",
            text: "1. Move into your project folder",
          },
          { type: "code", code: "cd ~/python-ai-project", language: "Terminal" },
          {
            type: "details",
            summary: "No such file or directory?",
            blocks: [{ type: "p", text: "Navigate to the folder path where you created your project in Module 01." }],
          },
          {
            type: "h3",
            text: "2. Open the folder in your editor",
          },
          { type: "code", code: "code .", language: "Terminal" },
          {
            type: "details",
            summary: "command not found: code?",
            blocks: [{ type: "p", text: "Open VS Code or PyCharm normally and use **File -> Open Folder…**." }],
          },
          {
            type: "h3",
            text: "3. Activate your virtual environment",
          },
          {
            type: "os-tabs",
            macLinux: { code: "source .venv/bin/activate", language: "Terminal" },
            windows: { code: "source .venv/Scripts/activate", language: "Terminal (Git Bash)" },
          },
          {
            type: "details",
            summary: "No such file or directory at the source line?",
            blocks: [
              {
                type: "p",
                text: "Create `.venv` with `python3 -m venv .venv` (Mac/Linux) or `python -m venv .venv` (Windows), activate it, and run `python -m pip install -r requirements.txt`.",
              },
            ],
          },
          {
            type: "h3",
            text: "4. Verify (.venv) in your prompt",
          },
          {
            type: "p",
            text: "Confirm `(.venv)` appears in your terminal prompt before running Python or installing packages.",
          },
        ],
      },
    ],
  },

  documentation: {
    slug: "documentation",
    eyebrow: "Resources",
    title: "Documentation",
    intro: "Official docs and free interactive references by module. Nothing here is required.",
    sections: [
      {
        id: "by-module",
        title: "Links by Module",
        blocks: [
          {
            type: "table",
            headers: ["Module", "Useful references"],
            rows: [
              ["01 Hello, World", "[Teachable Machine](https://teachablemachine.withgoogle.com/), [Python Tutor](https://pythontutor.com/), [The Python Tutorial](https://docs.python.org/3/tutorial/)"],
              ["02 Python Essentials", "[Python Tutor](https://pythontutor.com/), [Python Tutorial ch 3–5](https://docs.python.org/3/tutorial/introduction.html)"],
              ["03 OOP: Fundamentals", "[Python Tutor](https://pythontutor.com/), [Python Tutorial: Classes](https://docs.python.org/3/tutorial/classes.html)"],
              ["04 OOP: Advanced", "[pytest: Get Started](https://docs.pytest.org/en/stable/getting-started.html)"],
              ["05 Works on My Machine", "[Learn Git Branching](https://learngitbranching.js.org/), [Virtual Environments and Packages](https://docs.python.org/3/tutorial/venv.html)"],
              ["06 Data: Exploration", "[pandas Getting started tutorials](https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html)"],
              ["07 Data: Quality", "[pandas Working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)"],
              ["08 Data: Visualization", "[From Data to Viz](https://www.data-to-viz.com/), [Python Graph Gallery](https://python-graph-gallery.com/), [Matplotlib cheatsheets](https://matplotlib.org/cheatsheets/), [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/)"],
              ["09 ML: Theory", "[MLU-Explain](https://mlu-explain.github.io/), [scikit-learn Getting started](https://scikit-learn.org/stable/getting_started.html)"],
              ["10 ML: Practice", "[MLU-Explain](https://mlu-explain.github.io/), [Column Transformer with Mixed Types](https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html)"],
              ["11 ML: Deployment", "[Streamlit: Create an app](https://docs.streamlit.io/get-started/tutorials/create-an-app), [Streamlit Cheat sheet](https://docs.streamlit.io/develop/quick-reference/cheat-sheet), [Model persistence](https://scikit-learn.org/stable/model_persistence.html), [argparse tutorial](https://docs.python.org/3/howto/argparse.html)"],
              ["12 The Final Commit", "[Google PAIR Measuring Fairness](https://pair.withgoogle.com/explorables/measuring-fairness/), [EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993)"],
            ],
          },
        ],
      },
    ],
  },

  videos: {
    slug: "videos",
    eyebrow: "Resources",
    title: "Videos",
    intro: "Optional, free video playlists and curated external videos across Modules 01–11.",
    sections: [
      {
        id: "playlists",
        title: "The Playlists",
        blocks: [
          {
            type: "callout",
            variant: "video",
            title: "VIDEO",
            paragraphs: [
              "Videos are optional supplements. Where a video differs from a module page (such as `encoding=\"utf-8\"`, `Path(__file__).parent` vs `Path.cwd()`, or `plt.subplots()`), the module page always wins.",
            ],
          },
          {
            type: "ul",
            items: [
              "[**Python for AI** (YouTube Playlist)](https://www.youtube.com/playlist?list=PLQ10yv3WDdnYsEqGoAq6Komz_BWNBOY6q) — Course playlist covering setup, Git, Python basics, OOP, virtual environments, pandas, Matplotlib/Seaborn, and ML.",
              "[**PyOps: Python Meets DevOps** (YouTube Playlist)](https://www.youtube.com/playlist?list=PLQ10yv3WDdnaiX3OH4Yhnt7Swy5R1q7ze) — 8-video side series (chat app + MongoDB + Docker + cloud; not part of the graded course).",
            ],
          },
        ],
      },
      {
        id: "topics",
        title: "Curated Channels & Topics (80 Videos)",
        blocks: [
          {
            type: "table",
            headers: ["Modules", "Topics covered"],
            rows: [
              ["01–02", "Setup (Windows/Mac/VS Code/PyCharm), Git basics, Python I/O, types, loops, functions, try/except, files, CGP Grey on AI"],
              ["03–05", "OOP basics & classes, Corey Schafer OOP 1/4/5/6, ArjanCodes Dataclasses, pixegami Pytest, Virtual Envs, Git & GitHub crash course"],
              ["06–08", "Pandas load/inspect/clean (Corey Schafer 1/4/8/9), Matplotlib & Seaborn setup and plotting, `pathlib`"],
              ["09–11", "StatQuest (Bias/Variance, Cross Validation, Random Forests, Confusion Matrix, R-squared), Joblib/Pickle, Streamlit"],
            ],
          },
        ],
      },
    ],
  },

  "linkedin-learning": {
    slug: "linkedin-learning",
    eyebrow: "Resources",
    title: "LinkedIn Learning",
    intro: "Optional LinkedIn Learning videos and courses (free with your Elevera student account), mapped to Modules 01–12.",
    sections: [
      {
        id: "courses",
        title: "Recommended Videos by Module",
        blocks: [
          {
            type: "table",
            headers: ["Module", "LinkedIn Learning titles"],
            rows: [
              ["01", "*Breaking down the machine learning lifecycle* (Kesha Williams); *Initialize a repository locally and sync it* (Barbara Forbes)"],
              ["02", "*Variables and simple data types* (Joe Marini); *Python Essential Training* (Ryan Mitchell, 4h23m)"],
              ["03", "*Basic class definition* (Joe Marini); *Python Object-Oriented Programming* (Joe Marini, 1h56m)"],
              ["04", "*Defining a data class* & *Understanding composition* (Joe Marini)"],
              ["05", "*Create a branch in your repository* (Barbara Forbes); *Branches* (Ray Villalobos)"],
              ["06", "*Get an overview of the data and displaying it* & *Working with groupby* (Jonathan Fernandes)"],
              ["07", "*Working with missing data* (Jonathan Fernandes); *Extreme value analysis for outliers* (Lillian Pierson); *Data Cleaning in Python Essential Training* (Miki Tebeka)"],
              ["08", "*Selecting optimal data graphics* & *Introduction to the matplotlib and Seaborn libraries* (Lillian Pierson)"],
              ["09", "*Perform a train-test split* (Madecraft); *Dummy model* (Matt Harrison)"],
              ["10", "*Automate preprocessing with pipelines* (Madecraft); *Exploring common classification metrics* (Kesha Williams); *Applied Machine Learning: Foundations* (Matt Harrison)"],
              ["11", "*AI-Powered Dashboards with Streamlit* (Megan Silvey); *Command-line arguments* (Ryan Mitchell)"],
              ["12", "*Risk-based approach* & *Navigating the EU AI Act* (Tristan Ingold); *Combating bias* (Kesha Williams)"],
            ],
          },
        ],
      },
    ],
  },

  "visual-maps": {
    slug: "visual-maps",
    eyebrow: "Resources",
    title: "Visual Maps",
    intro: "Interactive concept maps summarizing key mental models in the course.",
    sections: [
      {
        id: "module-09-maps",
        title: "Module 09: ML: Theory",
        blocks: [
          {
            type: "callout",
            variant: "tip",
            title: "MAP 1 — MAIN",
            paragraphs: [
              "**Machine learning, the whole module** — 16 connected concepts walking through apartment price prediction: features & target -> train/test split -> baseline model -> overfitting -> cross-validation -> algorithms -> evaluation metrics -> saved pipeline.",
            ],
          },
          {
            type: "callout",
            variant: "note",
            title: "MAP 2 — BONUS (NOT ON THE EXAM)",
            paragraphs: [
              "**Where this leads: deep learning to agents** — 11 connected concepts from artificial neurons and gradient descent to CNNs, transformers, LLMs, and agentic AI.",
            ],
          },
        ],
      },
    ],
  },
};

export const ABOUT_PAGES: Record<string, InfoPageData> = {
  "course-plan": {
    slug: "course-plan",
    eyebrow: "About the Course",
    title: "Course Plan",
    intro: "Scope: 30 YHP (yrkeshögskolepoäng). Language: English. Course name: Pythonprogrammering för AI-utveckling.",
    sections: [
      {
        id: "learning-outcomes",
        title: "What You Can Do After the Course",
        blocks: [
          {
            type: "p",
            text: "The 23 official learning outcomes are split into **Knowledge** (outcomes 1–11, tested on The Digital Exam), **Skills** (outcomes 12–21, tested in The Project), and **Competences** (outcomes 22–23, tested in The Project).",
          },
          {
            type: "table",
            headers: ["Category", "Outcomes", "Assessed in"],
            rows: [
              ["Knowledge (Kunskaper)", "1–11: Python syntax/stdlib, advanced OOP, Git, AI concepts & usage, data processing, visualization, AI workflow, ML algorithms, data quality, prep-to-deployment", "The Digital Exam (IG / G)"],
              ["Skills (Färdigheter)", "12–21: Plan/complete AI projects, solve programming problems, apply OOP, use VS Code/PyCharm, use Git, reflect on AI, process with pandas, visualize with Matplotlib/Seaborn, explain workflow, train ML models", "The Project (IG / G / VG)"],
              ["Competences (Kompetenser)", "22–23: Independently develop/test/debug Python & OOP; independently carry out AI workflows (processing, training, inference, reflection)", "The Project (IG / G / VG)"],
            ],
          },
        ],
      },
      {
        id: "grading",
        title: "How the Grade Is Set",
        blocks: [
          {
            type: "p",
            text: "You need at least **G** on both **The Digital Exam** and **The Project** to pass the course. The course grade is **VG** if and only if you get **G** on the Exam and **VG** on the Project.",
          },
          {
            type: "ul",
            items: [
              "**IG (Icke godkänt / Fail)**: Does not meet the requirements for G.",
              "**G (Godkänt / Pass)**: Meets all required outcomes cleanly and reproducibly.",
              "**VG (Väl godkänt / Pass with distinction)**: Demonstrates independent, well-justified choices, model comparison, validated prediction interface, and concrete reflection on limitations.",
            ],
          },
        ],
      },
    ],
  },

  schedule: {
    slug: "schedule",
    eyebrow: "About the Course",
    title: "Schedule",
    intro: "26 October 2026 to 15 January 2027. One module per week, self-paced.",
    sections: [
      {
        id: "rhythm",
        title: "Weekly Rhythm",
        blocks: [
          {
            type: "ul",
            items: [
              "**All week**: Self-paced work through the module pages.",
              "**Mondays 15:00–17:00**: Optional Live pass (recorded, walks through the previous week's module).",
              "**Fridays 11:00–12:00**: Optional Supervision (not recorded; moved to Wed 23 Dec & Wed 30 Dec in weeks 52–53).",
            ],
          },
        ],
      },
      {
        id: "weeks",
        title: "Week-by-Week Plan",
        blocks: [
          {
            type: "table",
            headers: ["Week", "Module", "Milestones"],
            rows: [
              ["Wk 43", "01 Hello, World", "Pre-start week"],
              ["Wk 44", "02 Python Essentials", "Live pass 01 (Mon 26 Oct) • Supervision (Fri 30 Oct) • **The Project Opens**"],
              ["Wk 45", "03 OOP: Fundamentals", "Live pass 02 (Mon 2 Nov) • Supervision (Fri 6 Nov)"],
              ["Wk 46", "04 OOP: Advanced", "Live pass 03 (Mon 9 Nov) • Supervision (Fri 13 Nov)"],
              ["Wk 47", "05 Works on My Machine", "Live pass 04 (Mon 16 Nov) • Supervision (Fri 20 Nov)"],
              ["Wk 48", "06 Data: Exploration", "Live pass 05 (Mon 23 Nov) • Supervision (Fri 27 Nov)"],
              ["Wk 49", "07 Data: Quality", "Live pass 06 (Mon 30 Nov) • Supervision (Fri 4 Dec)"],
              ["Wk 50", "08 Data: Visualization", "Live pass 07 (Mon 7 Dec) • Supervision (Fri 11 Dec)"],
              ["Wk 51", "09 ML: Theory", "Live pass 08 (Mon 14 Dec) • Supervision (Fri 18 Dec)"],
              ["Wk 52", "10 ML: Practice", "Live pass 09 (Mon 21 Dec) • Supervision (Wed 23 Dec) • **The Exam Opens** (Mon 21 Dec 05:00 – Sun 27 Dec 23:59)"],
              ["Wk 53", "11 ML: Deployment", "Live pass 10 (Mon 28 Dec) • Supervision (Wed 30 Dec)"],
              ["Wk 1", "12 The Final Commit", "Live pass 11 (Mon 4 Jan) • Supervision (Fri 8 Jan) • **The Retake (omprov)** (Mon 4 Jan 05:00 – Wed 6 Jan 2027 23:59)"],
              ["Wk 2", "Wrap-up", "Live pass 12 (Mon 11 Jan) • Supervision (Fri 15 Jan) • **Submit Your Project** (Fri 15 Jan 2027, 23:59 on ItsLearning)"],
              ["Wk 4", "—", "**Resubmission (komplettering)** (Fri 29 Jan 2027, 23:59)"],
            ],
          },
        ],
      },
    ],
  },

  faq: {
    slug: "faq",
    eyebrow: "About the Course",
    title: "FAQ",
    intro: "Answers to the most common questions about the course, computer setup, exam, and project.",
    sections: [
      {
        id: "how-course-works",
        title: "How the Course Works",
        blocks: [
          {
            type: "details",
            summary: "Are live sessions mandatory?",
            blocks: [{ type: "p", text: "No. All live passes are optional and recorded. You can complete the entire course using this website alone." }],
          },
          {
            type: "details",
            summary: "Do I hand anything in each week?",
            blocks: [{ type: "p", text: "No. Only The Digital Exam and The Project are graded. Modules and exercises are voluntary." }],
          },
          {
            type: "details",
            summary: "Can I submit the project early or use my own folder names?",
            blocks: [{ type: "p", text: "Yes. You can submit as soon as you are ready (e.g., November or January), and you can organize folders and commit at your own pace." }],
          },
        ],
      },
      {
        id: "your-computer",
        title: "Your Computer",
        blocks: [
          {
            type: "details",
            summary: "Which Python version and editor should I use?",
            blocks: [{ type: "p", text: "Python 3.14 (3.12–3.15 all work). Windows, macOS, and Linux all work. VS Code is recommended if you are new; PyCharm is also great." }],
          },
        ],
      },
      {
        id: "the-exam",
        title: "The Exam",
        blocks: [
          {
            type: "details",
            summary: "How do I prepare for The Digital Exam?",
            blocks: [{ type: "p", text: "Read Modules 01–09 and complete the Self-Check quizzes. The exam has 33 multiple-choice questions (3 per learning outcome 1–11)." }],
          },
          {
            type: "details",
            summary: "What if I am ill or do not pass?",
            blocks: [{ type: "p", text: "Notify your `utbildningsledare` before the window closes and take the January retake (`omprov`)." }],
          },
        ],
      },
      {
        id: "the-project",
        title: "The Project",
        blocks: [
          {
            type: "details",
            summary: "Can I use my own dataset or AI tools?",
            blocks: [{ type: "p", text: "Yes to both! You can use your own dataset (anonymized locally before Git) or `apartments_raw.csv` from Module 07. AI tools are allowed just like at work, provided you understand and can explain every line of code." }],
          },
          {
            type: "details",
            summary: "How do I submit a private GitHub repository?",
            blocks: [{ type: "p", text: "Invite `neurothrone` as a collaborator in GitHub Settings > Access > Collaborators (or make the repo public) and submit the link on ItsLearning." }],
          },
        ],
      },
    ],
  },
};

export const EXAM_PAGES: Record<string, InfoPageData> = {
  exam: {
    slug: "exam",
    eyebrow: "Examinations",
    title: "The Digital Exam",
    intro: "A 75-minute multiple-choice exam on ItsLearning covering learning outcomes 1 to 11.",
    sections: [
      {
        id: "dates",
        title: "Dates",
        blocks: [
          {
            type: "table",
            headers: ["Sitting", "Window"],
            rows: [
              ["Ordinary Exam", "Mon 21 Dec, 05:00 to Sun 27 Dec, 23:59 (Week 52)"],
              ["Retake (`omprov`)", "Mon 4 Jan 2027, 05:00 to Wed 6 Jan 2027, 23:59 (Week 1)"],
            ],
          },
        ],
      },
      {
        id: "how-it-works",
        title: "How It Works",
        blocks: [
          {
            type: "table",
            headers: ["Detail", "Rule"],
            rows: [
              ["Where", "ItsLearning"],
              ["Questions", "33 multiple-choice questions, 4 options, 1 right answer"],
              ["Time limit", "75 minutes"],
              ["Attempts", "1 per window"],
              ["Software", "Web browser only (conceptual reading questions, no trick math)"],
            ],
          },
        ],
      },
      {
        id: "grading",
        title: "How the Grade Is Set",
        blocks: [
          {
            type: "p",
            text: "**G (Pass)** requires at least **20 of 33** correct answers (60%). **19 or fewer** is **IG (Fail)**, which leads to the retake (`omprov`). Both the ordinary exam and the retake can award **G**.",
          },
        ],
      },
    ],
  },

  project: {
    slug: "project",
    eyebrow: "Examinations",
    title: "The Project",
    intro: "An individual machine learning project and short report published in your GitHub repository.",
    sections: [
      {
        id: "dates",
        title: "Dates",
        blocks: [
          {
            type: "table",
            headers: ["Milestone", "Date"],
            rows: [
              ["Opens", "Mon 26 Oct (Week 44)"],
              ["Deadline", "Fri 15 Jan 2027, 23:59 (Week 2)"],
              ["Resubmission (`komplettering`)", "Fri 29 Jan 2027, 23:59 (Week 4)"],
            ],
          },
        ],
      },
      {
        id: "scope",
        title: "Scope: Smallest Project That Gets G",
        blocks: [
          {
            type: "p",
            text: "1 dataset, 1 trained model, 1 data visualization figure, 1 prediction script, and 2–4 pages of report text in `README.md`. You may use your own dataset or `apartments_raw.csv` from Module 07.",
          },
        ],
      },
      {
        id: "repository-contents",
        title: "What the Repository Must Contain",
        blocks: [
          {
            type: "ul",
            items: [
              "**The code and the data**: clean Python scripts with gradual Git commit history.",
              "**`README.md` report (2–4 pages)**: answers what problem you solve, dataset + source, data prep table, model choice + why, evaluation metrics in plain words, and concrete limitations/reflection.",
              "**A prediction step**: a script or app (e.g., `python scripts/predict.py --living-area 68 --rooms 3 --district Majorna` or Streamlit) that loads the saved model without re-training.",
              "**Reproducibility**: `requirements.txt` and `.gitignore` (no paid APIs or cloud accounts).",
            ],
          },
        ],
      },
      {
        id: "vg-criteria",
        title: "Requirements for VG",
        blocks: [
          {
            type: "ul",
            items: [
              "Justified choices at every step (cleaning, features, split, metric, model).",
              "Compare at least 2 models or feature sets on the same validation split.",
              "Input-validated prediction step runnable by a stranger following `README.md`.",
              "Concrete reflection on where your model fails, underrepresented cases, and real-world impact.",
            ],
          },
        ],
      },
      {
        id: "submission",
        title: "What You Submit",
        blocks: [
          {
            type: "p",
            text: "Submit the link to your GitHub repository on ItsLearning (no oral presentation). If your repo is private, add `neurothrone` as a collaborator in **Settings > Access > Collaborators**.",
          },
        ],
      },
    ],
  },

  "project-sv": {
    slug: "project-sv",
    eyebrow: "Examinations",
    title: "Projektet (Swedish)",
    intro: "Uppgiften finns på svenska och på engelska. De två säger samma sak.",
    sections: [
      {
        id: "kort-version",
        title: "Kort version",
        blocks: [
          {
            type: "ol",
            items: [
              "Välj ett dataset (eget eller `apartments_raw.csv` från Modul 07).",
              "Städa datan med `pandas` och dokumentera besluten.",
              "Skapa minst en tydlig datavisualisering med `matplotlib` eller `seaborn`.",
              "Träna och utvärdera en egen ML-modell med `scikit-learn`.",
              "Bygg ett förutsägelsesteg (`predict.py` eller Streamlit) som laddar den sparade modellen.",
              "Skriv rapporten i `README.md` (på svenska eller engelska) och lämna in GitHub-länken på ItsLearning.",
            ],
          },
        ],
      },
      {
        id: "datum",
        title: "Datum",
        blocks: [
          {
            type: "table",
            headers: ["Moment", "Datum"],
            rows: [
              ["Öppnar", "Mån 26 okt (Vecka 44)"],
              ["Sista inlämning", "Fre 15 jan 2027, 23:59 (Vecka 2)"],
              ["Komplettering", "Fre 29 jan 2027, 23:59 (Vecka 4)"],
            ],
          },
        ],
      },
      {
        id: "inlamning",
        title: "Vad du lämnar in",
        blocks: [
          {
            type: "p",
            text: "Lämna in länken till ditt GitHub-repo på ItsLearning. Om repot är privat, bjud in `neurothrone` som collaborator under **Settings > Access > Collaborators**.",
          },
        ],
      },
    ],
  },
};
