import { ExerciseData } from "./types";

export const EXERCISES_07_TO_11: Record<string, ExerciseData> = {
  "07": {
    id: "07",
    moduleTitle: "Data: Quality",
    intro:
      "Optional ungraded tasks on apartments_raw.csv (and apartments.csv for comparisons) to practice finding and fixing data quality issues.",
    sections: [
      {
        id: "look-at-the-raw-data",
        title: "Look at the Raw Data",
        tasks: [
          {
            number: 1,
            title: "Read the File and Inspect Issues",
            blocks: [
              {
                type: "p",
                text: "Load `apartments_raw.csv`, check `.shape` `(492, 8)`, `.duplicated().sum()` (`12`), `raw[\"district\"].value_counts()` (`23` variants), and `.describe()` (`year_built` min `0`, `monthly_fee` min `-1`, `price` max `41,630,000`).",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import pandas as pd\nraw = pd.read_csv("practice/data/apartments_raw.csv")\nprint(raw.shape)\nprint("Duplicates:", raw.duplicated().sum())\nprint(raw["district"].value_counts())\nprint(raw[["year_built", "monthly_fee", "price"]].describe())',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Clean, One Step at a Time",
            blocks: [
              {
                type: "p",
                text: "Build `cleaning.py`: drop duplicates (`480` rows), normalize districts (`.str.strip().str.title()`), convert `rooms` (`\"3,0\"` -> `float`), replace `0`/`-1` with `np.nan`, remove extreme price-per-sqm typos (`> 150_000`), fill `elevator` with `\"unknown\"`, and drop rows missing `living_area` or `price` (`443` rows).",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import numpy as np\nimport pandas as pd\n\ndf = pd.read_csv("practice/data/apartments_raw.csv").drop_duplicates()\ndf["district"] = df["district"].str.strip().str.title()\ndf["rooms"] = df["rooms"].astype(str).str.replace(",", ".").astype(float)\ndf["year_built"] = df["year_built"].replace(0, np.nan)\ndf["monthly_fee"] = df["monthly_fee"].replace(-1, np.nan)\ndf = df[~(df["price"] / df["living_area"] > 150_000)]\ndf["elevator"] = df["elevator"].fillna("unknown")\ndf = df.dropna(subset=["living_area", "price"])\ndf.to_csv("practice/data/apartments_clean.csv", index=False)',
                language: "Python",
              },
            ],
          },
          {
            number: 3,
            title: "Split Before You Fill (Avoid Leakage)",
            blocks: [
              {
                type: "p",
                text: "Split `apartments.csv` 80/20, compute the median `monthly_fee` on training rows only (`3400.0`), and fill both splits with that training median.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'train = apartments.sample(frac=0.8, random_state=1)\ntest = apartments.drop(train.index)\ntrain_median = train["monthly_fee"].median()\ntrain["monthly_fee"] = train["monthly_fee"].fillna(train_median)\ntest["monthly_fee"] = test["monthly_fee"].fillna(train_median)',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },

  "08": {
    id: "08",
    moduleTitle: "Data: Visualization",
    intro:
      "Optional ungraded tasks drawing figures from apartments_clean.csv and saving them to practice/figures/.",
    sections: [
      {
        id: "first-figures",
        title: "Matplotlib & Seaborn Figures",
        tasks: [
          {
            number: 1,
            title: "Histogram & Scatter Plot",
            blocks: [
              {
                type: "p",
                text: "Plot a 30-bin histogram of `price` and a scatter plot of `living_area` vs. `price` with `alpha=0.4, s=15` to handle overlapping points.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.scatter(apartments["living_area"], apartments["price"], alpha=0.4, s=15)\nax.set_xlabel("Living area (m²)")\nax.set_ylabel("Price (SEK)")\nfig.savefig("practice/figures/task_06.png", bbox_inches="tight")',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Seaborn Box Plot per District",
            blocks: [
              {
                type: "p",
                text: "Draw a Seaborn box plot of `price_per_sqm` per `district`, ordered by median, with an answer-stating title.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import seaborn as sns\norder = apartments.groupby("district")["price_per_sqm"].median().sort_values().index\nfig, ax = plt.subplots()\nsns.boxplot(data=apartments, x="district", y="price_per_sqm", order=order, ax=ax)\nax.set_title("Centrum and Linné have the highest price per square meter")\nfig.savefig("practice/figures/task_10.png", bbox_inches="tight")',
                language: "Python",
              },
            ],
          },
          {
            number: 3,
            title: "Fix Two Errors",
            blocks: [
              {
                type: "p",
                text: 'Fix `y="Price"` (`ValueError`) and move `fig.savefig(...)` from before `sns.boxplot(...)` to after `ax.set_title(...)`.',
              },
            ],
            solutionBlocks: [
              {
                type: "p",
                text: 'Column names are case-sensitive (`y="price"`), and `fig.savefig()` must be called after all plotting and title calls so it does not save an empty canvas.',
              },
            ],
          },
        ],
      },
    ],
  },

  "09": {
    id: "09",
    moduleTitle: "ML: Theory",
    intro:
      "Optional ungraded tasks using apartments_clean.csv and scikit-learn to train, compare, scale, and save models.",
    sections: [
      {
        id: "first-models",
        title: "Splitting, Baselines, Overfitting & k-NN",
        tasks: [
          {
            number: 1,
            title: "Split, Baseline, and Linear Regression",
            blocks: [
              {
                type: "p",
                text: "Split `apartments_clean.csv` 80/20 (`random_state=1`), compute the median-prediction baseline MAE (`1,228,365 SEK`), and train `LinearRegression` on `living_area` and `rooms` (`887,953 SEK`).",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=1)\nmodel = LinearRegression().fit(X_train, y_train)\nprint("Test MAE:", mean_absolute_error(y_test, model.predict(X_test)))',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Decision Tree Overfitting vs. Random Forest",
            blocks: [
              {
                type: "p",
                text: "Compare an unconstrained `DecisionTreeRegressor` (Train MAE `46,917`, Test MAE `336,530` — overfitting) against `RandomForestRegressor(random_state=1)` (Test MAE `283,333`) and 5-fold cross-validation.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'from sklearn.ensemble import RandomForestRegressor\nfrom sklearn.model_selection import cross_val_score\n\nrf = RandomForestRegressor(random_state=1)\nscores = -cross_val_score(rf, X_train, y_train, cv=5, scoring="neg_mean_absolute_error")\nprint("5-fold CV MAE:", round(scores.mean()))',
                language: "Python",
              },
            ],
          },
          {
            number: 3,
            title: "k-NN With StandardScaler in a Pipeline",
            blocks: [
              {
                type: "p",
                text: "Wrap `StandardScaler()` and `KNeighborsRegressor()` in `make_pipeline(...)` and save it with `joblib.dump`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import joblib\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsRegressor\n\npipe = make_pipeline(StandardScaler(), KNeighborsRegressor()).fit(X_train, y_train)\njoblib.dump(pipe, "practice/models/knn_pipeline.joblib")',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },

  "10": {
    id: "10",
    moduleTitle: "ML: Practice",
    intro:
      "Optional ungraded tasks building ColumnTransformer pipelines, comparing models with MAE/RMSE/R², tuning with GridSearchCV, and reading confusion matrices.",
    sections: [
      {
        id: "pipelines-and-evaluation",
        title: "Pipelines, Tuning & Classification Metrics",
        tasks: [
          {
            number: 1,
            title: "ColumnTransformer + Model Comparison",
            blocks: [
              {
                type: "p",
                text: "Compare `DummyRegressor(strategy=\"median\")`, `LinearRegression()`, and `RandomForestRegressor(random_state=1)` inside a `ColumnTransformer` pipeline using 5-fold CV.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'from sklearn.dummy import DummyRegressor\nfrom sklearn.pipeline import make_pipeline\n\nfor name, est in [("Baseline", DummyRegressor(strategy="median")), ("Linear", LinearRegression()), ("RF", RandomForestRegressor(random_state=1))]:\n    pipe = make_pipeline(prep, est)\n    scores = -cross_val_score(pipe, X_train, y_train, cv=5, scoring="neg_mean_absolute_error")\n    print(name, round(scores.mean()))',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "Tune Hyperparameters with GridSearchCV",
            blocks: [
              {
                type: "p",
                text: "Search `max_depth: [4, 8, None]` and `min_samples_leaf: [1, 5]` with `cv=5` on training data only.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'from sklearn.model_selection import GridSearchCV\n\ngrid = GridSearchCV(\n    make_pipeline(prep, RandomForestRegressor(random_state=1)),\n    param_grid={"randomforestregressor__max_depth": [4, 8, None], "randomforestregressor__min_samples_leaf": [1, 5]},\n    cv=5,\n    scoring="neg_mean_absolute_error",\n)\ngrid.fit(X_train, y_train)\nprint(grid.best_params_)',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },

  "11": {
    id: "11",
    moduleTitle: "ML: Deployment",
    intro:
      "Optional ungraded tasks saving a final pipeline, building a Streamlit web app, and creating a CLI prediction script.",
    sections: [
      {
        id: "deployment-tasks",
        title: "Saving Models, Streamlit & CLI Prediction",
        tasks: [
          {
            number: 1,
            title: "Save the Trained Pipeline",
            blocks: [
              {
                type: "p",
                text: "In `practice/module_11/train.py`, evaluate once on the test set (`Test MAE: 260,548 SEK`), refit on all 443 rows, and save `practice/models/model.joblib`.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'model.fit(X, y)\njoblib.dump(model, "practice/models/model.joblib")',
                language: "Python",
              },
            ],
          },
          {
            number: 2,
            title: "CLI Prediction Script (argparse)",
            blocks: [
              {
                type: "p",
                text: "Create a CLI script `predict.py` using `argparse` that accepts `--living-area`, `--rooms`, and `--district`, loads `model.joblib`, and prints the predicted price.",
              },
            ],
            solutionBlocks: [
              {
                type: "code",
                code: 'import argparse, joblib, pandas as pd\n\nparser = argparse.ArgumentParser()\nparser.add_argument("--living-area", type=float, required=True)\nparser.add_argument("--rooms", type=float, required=True)\nparser.add_argument("--district", type=str, required=True)\nargs = parser.parse_args()\n\nmodel = joblib.load("models/model.joblib")\nrow = pd.DataFrame([{"living_area": args.living_area, "rooms": args.rooms, "district": args.district, "year_built": None, "monthly_fee": None, "elevator": "unknown"}])\nprint(f"Predicted price: {model.predict(row)[0]:,.0f} SEK")',
                language: "Python",
              },
            ],
          },
        ],
      },
    ],
  },
};
