import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Callout } from "@/components/Callout";
import { CoursePrevNext } from "@/components/CoursePrevNext";

const PYTHON_MODULES = [
  { id: "01", title: "Hello, World", focus: "AI landscape, environment setup, Git, first Python program, project folder" },
  { id: "02", title: "Python Essentials", focus: "Variables, control flow, functions, collections, file I/O, errors" },
  { id: "03", title: "OOP: Fundamentals", focus: "Classes, objects, attributes, methods, __init__, encapsulation" },
  { id: "04", title: "OOP: Advanced", focus: "Inheritance, composition, dunder methods, properties, clean design" },
  { id: "05", title: "Works on My Machine", focus: "Virtual environments, dependencies, reproducibility, testing, packaging" },
];

const ML_MODULES = [
  { id: "06", title: "Data: Exploration", focus: "NumPy, pandas DataFrames, loading CSVs, summary statistics, slicing" },
  { id: "07", title: "Data: Quality", focus: "Missing values, duplicates, data types, outliers, cleaning pipelines" },
  { id: "08", title: "Data: Visualization", focus: "Matplotlib, Seaborn, distributions, relationships, storytelling with figures" },
  { id: "09", title: "ML: Theory", focus: "Supervised vs. unsupervised, train/test split, overfitting, metrics" },
  { id: "10", title: "ML: Practice", focus: "scikit-learn workflows, preprocessing, regression, classification, tuning" },
  { id: "11", title: "ML: Deployment", focus: "Saving models, inference scripts, APIs/apps, sharing reproducible work" },
  { id: "12", title: "The Final Commit", focus: "Project polish, documentation, README, report check, final GitHub push" },
];

export default function HomePage() {
  return (
    <AppShell>
      <article className="prose">
        <div className="mb-1 text-[0.88rem] font-semibold" style={{ color: "var(--text-muted)" }}>
          Course Overview
        </div>
        <h1>Python for AI</h1>
        <p className="text-[1.12rem]">
          In this course you go from Python as a language to a machine learning model that someone else can use.
        </p>

        <Callout variant="note" title="NOTE">
          <p>
            <strong>Nothing is handed in each week.</strong> Two things are graded:{" "}
            <Link href="/examination/project">The Project</Link> and{" "}
            <Link href="/examination/exam">The Digital Exam</Link>.
          </p>
          <ul>
            <li>
              <strong>Hand in the project when you feel done.</strong> It can be in November or in January. Tell your teacher when you want it assessed, and it is assessed then. The only date you must meet is the deadline for the link to your repository, at the end of the course.
            </li>
            <li>
              <strong>What the project must show</strong> is <code>pandas</code>, at least one figure, and a machine learning model you trained yourself.{" "}
              <Link href="/examination/project">The Project</Link> lists exactly what is required.
            </li>
            <li>
              <strong>The <Link href="/about/schedule">live passes</Link> are optional.</strong> Every one is recorded, and you can do the whole course without watching a single one. This site is all you need.
            </li>
            <li>
              <strong>You may learn from anything else too,</strong> for example:
              <ul>
                <li>YouTube.</li>
                <li>LinkedIn Learning.</li>
                <li>Other sources, like books and tutorials.</li>
              </ul>
              What counts is that your project meets the requirements, not where you learned it.
            </li>
            <li>
              <strong>The modules are voluntary.</strong> Work through them if you want to learn or brush up on Python and Git. You can do all of them, some of them or none. Nothing in them is handed in or graded.
            </li>
            <li>
              <strong>Set things up your own way.</strong> When a module suggests a folder or project name, you can pick your own and adjust the commands to match. You also do not have to commit and push all the time: commit when you have something you want to keep, and push when you want it on GitHub.
            </li>
          </ul>
        </Callout>

        <p>
          Start with <Link href="/modules/01">Module 01</Link> and work through the steps at your own pace.
        </p>

        <h2 id="what-the-course-is">What the Course Is</h2>
        <p>
          The course is split into twelve modules. The first half covers Python, object-oriented programming, Git, and reproducible environments. The second half moves into data analysis with <code>pandas</code>, data quality, visualization, machine learning theory and practice with <code>scikit-learn</code>, and deployment. Everything builds toward a single project that you develop in your own repository.
        </p>

        <h2 id="how-the-course-is-built">How the Course Is Built</h2>
        <ul>
          <li>
            <strong>The module pages are the course.</strong> Each module has a step-by-step Guide (with List and Map views), a Full page reading mode, a Theory in Brief section, a Self-Check quiz, and a Summary.
          </li>
          <li>
            <strong>Exercises are optional and ungraded.</strong> Modules 01–11 each have a matching Exercises page with tasks and expandable solutions so you can practice what you just read.
          </li>
          <li>
            <strong>Optional videos and external links</strong> are provided as supplements, never as replacements for the core material.
          </li>
          <li>
            <strong>Recommended order, not locked.</strong> Nothing is gated—you can jump ahead or revisit any module whenever you need it.
          </li>
        </ul>

        <h2 id="what-you-need">What You Need</h2>
        <ul>
          <li>A computer (Windows, macOS, or Linux) where you can install software.</li>
          <li>A free GitHub account.</li>
          <li>Python, a code editor (such as VS Code), and Git — Module 01 and the <Link href="/resources/software">Software</Link> page walk through installing them.</li>
          <li>Nothing to buy; every tool and library in the course is free and open source.</li>
        </ul>

        <h2 id="the-modules">The Modules</h2>
        <h3>Python</h3>
        <table>
          <thead>
            <tr>
              <th>Module</th>
              <th>Title</th>
              <th>Focus</th>
            </tr>
          </thead>
          <tbody>
            {PYTHON_MODULES.map((m) => (
              <tr key={m.id}>
                <td className="font-mono font-semibold">{m.id}</td>
                <td>
                  <Link href={`/modules/${m.id}`}>{m.title}</Link>
                </td>
                <td>{m.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>Machine Learning</h3>
        <table>
          <thead>
            <tr>
              <th>Module</th>
              <th>Title</th>
              <th>Focus</th>
            </tr>
          </thead>
          <tbody>
            {ML_MODULES.map((m) => (
              <tr key={m.id}>
                <td className="font-mono font-semibold">{m.id}</td>
                <td>
                  <Link href={`/modules/${m.id}`}>{m.title}</Link>
                </td>
                <td>{m.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 id="how-you-are-assessed">How You Are Assessed</h2>
        <table>
          <thead>
            <tr>
              <th>Assessment</th>
              <th>Grades</th>
              <th>Format</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <Link href="/examination/exam">The Digital Exam</Link>
              </td>
              <td>
                <span
                  className="mr-1 inline-block rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
                  style={{
                    background: "var(--grade-ig-bg)",
                    color: "var(--grade-ig-text)",
                    border: "1px solid var(--grade-ig-border)",
                  }}
                >
                  IG
                </span>
                <span
                  className="inline-block rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
                  style={{
                    background: "var(--grade-g-bg)",
                    color: "var(--grade-g-text)",
                    border: "1px solid var(--grade-g-border)",
                  }}
                >
                  G
                </span>
              </td>
              <td>33 multiple-choice questions on ItsLearning covering Python, OOP, data handling, and ML concepts.</td>
            </tr>
            <tr>
              <td>
                <Link href="/examination/project">The Project</Link>
              </td>
              <td>
                <span
                  className="mr-1 inline-block rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
                  style={{
                    background: "var(--grade-ig-bg)",
                    color: "var(--grade-ig-text)",
                    border: "1px solid var(--grade-ig-border)",
                  }}
                >
                  IG
                </span>
                <span
                  className="mr-1 inline-block rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
                  style={{
                    background: "var(--grade-g-bg)",
                    color: "var(--grade-g-text)",
                    border: "1px solid var(--grade-g-border)",
                  }}
                >
                  G
                </span>
                <span
                  className="inline-block rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
                  style={{
                    background: "var(--grade-vg-bg)",
                    color: "var(--grade-vg-text)",
                  }}
                >
                  VG
                </span>
              </td>
              <td>Your own machine learning solution and written report published in a GitHub repository.</td>
            </tr>
          </tbody>
        </table>

        <div className="my-4 flex flex-wrap items-center gap-4 text-[0.88rem]">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
              style={{
                background: "var(--grade-ig-bg)",
                color: "var(--grade-ig-text)",
                border: "1px solid var(--grade-ig-border)",
              }}
            >
              IG
            </span>
            Fail
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
              style={{
                background: "var(--grade-g-bg)",
                color: "var(--grade-g-text)",
                border: "1px solid var(--grade-g-border)",
              }}
            >
              G
            </span>
            Pass
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="rounded px-1.5 py-0.5 text-[0.76rem] font-bold"
              style={{
                background: "var(--grade-vg-bg)",
                color: "var(--grade-vg-text)",
              }}
            >
              VG
            </span>
            Pass with distinction
          </span>
        </div>

        <p className="text-[0.92rem]" style={{ color: "var(--text-muted)" }}>
          The formal project specification is also available in Swedish:{" "}
          <Link href="/examination/project-sv">The Project (Swedish)</Link>.
        </p>

        <CoursePrevNext next={{ href: "/modules/01", label: "01 Hello, World" }} />
      </article>
    </AppShell>
  );
}
