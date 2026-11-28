import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search,
  BookOpen,
  Code2,
  Layers,
  Gauge,
  GitBranch,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Users,
  Zap,
  ArrowRight,
  Github,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProblemCard } from "@/components/ProblemCard";
import {
  getProblems,
  CATEGORIES,
  type Problem,
  DIFFICULTY_META,
  type Difficulty,
} from "@/data/problems";

export const Route = createFileRoute("/")({
  loader: (): { problems: Problem[] } => ({
    problems: getProblems(),
  }),
  head: () => ({
    meta: [
      { title: "Rezolvări PbInfo — Soluții C++" },
      {
        name: "description",
        content: "Soluții C++ pentru probleme PbInfo, afișate după ID.",
      },
    ],
  }),
  component: Home,
});

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Home() {
  const { problems } = Route.useLoaderData() as { problems: Problem[] };
  const [query, setQuery] = useState("");
  const backgroundProblems = problems.slice(0, 16);
  const backgroundLanes = Array.from({ length: 4 }, (_, laneIndex) =>
    backgroundProblems.slice(laneIndex * 4, laneIndex * 4 + 4),
  );

  const filtered = useMemo(() => {
    const q = normalizeSearch(query.trim());
    if (!q) return [];
    return problems.filter((p) => normalizeSearch(`${p.id} ${p.code}`).includes(q)).slice(0, 12);
  }, [problems, query]);

  const popular = useMemo(
    () => [...problems].sort((a, b) => b.likes - a.likes).slice(0, 8),
    [problems],
  );

  const byDifficulty = useMemo(() => {
    const order: Difficulty[] = ["usor", "mediu", "greu"];
    return order.map((d) => ({
      ...DIFFICULTY_META[d],
      key: d,
      problems: problems.filter((p) => p.difficulty === d).slice(0, 6),
    }));
  }, [problems]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <header className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden border-b border-border">
        <div className="problem-cloud" aria-hidden="true">
          {backgroundLanes.map((lane, laneIndex) => {
            return (
              <div className="problem-cloud__lane" key={laneIndex}>
                {[0, 1].map((groupIndex) => (
                  <div className="problem-cloud__group" key={groupIndex}>
                    {lane.map((problem) => {
                      const snippet =
                        problem.code
                          .split("\n")
                          .find(
                            (line) =>
                              line.trim() &&
                              !line.trim().startsWith("#") &&
                              !line.trim().startsWith("using") &&
                              !/^(?:int|void)\s+main\b/.test(line.trim()) &&
                              !/^(?:return\b|[{}])/.test(line.trim()),
                          )
                          ?.trim() ?? "int main()";

                      return (
                        <div className="problem-cloud__item" key={problem.id}>
                          <span>#{problem.id}</span>
                          <code>{snippet}</code>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/65 to-background/15" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-background/15" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-6 py-16 lg:py-24">
          <div className="max-w-2xl animate-reveal">
            <div className="mb-6 inline-flex items-center gap-2 rounded bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
              Pentru clasele 9–12
            </div>
            <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-balance md:text-5xl lg:text-6xl">
              Rezolvări <span className="text-primary">probleme si exerciții </span>la informatică
            </h1>
            <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground">
              Soluții C++ pentru problemele de pe pbinfo.ro, afișate după ID.
            </p>

            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Caută după ID sau cod..."
                aria-label="Caută soluții după ID sau cod"
                className="w-full rounded-lg border border-border bg-accent/30 py-4 pl-11 pr-4 font-medium text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <Link
              to="/categorii"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-border bg-background/70 px-5 py-2.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-accent"
            >
              Vezi categoriile →
            </Link>
          </div>
        </div>
      </header>

      {query.trim() && (
        <main className="mx-auto max-w-7xl px-6 py-12">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-accent/20 px-6 py-16 text-center">
              <p className="text-sm font-medium text-muted-foreground">
                Nicio soluție nu corespunde căutării.
              </p>
            </div>
          ) : (
            <>
              <p className="mb-6 text-sm text-muted-foreground">
                {filtered.length === 12 ? "Primele 12 rezultate" : `${filtered.length} rezultate`}
              </p>
              <div className="grid animate-reveal grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
                {filtered.map((problem) => (
                  <ProblemCard key={problem.id} problem={problem} />
                ))}
              </div>
            </>
          )}
        </main>
      )}
      <section className="border-t border-border bg-linear-to-b from-background to-accent/20">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="max-w-3xl animate-reveal">
            <div className="mb-4 inline-flex items-center gap-2 rounded bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
              Despre proiect
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
              O resursă gratuită și open-source pentru{" "}
              <span className="text-primary">elevi pasionați de informatică</span>
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              Rezolvări pbinfo centralizează soluții C++ pentru problemele de pe pbinfo.ro, într-un
              singur loc ușor de navigat. Fiecare rezolvare vine însoțită de explicații pas cu pas,
              complexitate de timp și spațiu, exemple de intrare/ieșire și mici quiz-uri de
              verificare, astfel încât să înțelegi algoritmul, nu doar să copiezi codul.
            </p>
          </div>

          <dl className="mt-12 grid animate-reveal grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {[
              { value: `${problems.length}+`, label: "Probleme rezolvate" },
              { value: `${CATEGORIES.length}`, label: "Categorii de algoritmi" },
              { value: "100%", label: "Gratuit pentru toți" },
              { value: "Open", label: "Source pe GitHub" },
            ].map((stat) => (
              <div key={stat.label} className="bg-background p-6 text-center">
                <dt className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-16">
            <h3 className="text-2xl font-bold tracking-tight">De ce să folosești Rezolvări pbinfo?</h3>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Construit de elevi pentru elevi, cu accent pe claritate, corectitudine și învățare
              activă.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: BookOpen,
                  title: "Explicații pas cu pas",
                  text: "Fiecare soluție este însoțită de o explicație clară a raționamentului, ca să înțelegi ideea din spatele codului.",
                },
                {
                  icon: Code2,
                  title: "Cod C++ curat și comentat",
                  text: "Soluții scrise idiomatic, ușor de citit și de adaptat, organizate pe fișiere .cpp pentru fiecare problemă.",
                },
                {
                  icon: Gauge,
                  title: "Complexitate algebrică",
                  text: "Afli din start complexitatea de timp și de spațiu, ca să compari rapid eficiența diferitelor abordări.",
                },
                {
                  icon: Layers,
                  title: "Organizate pe categorii",
                  text: "De la aritmetică și vectori până la grafuri și algoritmi avansați, totul este grupat logic pe teme și clase.",
                },
                {
                  icon: Search,
                  title: "Căutare rapidă",
                  text: "Găsești instant o problemă după ID sau cod, fără să parcurgi manual liste lungi.",
                },
                {
                  icon: GraduationCap,
                  title: "Pentru clasele 9–12",
                  text: "Conținut potrivit pentru pregătirea școlară, bacalaureat și olimpiade, de la nivel ușor la greu.",
                },
                {
                  icon: Sparkles,
                  title: "Quiz-uri de verificare",
                  text: "Îți testezi înțelegerea cu întrebări scurte și exemple, direct pe pagina problemei.",
                },
                {
                  icon: Zap,
                  title: "Rapid și modern",
                  text: "Interfață fluidă, cu temă luminos/întunecat și navigare instant, fără reclame sau întreruperi.",
                },
                {
                  icon: Users,
                  title: "Construit de comunitate",
                  text: "Proiect open-source în care oricine poate contribui cu rezolvări și îmbunătățiri pe GitHub.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-border bg-background/80 p-6 transition-colors hover:border-primary/40 hover:bg-background"
                >
                  <div className="mb-4 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="size-5" />
                  </div>
                  <h4 className="text-base font-bold text-foreground">{feature.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {[
              {
                step: "01",
                title: "Alege o problemă",
                text: "Caută după ID sau explorează categoriile și clasele pentru a găsi exact ce vrei să înveți.",
              },
              {
                step: "02",
                title: "Citește și înțelege",
                text: "Parcurge enunțul, explicația pas cu pas și complexitatea înainte de a privi soluția.",
              },
              {
                step: "03",
                title: "Implementează și verifică",
                text: "Ridică soluția în C++, rulează exemplele și răspunde la quiz-ul de verificare.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-border bg-background/80 p-6">
                <span className="font-mono text-sm font-bold text-primary">{item.step}</span>
                <h4 className="mt-3 text-lg font-bold text-foreground">{item.title}</h4>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-background/90 p-8 shadow-sm shadow-black/5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <GitBranch className="size-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  Ajută și tu la creșterea proiectului
                </h3>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                  Adaugă rezolvări, corectează explicații sau propune idei. Fiecare contribuție face
                  platforma mai completă pentru toți elevii.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contribuie"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <CheckCircle2 className="size-4" />
                Contribuie
              </Link>
              <a
                href="https://github.com/itsiamdev/pbinfo"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                <Github className="size-4" />
                Vezi pe GitHub
              </a>
              <Link
                to="/categorii"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Explorează categoriile
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
