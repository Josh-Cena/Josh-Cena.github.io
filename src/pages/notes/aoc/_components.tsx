import type { ReactNode } from "react";
import Link from "@/components/Link";
import styles from "./_components.module.css";

const languages: { [year: number]: keyof typeof icons } = {
  2019: "C++",
  2020: "Python",
  2021: "TypeScript",
  2022: "Haskell",
  2023: "R",
  2024: "OCaml",
  2025: "Rust",
  2026: "Fortran",
};

function maxDay(year: number): number {
  if (year < 2025) return 25;
  return 12;
}

const icons = {
  "C++":
    "https://img.shields.io/badge/c++-%2300599C.svg?style=for-the-badge&logo=c%2B%2B&logoColor=white",
  Python:
    "https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54",
  TypeScript:
    "https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white",
  Haskell:
    "https://img.shields.io/badge/Haskell-5e5086?style=for-the-badge&logo=haskell&logoColor=white",
  R: "https://img.shields.io/badge/r-%23276DC3.svg?style=for-the-badge&logo=r&logoColor=white",
  OCaml:
    "https://img.shields.io/badge/OCaml-%23E98407.svg?style=for-the-badge&logo=ocaml&logoColor=white",
  Rust: "https://img.shields.io/badge/rust-%23000000.svg?style=for-the-badge&logo=rust&logoColor=white",
  Fortran:
    "https://img.shields.io/badge/Fortran-%23734F96.svg?style=for-the-badge&logo=fortran&logoColor=white",
};

export const source: { [year: number]: string } = {
  2019: "https://github.com/Josh-Cena/aoc2019/blob/master/src/day$n.cpp",
  2020: "https://github.com/Josh-Cena/aoc2020/blob/master/aoc2020/day$n.py",
  2021: "https://github.com/Josh-Cena/aoc2021/blob/master/src/day$n.ts",
  2022: "https://github.com/Josh-Cena/aoc2022/blob/master/src/Day$n.hs",
  2023: "https://github.com/Josh-Cena/aoc2023/blob/master/src/day$n.R",
  2024: "https://github.com/Josh-Cena/aoc2024/blob/master/bin/day$n.ml",
  2025: "https://github.com/Josh-Cena/aoc2025/blob/master/src/day$n.rs",
  2026: "https://github.com/Josh-Cena/aoc2026/blob/master/src/day$n.f90",
};

export type MDFrontMatter = {
  readonly title: string;
  readonly tags: readonly string[];
  readonly year: number;
  readonly day: number;
};

function ProblemPaginator({
  frontMatter,
}: {
  readonly frontMatter: MDFrontMatter;
}): ReactNode {
  return (
    <nav className={styles.paginator}>
      {frontMatter.day === 1 ? (
        <span className="phantom">← Previous</span>
      ) : (
        <Link href={`/notes/aoc/${frontMatter.year}/${frontMatter.day - 1}/`}>
          ← Previous
        </Link>
      )}{" "}
      <Link href={`/notes/aoc/${frontMatter.year}/`}>Back to year index</Link>{" "}
      {frontMatter.day === maxDay(frontMatter.year) ? (
        <span className="phantom">→ Next</span>
      ) : (
        <Link href={`/notes/aoc/${frontMatter.year}/${frontMatter.day + 1}/`}>
          Next →
        </Link>
      )}
    </nav>
  );
}

export function ProblemHeader({
  frontMatter,
}: {
  readonly frontMatter: MDFrontMatter;
}): ReactNode {
  const language = languages[frontMatter.year]!;
  const icon = icons[language];
  const sourceLink =
    source[frontMatter.year]!.replace("$n", frontMatter.day.toString()) || "#";
  return (
    <>
      <p>
        <img src={icon} alt={language} /> |{" "}
        <Link
          href={`https://adventofcode.com/${frontMatter.year}/day/${frontMatter.day}`}>
          Problem statement
        </Link>{" "}
        | <Link href={sourceLink}>Source code</Link> | Tags:{" "}
        {frontMatter.tags.map((t) => (
          <span className={styles.tag} key={t}>
            {t}
          </span>
        ))}
      </p>
      <ProblemPaginator frontMatter={frontMatter} />
    </>
  );
}

export function ProblemFooter({
  frontMatter,
}: {
  readonly frontMatter: MDFrontMatter;
}): ReactNode {
  return <ProblemPaginator frontMatter={frontMatter} />;
}

function YearPaginator({ year }: { readonly year: number }): ReactNode {
  return (
    <nav className={styles.paginator}>
      {year === 2019 ? (
        <span className="phantom">← Previous year</span>
      ) : (
        <Link href={`/notes/aoc/${year - 1}/`}>← Previous year</Link>
      )}{" "}
      <Link href="/notes/aoc/">Back to AoC index</Link>{" "}
      {year === 2026 ? (
        <span className="phantom">→ Next year</span>
      ) : (
        <Link href={`/notes/aoc/${year + 1}/`}>→ Next year</Link>
      )}
    </nav>
  );
}

function YearIndex({ year }: { readonly year: number }): ReactNode {
  return (
    <nav>
      <ul className={styles.yearIndex}>
        {Array.from({ length: maxDay(year) }, (_, i) => i + 1).map((day) => (
          <li key={day}>
            <Link href={`/notes/aoc/${year}/${day}/`}>{day}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function YearHeader({ year }: { readonly year: number }): ReactNode {
  const language = languages[year]!;
  const icon = icons[language];
  const sourceLink = `https://github.com/Josh-Cena/aoc${year}`;
  return (
    <>
      <p>
        <img src={icon} alt={language} /> |{" "}
        <Link href={`https://adventofcode.com/${year}`}>
          Problem statements
        </Link>{" "}
        | <Link href={sourceLink}>Source code</Link>
      </p>
      <YearPaginator year={year} />
      <YearIndex year={year} />
    </>
  );
}
