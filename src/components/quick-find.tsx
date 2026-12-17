"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { projects } from "@/content/projects";

const destinations = [
  ...["Home", "Projects", "About", "Now", "Contact"].map(title => ({
    title, href: title === "Home" ? "/" : "/" + title.toLowerCase(), group: "Pages", keywords: "",
  })),
  ...projects.map(p => ({
    title: p.title, href: "/projects/" + p.slug, group: "Projects", keywords: p.tags.join(" ") + " " + p.shortDescription,
  })),
];

export function QuickFind() {
  const panel = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = destinations.filter(item => (item.title + " " + item.keywords).toLowerCase().includes(term));
  function open() {
    setQuery("");
    panel.current?.showModal();
    field.current?.focus();
  }
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (panel.current?.open) panel.current.close();
        else open();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <button type="button" aria-label="Search and navigation" aria-haspopup="dialog" onClick={open}
        className="flex h-10 min-w-10 items-center justify-center gap-2 rounded-lg text-muted-foreground hover:bg-white/10 hover:text-white">
        <Menu className="md:hidden" size={20} />
        <Search className="hidden md:block" size={16} />
        <kbd className="hidden text-xs md:block">⌘ K</kbd>
      </button>
      <dialog ref={panel} aria-label="Search the portfolio" className="quick-find"
        onClick={event => { if (event.target === event.currentTarget) panel.current?.close(); }}>
        <div className="p-3">
          <div className="flex items-center gap-3 border-b border-border px-2 pb-3">
            <Search size={19} className="text-accent" />
            <input ref={field} aria-label="Find a page, project or tool" placeholder="Find a page, project or tool"
              value={query} onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                const first = panel.current?.querySelector("a");
                if (e.key === "Enter") first?.click();
                if (e.key === "ArrowDown") { e.preventDefault(); first?.focus(); }
              }}
              className="min-w-0 flex-1 bg-transparent py-2 focus-visible:outline-none" />
            <button className="grid size-10 place-items-center rounded-lg hover:bg-white/10" aria-label="Close menu" onClick={() => panel.current?.close()}><X size={19} /></button>
          </div>
          {!matches.length && <p role="status" className="p-5 text-muted-foreground">No matches. Try Python or search by project name.</p>}
          {["Pages", "Projects"].map(group => {
            const items = matches.filter(item => item.group === group);
            return items.length > 0 && (
              <div key={group}>
                <h2 className="px-3 pt-4 pb-2 font-mono text-xs uppercase tracking-widest text-[#ffd29c]">{group}</h2>
                {items.map(item => (
                  <Link key={item.href} href={item.href} onClick={() => panel.current?.close()}
                    onKeyDown={e => {
                      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                      e.preventDefault();
                      const links = Array.from(panel.current!.querySelectorAll("a"));
                      const i = links.indexOf(e.currentTarget);
                      (links[i + (e.key === "ArrowDown" ? 1 : -1)] ?? field.current)?.focus();
                    }}
                    className="flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 hover:bg-white/10 focus-visible:bg-white/10">
                    {item.title}<ArrowUpRight className="shrink-0 text-muted-foreground" size={16} />
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      </dialog>
    </>
  );
}
