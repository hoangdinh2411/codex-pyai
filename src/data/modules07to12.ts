import { ModuleData } from "./types";

export const MODULES_07_TO_12: Record<string, ModuleData> = {
  "07": {
    id: "07",
    title: "Data: Quality",
    intro:
      "Goal: You find the problems in raw data, and choose a fix for each. A raw file of apartments, with its problems left in on purpose.",
    objectives: [
      "Identify the five common data quality problems: duplicates, untidy categories, wrong types, disguised missing values, and outliers.",
      "Clean raw data reproducibly in cleaning.py and document every decision.",
      "Handle missing values with .dropna(subset=...) or .fillna(median).",
      "Prevent data leakage by splitting before computing fill statistics.",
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
            text: "`apartments_raw.csv` (492 rows) contains duplicate rows, districts spelled up to 4 ways, missing values hidden as `0` or `-1`, and 3 prices with an extra digit. In this module you build `cleaning.py` and document your choices.",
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
            code: 'python -c "import pandas; print(pandas.__version__)"',
            language: "Terminal",
          },
          {
            type: "p",
            text: "Verify `practice/data/apartments_raw.csv` and `apartments.csv` are present, or download them directly below:",
          },
          {
            type: "downloads",
            title: "Course datasets (Module 07)",
            files: [
              { label: "apartments_raw.csv", href: "/data/apartments_raw.csv", description: "492 raw rows with duplicates, typos, disguised missing values, and outliers" },
              { label: "apartments.csv", href: "/data/apartments.csv", description: "Reference cleaned dataset (443 rows)" },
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
            type: "h3",
            text: "Five Kinds of Problem",
          },
          {
            type: "ul",
            items: [
              "**Duplicates**: `df.duplicated().sum()` and `df.drop_duplicates()`.",
              "**Untidy categories**: `df[\"district\"].str.strip().str.title()`.",
              "**Wrong type**: e.g., `\"3,0\"` strings -> `.str.replace(\",\", \".\").astype(float)`.",
              "**Disguised missing values**: `0` or `-1` -> `.replace(-1, np.nan)`.",
              "**Outliers**: Use IQR (`q3 + 3 * (q3 - q1)`) to find candidates, then inspect and decide.",
            ],
          },
          {
            type: "code",
            code: 'import numpy as np\nimport pandas as pd\n\ndf = df.drop_duplicates()\ndf["district"] = df["district"].str.strip().str.title()\ndf["year_built"] = df["year_built"].replace(0, np.nan)\ndf["monthly_fee"] = df["monthly_fee"].replace(-1, np.nan)',
            language: "Python",
            explain: [
              "`.str.strip().str.title()` merges `'majorna '`, `'MAJORNA'`, and `'Majorna'`.",
              "`np.nan` marks disguised sentinel values so pandas treats them as missing.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "LEAKAGE",
            paragraphs: [
              "**Split first, then prepare.** Always split into training and test sets before computing medians for `.fillna()`, otherwise test data leaks into your training statistics.",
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
            text: "Write `cleaning.py` for your project dataset, record a decision table in `README.md`, and commit and push your changes.",
          },
          {
            type: "code",
            code: 'git add .\ngit commit -m "Add the Module 07 practice"\ngit push',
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
              "`.dropna()` without `subset=` drops rows missing *any* column.",
              "Median is much less sensitive to extreme values than the mean.",
              "Categories must be one-hot encoded (`pd.get_dummies`), not numbered `0..5`.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "7 questions on data cleaning, outliers, encoding, and leakage." }],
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
              "Inspect with `.info()`, `.describe()`, `.value_counts()`, and `.isna().sum()` before cleaning.",
              "Convert `0` or `-1` sentinels to `NaN`.",
              "The IQR rule only flags candidates—you decide and document why.",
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
            scopeKey: "07",
            items: [
              { id: "c1", label: "I can spot duplicates, untidy text, wrong types, and disguised missing values." },
              { id: "c2", label: "I know why median is preferred over mean when outliers exist." },
              { id: "c3", label: "I know why split-first prevents data leakage." },
              { id: "c4", label: "My cleaning.py and decision table are committed." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "A column has Majorna, majorna  and MAJORNA. How many districts does .value_counts() count?",
        options: [
          { key: "A", text: "One, capital letters are ignored" },
          { key: "B", text: "Three, each way of writing is its own value" },
          { key: "C", text: "None, the count stops with an error" },
          { key: "D", text: "Two, spaces are ignored" },
        ],
        correct: "B",
        explanation: "pandas compares strings exactly; `.str.strip().str.title()` normalizes them.",
      },
      {
        question: ".describe() shows a year_built of 0. What does .isna().sum() count for those rows?",
        options: [
          { key: "A", text: "Each 0 as one missing value" },
          { key: "B", text: "Only the 0 in the first row" },
          { key: "C", text: "Nothing: to pandas, 0 is a real number" },
          { key: "D", text: "It stops with an error, because no building is from year 0" },
        ],
        correct: "C",
        explanation: "pandas treats `0` as a valid number until you replace it with `NaN`.",
      },
      {
        question: "A table has many rows where only elevator is empty. You run .dropna() without arguments. What happens?",
        options: [
          { key: "A", text: "Rows with a gap in any column are removed" },
          { key: "B", text: "Only the empty cells are removed" },
          { key: "C", text: "Only rows with elevator empty are removed" },
          { key: "D", text: "The empty cells are filled with 0" },
        ],
        correct: "A",
        explanation: "Use `subset=[...]` to restrict which columns trigger dropping a row.",
      },
      {
        question: "Five fees are 2,100, 2,400, 2,500, 2,700 and 9,900. Which fill value is changed least by the 9,900?",
        options: [
          { key: "A", text: "The mean" },
          { key: "B", text: "The highest fee" },
          { key: "C", text: "The sum of all five fees" },
          { key: "D", text: "The median" },
        ],
        correct: "D",
        explanation: "The median is 2,500, while the mean is pulled up to 3,920.",
      },
      {
        question: "You look at a price the IQR rule marked, and decide that it is a real, expensive apartment. What do you do?",
        options: [
          { key: "A", text: "Remove it anyway, since the rule marked it" },
          { key: "B", text: "Change the rule until it marks nothing" },
          { key: "C", text: "Keep it, and write down why" },
          { key: "D", text: "Replace it with the median price" },
        ],
        correct: "C",
        explanation: "Rules only surface candidates; domain judgment decides and documents.",
      },
      {
        question: "A classmate turns the six districts into the numbers 0 to 5. What does that wrongly tell the model?",
        options: [
          { key: "A", text: "That every apartment has a district" },
          { key: "B", text: "That there are six districts" },
          { key: "C", text: "That the districts have an order" },
          { key: "D", text: "That a district is a category" },
        ],
        correct: "C",
        explanation: "Unordered categories should be one-hot encoded so no fake order is implied.",
      },
      {
        question: "You fill the missing fees with the median of all the data, and only then set the test data aside. What is wrong?",
        options: [
          { key: "A", text: "The test data helped choose the fill value" },
          { key: "B", text: "The median cannot be used for money, such as fees" },
          { key: "C", text: "The training data becomes too small" },
          { key: "D", text: "Nothing, the median is the same either way" },
        ],
        correct: "A",
        explanation: "That is data leakage; split first, then fit/compute statistics on training data only.",
      },
    ],
  },

  "08": {
    id: "08",
    title: "Data: Visualization",
    intro:
      "Goal: You choose the figure that answers a question, and make it readable. Figures with Matplotlib and Seaborn, from the cleaned apartments.",
    objectives: [
      "Install matplotlib and seaborn and update requirements.txt.",
      "Pick the right chart type for the question (histogram, box plot, scatter plot, bar chart, line chart).",
      "Write answer-stating titles, unit-labeled axes, and start bar charts at 0.",
      "Save figures cleanly with fig.savefig(..., bbox_inches='tight').",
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
            text: "A clear figure communicates patterns in seconds that a 443-row table hides. You will use Matplotlib for drawing and Seaborn for concise statistical plots.",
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
            code: "python -m pip install matplotlib seaborn\npython -m pip freeze > requirements.txt",
            language: "Terminal",
          },
          {
            type: "downloads",
            title: "Cleaned dataset (Module 08)",
            files: [
              { label: "apartments_clean.csv", href: "/data/apartments_clean.csv", description: "443 cleaned apartments ready for plotting" },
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
            type: "table",
            headers: ["Question", "Figure"],
            rows: [
              ["Spread of one number", "Histogram (`ax.hist`) or Box plot (`sns.boxplot`)"],
              ["Two numbers together", "Scatter plot (`ax.scatter` / `sns.scatterplot`)"],
              ["One number per group", "Bar chart (`ax.bar` / `ax.barh`)"],
              ["Change over time", "Line chart (`ax.plot`)"],
            ],
          },
          {
            type: "code",
            code: 'import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nmedian_price = apartments.groupby("district")["price"].median().sort_values()\nax.barh(median_price.index, median_price.values / 1_000_000)\nax.set_title("Centrum costs more than twice as much as Angered")\nax.set_xlabel("Median price (million SEK)")\nfig.savefig("figures/my_figure.png", bbox_inches="tight")',
            language: "Python",
            explain: [
              "State the takeaway in the title rather than just naming the axes.",
              "Always call `fig.savefig(...)` *after* drawing and labeling.",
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
            text: "Create `figures/` and `scripts/my_figure.py` to generate and save at least one readable figure for your project, then commit and push.",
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
              "In a box plot, the line inside the box is the median and the box spans Q1 to Q3.",
              "Bar charts must start at 0 so bar lengths stay proportional to values.",
              "One huge outlier stretches the axis and hides the distribution of normal rows.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "7 questions on choosing and reading figures." }],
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
              "Let the question pick the figure.",
              "Use answer-stating titles and include units on axes.",
              "Inspect raw outliers before plotting so they don't squash your chart.",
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
            scopeKey: "08",
            items: [
              { id: "c1", label: "matplotlib and seaborn are installed and in requirements.txt." },
              { id: "c2", label: "I can pick the right chart for a question." },
              { id: "c3", label: "My figure has an answer-stating title, unit labels, and 0-based bars." },
              { id: "c4", label: "scripts/my_figure.py and figures/ are committed." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "You want to see whether larger apartments have higher monthly fees. Which figure fits?",
        options: [
          { key: "A", text: "A bar chart" },
          { key: "B", text: "A line chart" },
          { key: "C", text: "A scatter plot" },
          { key: "D", text: "A box plot" },
        ],
        correct: "C",
        explanation: "A scatter plot compares two numeric variables with one dot per row.",
      },
      {
        question: "You want to see how the prices per square meter are spread: most of them, and the rare ones. Which figure fits?",
        options: [
          { key: "A", text: "A histogram" },
          { key: "B", text: "A scatter plot" },
          { key: "C", text: "A line chart" },
          { key: "D", text: "A table of every price" },
        ],
        correct: "A",
        explanation: "A histogram groups a single numeric variable into bins and counts each.",
      },
      {
        question: "What does the line inside the box of a box plot show?",
        options: [
          { key: "A", text: "The mean" },
          { key: "B", text: "The highest value" },
          { key: "C", text: "The number of values" },
          { key: "D", text: "The median" },
        ],
        correct: "D",
        explanation: "The inner line is the median; the box spans Q1 to Q3.",
      },
      {
        question: "Which title helps the reader most?",
        options: [
          { key: "A", text: "Figure 1" },
          { key: "B", text: "Centrum costs more than twice as much as Angered" },
          { key: "C", text: "Median price per district, a bar chart made with Matplotlib" },
          { key: "D", text: "Prices" },
        ],
        correct: "B",
        explanation: "A good title states the answer to the figure's question.",
      },
      {
        question: "A bar chart's axis starts at 1.4 million instead of zero. What happens?",
        options: [
          { key: "A", text: "Small differences between the bars look large" },
          { key: "B", text: "The bars show the wrong numbers" },
          { key: "C", text: "Nothing, only the labels change" },
          { key: "D", text: "The bars become the same height" },
        ],
        correct: "A",
        explanation: "Truncated bar axes exaggerate differences visually.",
      },
      {
        question: "A histogram of the prices has almost every apartment in a few bars on the left, and an axis that goes to 40 million. What is the most likely reason?",
        options: [
          { key: "A", text: "Too many bins" },
          { key: "B", text: "Most apartments cost almost nothing" },
          { key: "C", text: "A few very large values stretch the axis" },
          { key: "D", text: "Matplotlib cannot draw prices" },
        ],
        correct: "C",
        explanation: "Extreme outliers stretch the x-axis and compress normal values.",
      },
      {
        question: "Three dots sit high above the rest of your scatter plot: ordinary apartments with huge prices. Which step comes next?",
        options: [
          { key: "A", text: "Train anyway, and look at the figure again after" },
          { key: "B", text: "Check those prices, and clean the wrong ones" },
          { key: "C", text: "Draw a bar chart instead, which hides them" },
          { key: "D", text: "Remove the figure from your report" },
        ],
        correct: "B",
        explanation: "Inspect and clean data errors before training a model.",
      },
    ],
  },

  "09": {
    id: "09",
    title: "ML: Theory",
    intro:
      "Goal: You train your first models, measure them on data they have not seen, and save a pipeline. Five algorithms, overfitting, accuracy that lies, and a saved model with scikit-learn.",
    objectives: [
      "Distinguish features vs. target and regression vs. classification.",
      "Compare supervised, unsupervised, and reinforcement learning.",
      "Use train_test_split, baselines, cross-validation, and detect overfitting vs. underfitting.",
      "Save a complete preprocessing + model pipeline using joblib.",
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
            text: "Module 09 introduces supervised machine learning with `scikit-learn` (`sklearn`) and saving pipelines with `joblib`.",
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
            code: "python -m pip install scikit-learn\npython -m pip freeze > requirements.txt",
            language: "Terminal",
          },
          {
            type: "downloads",
            title: "Cleaned dataset (Module 09)",
            files: [
              { label: "apartments_clean.csv", href: "/data/apartments_clean.csv", description: "443 cleaned apartments for training and evaluation" },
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
            type: "ul",
            items: [
              "**Features & Target**: Features are input columns; Target is what you predict. **Regression** predicts a number; **Classification** predicts a category.",
              "**Overfitting vs. Underfitting**: Overfitting memorizes training data (low train error, high test error); underfitting is too simple (high error on both).",
              "**Five Algorithms**: Linear Regression, Logistic Regression, Decision Tree, Random Forest, and k-NN (requires `StandardScaler`).",
              "**Save the Pipeline**: `make_pipeline(StandardScaler(), KNeighborsRegressor())` saved with `joblib.dump(...)` ensures new data gets the exact same scaling.",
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
            text: "Add a `## The model` section to `README.md` stating your problem type (regression or classification), evaluation metric, and baseline, then commit and push.",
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
              "Always pick a metric and baseline before training.",
              "High accuracy can hide 0 recall when classes are imbalanced.",
              "Parameters (like slopes) are learned; hyperparameters (like `max_depth`) are chosen before training.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "7 questions on ML theory, overfitting, metrics, and pipelines." }],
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
              "Split data first; compare models with cross-validation on training data.",
              "Save the scaler and model together in one pipeline with `joblib`.",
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
            scopeKey: "09",
            items: [
              { id: "c1", label: "scikit-learn is installed and in requirements.txt." },
              { id: "c2", label: "I can explain features vs. target and regression vs. classification." },
              { id: "c3", label: "I can spot overfitting vs. underfitting." },
              { id: "c4", label: "I documented my problem type, metric, and baseline in README.md." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "A model guesses how many days an apartment stays for sale, from its size and district. What is the number of days?",
        options: [
          { key: "A", text: "A feature" },
          { key: "B", text: "A hyperparameter" },
          { key: "C", text: "The target" },
          { key: "D", text: "The baseline" },
        ],
        correct: "C",
        explanation: "The target is the value the model predicts.",
      },
      {
        question: "Which of these is a classification problem?",
        options: [
          { key: "A", text: "Guessing a used car's price from its age" },
          { key: "B", text: "Guessing tomorrow's temperature" },
          { key: "C", text: "Guessing how many visitors a shop gets on Saturday" },
          { key: "D", text: "Guessing whether a photo shows a cat" },
        ],
        correct: "D",
        explanation: "Predicting a category (cat / not cat) is classification.",
      },
      {
        question: "A program learns to park a car by trying, and gets points when it does well. Which kind of learning is that?",
        options: [
          { key: "A", text: "Supervised learning" },
          { key: "B", text: "Unsupervised learning" },
          { key: "C", text: "Classification" },
          { key: "D", text: "Reinforcement learning" },
        ],
        correct: "D",
        explanation: "Learning by trial and reward points is reinforcement learning.",
      },
      {
        question: "Why decide on a baseline before you train?",
        options: [
          { key: "A", text: "Without one, scikit-learn cannot train" },
          { key: "B", text: "It is the bar the model must beat" },
          { key: "C", text: "It makes training faster" },
          { key: "D", text: "It replaces the test data" },
        ],
        correct: "B",
        explanation: "If your model cannot beat a simple baseline (like the median), it has learned nothing useful.",
      },
      {
        question: "Four trees are measured with MAE, first on the apartments they trained on, then on the test data. Which one has overfitted?",
        options: [
          { key: "A", text: "410,000 SEK, then 420,000 SEK" },
          { key: "B", text: "15,000 SEK, then 350,000 SEK" },
          { key: "C", text: "800,000 SEK, then 810,000 SEK" },
          { key: "D", text: "300,000 SEK, then 290,000 SEK" },
        ],
        correct: "B",
        explanation: "Very low training error (15k) paired with high test error (350k) indicates overfitting.",
      },
      {
        question: "Only 5 percent of the apartments cost over 6 million. A model that never says yes has an accuracy of 0.95. Is it a good model?",
        options: [
          { key: "A", text: "Yes, 0.95 is close to perfect" },
          { key: "B", text: "Yes, if it was measured on the test data" },
          { key: "C", text: "No, it finds none of the expensive ones" },
          { key: "D", text: "No, accuracy must be over 0.99" },
        ],
        correct: "C",
        explanation: "Accuracy hides 0 recall on rare classes.",
      },
      {
        question: "Why is the scaler saved together with the model?",
        options: [
          { key: "A", text: "The file gets smaller" },
          { key: "B", text: "New data gets the same scaling" },
          { key: "C", text: "joblib cannot save a model alone" },
          { key: "D", text: "The scaler is a hyperparameter" },
        ],
        correct: "B",
        explanation: "Saving the pipeline ensures inference data is scaled with training statistics.",
      },
    ],
  },

  "10": {
    id: "10",
    title: "ML: Practice",
    intro:
      "Goal: You compare models fairly, and judge a classifier by what it finds. One pipeline that prepares the data and trains the model together.",
    objectives: [
      "Build a ColumnTransformer + Pipeline for numeric imputation/scaling and OneHotEncoder.",
      "Compare models fairly on the same split and cross-validation.",
      "Interpret MAE, RMSE, R², confusion matrices, precision, and recall.",
      "Tune hyperparameters with GridSearchCV on training data only.",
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
            text: "Real projects bundle preprocessing (`SimpleImputer`, `OneHotEncoder`, `StandardScaler`) inside a `ColumnTransformer` + `Pipeline` so zero leakage can occur.",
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
            text: "Activate `.venv` (with `pandas`, `scikit-learn`, and `matplotlib`) and verify `practice/data/apartments_clean.csv`.",
          },
          {
            type: "downloads",
            title: "Cleaned dataset (Module 10)",
            files: [
              { label: "apartments_clean.csv", href: "/data/apartments_clean.csv", description: "443 cleaned apartments for ColumnTransformer & model comparison" },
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
            code: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.ensemble import RandomForestRegressor\n\nprep = ColumnTransformer([\n    ("num", SimpleImputer(strategy="median"), ["living_area", "rooms", "monthly_fee"]),\n    ("cat", OneHotEncoder(handle_unknown="ignore"), ["district"]),\n])\nmodel = make_pipeline(prep, RandomForestRegressor(random_state=1))',
            language: "Python",
            explain: [
              "`ColumnTransformer` routes numeric and categorical columns to separate transformers.",
              "`handle_unknown=\"ignore\"` prevents crashes if unseen categories appear at prediction time.",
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
            text: "Write `scripts/compare_models.py` comparing at least a baseline and two real models, record the comparison table in `README.md`, and commit & push.",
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
              "RMSE penalizes large errors more heavily than MAE; R² measures variance explained.",
              "Precision = share of positive predictions that were right; Recall = share of actual positives found.",
              "Use the test set only once at the very end.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "6 questions on pipelines, fair comparison, tuning, and metrics." }],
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
              "`ColumnTransformer` inside a pipeline keeps preparation leak-free.",
              "Use `GridSearchCV` on training data, then evaluate the winner once on the test set.",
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
            scopeKey: "10",
            items: [
              { id: "c1", label: "I can build a ColumnTransformer + Pipeline." },
              { id: "c2", label: "I can compare models fairly using CV and a baseline." },
              { id: "c3", label: "I can read a confusion matrix and trade off precision vs. recall." },
              { id: "c4", label: "scripts/compare_models.py and README comparison are committed." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "Why fill in missing values inside the pipeline, and not on all the data before the split?",
        options: [
          { key: "A", text: "The pipeline fills them in faster" },
          { key: "B", text: "pandas cannot fill in missing values" },
          { key: "C", text: "Only the training data sets the values" },
          { key: "D", text: "Missing values are not allowed in the test data" },
        ],
        correct: "C",
        explanation: "Fitting the imputer inside the pipeline prevents test data leakage.",
      },
      {
        question: "You compare three models. Which way is fair?",
        options: [
          { key: "A", text: "Each model gets its own random split" },
          { key: "B", text: "The same split and measure for every model" },
          { key: "C", text: "Each model is measured with the metric it scores best on" },
          { key: "D", text: "The model that trains fastest wins" },
        ],
        correct: "B",
        explanation: "Comparing models requires the exact same split and metric.",
      },
      {
        question: "A model's RMSE is much larger than its MAE. What does that tell you?",
        options: [
          { key: "A", text: "The model is overfitting" },
          { key: "B", text: "The model explains nothing" },
          { key: "C", text: "The test data is too small" },
          { key: "D", text: "A few predictions miss by very much" },
        ],
        correct: "D",
        explanation: "Squaring errors before averaging makes RMSE sensitive to large misses.",
      },
      {
        question: "A grid search tries six combinations of settings. Which data does it use to choose?",
        options: [
          { key: "A", text: "The training data, with cross-validation" },
          { key: "B", text: "The test data" },
          { key: "C", text: "Both, half each" },
          { key: "D", text: "New data, after the project is done" },
        ],
        correct: "A",
        explanation: "Hyperparameter tuning belongs on training data via cross-validation.",
      },
      {
        question: "A smoke alarm should never stay quiet during a fire, even if it sometimes rings at burnt toast. Which number matters most?",
        options: [
          { key: "A", text: "Precision" },
          { key: "B", text: "Accuracy" },
          { key: "C", text: "Recall" },
          { key: "D", text: "R²" },
        ],
        correct: "C",
        explanation: "Recall measures the share of actual fires detected.",
      },
      {
        question: "You measure on the test data, change a setting, and measure again, ten times. What is the problem?",
        options: [
          { key: "A", text: "Nothing, more measurements are better" },
          { key: "B", text: "The test result is now too good to trust" },
          { key: "C", text: "The model forgets the training data" },
          { key: "D", text: "The test data gets smaller each time" },
        ],
        correct: "B",
        explanation: "Repeated peeking leaks test set information into your design choices.",
      },
    ],
  },

  "11": {
    id: "11",
    title: "ML: Deployment",
    intro:
      "Goal: Your model gets a web page that anyone can use. You build a small web app with Streamlit, and put your saved model behind it.",
    objectives: [
      "Separate training (scripts/train.py -> models/model.joblib) from inference (scripts/app.py).",
      "Build an interactive Streamlit app with bounded sliders and selectboxes.",
      "Understand Streamlit's top-to-bottom rerun execution model.",
      "Document 'How to run' in README.md and keep requirements.txt up to date.",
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
            text: "Deployment makes your trained pipeline usable by someone else—either through a Streamlit web app or a CLI prediction script.",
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
            code: "python -m pip install streamlit\npython -m pip freeze > requirements.txt",
            language: "Terminal",
          },
        ],
      },
      {
        id: "build-the-app",
        number: 3,
        title: "Build the App",
        kind: "step",
        blocks: [
          {
            type: "code",
            code: 'import joblib\nimport pandas as pd\nimport streamlit as st\n\nmodel = joblib.load("models/model.joblib")\nst.title("Apartment Price Predictor")\n\nliving_area = st.slider("Living area (m²)", min_value=18, max_value=133, value=68)\nrooms = st.slider("Rooms", min_value=1.0, max_value=5.0, value=3.0, step=0.5)\ndistrict = st.selectbox("District", ["Angered", "Centrum", "Frölunda", "Linné", "Majorna", "Örgryte"])\n\nrow = pd.DataFrame([{\n    "living_area": living_area,\n    "rooms": rooms,\n    "district": district,\n    "year_built": None,\n    "monthly_fee": None,\n    "elevator": "unknown",\n}])\nprice = model.predict(row)[0]\nst.metric("Predicted price", f"{price:,.0f} SEK")',
            language: "Python",
            explain: [
              "Sliders stop at `133` because the model has never seen larger apartments.",
              "`app.py` never reads the training CSV; it loads `model.joblib` directly.",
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
            text: "Create `scripts/train.py`, save `models/model.joblib`, build `scripts/app.py` (or a CLI `predict.py`), add `## How to run` to `README.md`, and commit and push.",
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
              "Every widget change in Streamlit reruns the script from top to bottom.",
              "Bound UI inputs to the training range so the model does not extrapolate blindly.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "6 questions on deployment, Streamlit, and saved pipelines." }],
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
              "Separate training (`train.py`) from prediction (`app.py`).",
              "Keep `requirements.txt` and `README.md` run commands accurate.",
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
            scopeKey: "11",
            items: [
              { id: "c1", label: "streamlit is installed and in requirements.txt." },
              { id: "c2", label: "models/model.joblib is saved from scripts/train.py." },
              { id: "c3", label: "scripts/app.py (or predict.py) runs cleanly." },
              { id: "c4", label: "README.md includes 'How to run' instructions." },
            ],
          },
        ],
      },
    ],
    quiz: [
      {
        question: "Which of these models is deployed?",
        options: [
          { key: "A", text: "A model trained in a script, and never saved" },
          { key: "B", text: "A model saved in a file on your own laptop" },
          { key: "C", text: "A model that others can use on a web page" },
          { key: "D", text: "A model with a lower MAE than last time" },
        ],
        correct: "C",
        explanation: "Deployment makes the model usable by others.",
      },
      {
        question: "You drag a slider in your app. What does Streamlit do?",
        options: [
          { key: "A", text: "It runs only the line with the slider" },
          { key: "B", text: "It runs the whole file again, from the top" },
          { key: "C", text: "It trains the model again" },
          { key: "D", text: "Nothing, until you press Enter" },
        ],
        correct: "B",
        explanation: "Streamlit reruns the entire script top-to-bottom on each widget interaction.",
      },
      {
        question: "The app does not ask for the monthly fee. Which value does the model use?",
        options: [
          { key: "A", text: "The median it learned when it was trained" },
          { key: "B", text: "Zero" },
          { key: "C", text: "A random fee" },
          { key: "D", text: "The fee of the last apartment" },
        ],
        correct: "A",
        explanation: "The saved pipeline's imputer fills `None` with the training median.",
      },
      {
        question: "Why does the slider for the living area stop at 133?",
        options: [
          { key: "A", text: "Streamlit allows no higher number" },
          { key: "B", text: "The page has no room for more" },
          { key: "C", text: "Larger apartments do not exist" },
          { key: "D", text: "The model has seen no larger apartment" },
        ],
        correct: "D",
        explanation: "Bounding inputs prevents unreliable extrapolation beyond training data.",
      },
      {
        question: "The app is open all day. How often does it read the training data?",
        options: [
          { key: "A", text: "Every time someone opens the page" },
          { key: "B", text: "Once an hour" },
          { key: "C", text: "Never" },
          { key: "D", text: "Every time a slider moves" },
        ],
        correct: "C",
        explanation: "`app.py` only loads `model.joblib`.",
      },
      {
        question: "Why must requirements.txt be in the project?",
        options: [
          { key: "A", text: "It lists the packages, with their versions" },
          { key: "B", text: "It holds the trained model" },
          { key: "C", text: "It starts the app" },
          { key: "D", text: "Python cannot run without it" },
        ],
        correct: "A",
        explanation: "It lets others install the matching scikit-learn and Streamlit versions.",
      },
    ],
  },

  "12": {
    id: "12",
    title: "The Final Commit",
    intro:
      "Goal: You finish your report and hand in your project. Fill in the template, check that someone else can run your project, and hand in the link.",
    objectives: [
      "Complete the README.md report for a reader who has never seen your project.",
      "Write a concrete reflection specific to your own model's errors and limits.",
      "Test reproducibility by cloning your repository into a fresh folder and running it.",
      "Submit your GitHub repository link on ItsLearning.",
    ],
    hasExercise: false,
    steps: [
      {
        id: "overview",
        number: 1,
        title: "Overview",
        kind: "step",
        blocks: [
          {
            type: "p",
            text: "No new library and no exercises in Module 12. You polish your `README.md` report, test a fresh clone like a stranger, and hand in the link.",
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
            text: "Open `~/python-ai-project`, activate `.venv`, and open `README.md`.",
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
            type: "p",
            text: "Write results in plain words with units and context: instead of `MAE: 264,584`, write `The model misses by about 265,000 SEK, 9 percent of a typical price.`",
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
            type: "h3",
            text: "Try It as a Stranger",
          },
          {
            type: "code",
            code: "git clone https://github.com/YOUR_USERNAME/python-ai-project.git ../clone-test\ncd ../clone-test\npython -m venv .venv\nsource .venv/bin/activate\npython -m pip install -r requirements.txt",
            language: "Terminal",
            explain: [
              "Cloning into a fresh folder catches missing files, uncommitted data, or hardcoded local paths.",
            ],
          },
          {
            type: "p",
            text: "Make sure your repo is public or `neurothrone` is invited as a collaborator, then submit the link on ItsLearning.",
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
              "Write the report for someone who did not build the project.",
              "Make your reflection concrete to your model, not generic statements about AI.",
            ],
          },
        ],
      },
      {
        id: "self-check",
        title: "Self-Check",
        kind: "self-check",
        blocks: [{ type: "p", text: "5 questions on reporting, reflection, and reproducibility." }],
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
              "Explain metrics in plain words with units.",
              "Test a fresh clone before submitting.",
            ],
          },
        ],
      },
    ],
    optionalItems: [
      {
        id: "going-further",
        title: "Going Further: Error by Group (for VG)",
        kind: "optional",
        optionalTag: "after step 4",
        blocks: [
          {
            type: "code",
            code: 'error = abs(target_test - predictions) / target_test\nprint(error.groupby(features_test["district"]).mean().round(2))',
            language: "Python",
          },
        ],
      },
    ],
    quiz: [
      {
        question: "Who is the report in README.md written for?",
        options: [
          { key: "A", text: "For you, as notes about what you have done" },
          { key: "B", text: "For someone who has never seen your project" },
          { key: "C", text: "For GitHub, which checks it before it runs the code" },
          { key: "D", text: "For the model, which reads it before it is trained" },
        ],
        correct: "B",
        explanation: "The report explains what you built and how to run it for an outside reader.",
      },
      {
        question: "Which sentence tells a reader the most?",
        options: [
          { key: "A", text: "MAE: 264,584" },
          { key: "B", text: "The model works well, and it gives good answers for new data" },
          { key: "C", text: "It misses by about 265,000 SEK, 9 percent of a typical price" },
          { key: "D", text: "The model was tested on data it had never seen before" },
        ],
        correct: "C",
        explanation: "It gives magnitude, unit, and relative context.",
      },
      {
        question: "Which sentence is about one model, and not about AI in general?",
        options: [
          { key: "A", text: "It is least sure in Majorna, where it misses by 10 percent" },
          { key: "B", text: "AI can be biased, so people should be careful" },
          { key: "C", text: "A model is never perfect, and can make mistakes" },
          { key: "D", text: "AI will be used more and more in the future" },
        ],
        correct: "A",
        explanation: "It cites a specific finding from your own evaluation.",
      },
      {
        question: "Why do you clone your repository into a new folder before you hand in?",
        options: [
          { key: "A", text: "To get a copy in case GitHub loses the first one" },
          { key: "B", text: "To make the model better before it is assessed" },
          { key: "C", text: "To remove the files that Git does not need" },
          { key: "D", text: "To see what is only on your own computer" },
        ],
        correct: "D",
        explanation: "A fresh clone contains only committed files—what the assessor will see.",
      },
      {
        question: "Why is a wrong answer from a model in a credit check hard for the person to notice?",
        options: [
          { key: "A", text: "The person is always shown the reasons behind it" },
          { key: "B", text: "The person is told the size of the error in SEK" },
          { key: "C", text: "A refusal looks like a decision, not like a guess" },
          { key: "D", text: "The error is always corrected before anyone sees it" },
        ],
        correct: "C",
        explanation: "Unlike a bad song recommendation, a loan refusal appears final.",
      },
    ],
  },
};
