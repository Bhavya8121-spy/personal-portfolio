"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, FileText, GitBranch, Search } from "lucide-react";
import styles from "./project-demos.module.css";

const passages = [
  { page: 2, text: "Divide the document into smaller passages before indexing." },
  { page: 5, text: "ChromaDB stores passage embeddings on the local machine." },
  { page: 8, text: "Ollama generates an answer using the retrieved context." },
];
const questions = [
  { label: "Where is the index?", match: 1, answer: "In a local ChromaDB collection." },
  { label: "Who writes the answer?", match: 2, answer: "Ollama uses the passages returned by retrieval." },
];

function RetrievalDemo() {
  const [selection, select] = useState(0);
  const query = questions[selection];
  return <>
    <div className={styles.controls} role="group" aria-label="Example question">
      {questions.map((q, i) => <button key={q.label} aria-pressed={selection === i} onClick={() => select(i)}>{q.label}</button>)}
    </div>
    <div className={styles.passages} aria-label="Example document passages">
      {passages.map((p, i) => <div key={p.page} data-active={query.match === i}>
        <span>p. {p.page}</span><p>{p.text}</p>
      </div>)}
    </div>
    <div key={query.label} className={styles.answer} role="status"><Search size={16} aria-hidden="true"/><span>{query.answer} <small>p. {passages[query.match].page}</small></span></div>
  </>;
}

function PathwayDemo() {
  const [credited, setCredited] = useState(false);
  const courses = credited
    ? [["Programming I", "Transfer credit"], ["Data Structures", "Semester 1"], ["Algorithms", "Semester 2"]]
    : [["Programming I", "Semester 1"], ["Data Structures", "Semester 2"], ["Algorithms", "Semester 3"]];
  return <>
    <div className={styles.controls} role="group" aria-label="Example transfer credit">
      <button aria-pressed={!credited} onClick={() => setCredited(false)}>Start from scratch</button>
      <button aria-pressed={credited} onClick={() => setCredited(true)}>Credit Programming I</button>
    </div>
    <ol className={styles.courses}>
      {courses.map(([course, term], i) => <li key={course} data-credited={credited && i === 0}>
        <span className={styles.node}>{credited && i === 0 ? <Check size={14}/> : <span/>}</span>
        <strong>{course}</strong><span key={term} className={styles.term}>{term}</span>
        {i < 2 && <ArrowDown aria-hidden="true" size={12} className={styles.connector}/>}
      </li>)}
    </ol>
    <div className={styles.answer} key={String(credited)} role="status"><GitBranch size={16} aria-hidden="true"/>{credited ? "Two semesters remain after applying transfer credit." : "Three semesters follow the prerequisite order."}</div>
  </>;
}

export function ProjectDemo({kind, showLink = false}: {kind: "rag-engine" | "transfer-pathway-optimizer"; showLink?: boolean}) {
  const retrieval = kind === "rag-engine";
  return <article className={styles.demo} data-kind={kind}>
    <div className={styles.heading}>{retrieval ? <FileText aria-hidden="true"/> : <GitBranch aria-hidden="true"/>}
      <h3>{retrieval ? "RAG Engine" : "Transfer Pathway Optimizer"}</h3>
    </div>
    <p className={styles.prompt}>{retrieval ? "Ask a sample PDF a question and follow the matching passage." : "Apply one transfer credit to an example prerequisite chain."}</p>
    {retrieval ? <RetrievalDemo/> : <PathwayDemo/>}
    {showLink && <Link className={styles.link} href={'/projects/' + kind}>Explore project <ArrowUpRight size={15} aria-hidden="true"/></Link>}
  </article>;
}
