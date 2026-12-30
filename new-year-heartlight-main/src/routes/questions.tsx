import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState } from "react";

import { ChapterHeading } from "@/components/love/Chapter";
import { useAnswers } from "@/components/love/SurpriseProvider";
import { personal, questions } from "@/lib/personal";

export const Route = createFileRoute("/questions")({
  head: () => ({
    meta: [
      { title: "Our Questions — LOVEGURU" },
      { name: "description", content: "Five little questions about the two of us." },
      { property: "og:title", content: "Our Questions — LOVEGURU" },
      { property: "og:description", content: "Five little questions about the two of us." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Questions,
});

function Questions() {
  const { answers, choose } = useAnswers();
  const [step, setStep] = useState(0);
  const total = questions.length;
  const question = questions[step];
  const selected = question ? answers[question.id] : undefined;
  const progress = Math.round((Math.min(step, total) / total) * 100);

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl px-5 pb-20 pt-4 sm:px-8">
      <ChapterHeading index={2} />

      <section className="mt-10 rounded-[2rem] border border-gold-soft bg-card/70 px-5 py-8 shadow-petal backdrop-blur-sm sm:px-10 sm:py-12">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <p className="font-sans text-[0.68rem] uppercase tracking-[0.3em] text-gold-deep">
            {question ? `Question ${step + 1} of ${total}` : "All answered"}
          </p>
          <p className="font-serif text-lg italic text-muted-foreground">{progress}%</p>
        </div>
        <div
          role="progressbar"
          aria-label="Questions answered"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="mt-3 h-1 overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {question ? (
          <div key={question.id} className="rise mt-10">
            <h2 id="question-prompt" className="text-center font-serif text-3xl leading-snug text-foreground sm:text-4xl">
              {question.prompt}
            </h2>
            <div role="radiogroup" aria-labelledby="question-prompt" className="mt-8 grid gap-4 sm:grid-cols-2">
              {question.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={selected === option}
                  onClick={() => choose(question.id, option)}
                  className="answer-card"
                >
                  <span className="answer-mark">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 font-serif text-xl text-foreground">{option}</span>
                </button>
              ))}
            </div>

            <input
              aria-label="Your own answer"
              placeholder="Or say it in your own words"
              maxLength={500}
              value={selected && !question.options.includes(selected) ? selected : ""}
              onChange={(e) => choose(question.id, e.target.value)}
              className="mt-4 w-full rounded-xl border border-border bg-card px-4 py-3 font-serif text-lg"
            />

            <div className="mt-10 grid grid-cols-2 items-center gap-4">
              {step === 0 ? (
                <Link to="/welcome" className="btn-quiet min-w-0 justify-self-start">
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  Back
                </Link>
              ) : (
                <button type="button" onClick={() => setStep(step - 1)} className="btn-quiet min-w-0 justify-self-start">
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  Back
                </button>
              )}
              <button
                type="button"
                disabled={!selected?.trim()}
                onClick={() => setStep(step + 1)}
                className="btn-love min-w-0 justify-self-end"
              >
                {step === total - 1 ? "Finish" : "Next"}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
            {!selected ? (
              <p className="mt-4 text-right font-serif text-base italic text-muted-foreground">
                Choose an answer to continue
              </p>
            ) : null}
          </div>
        ) : (
          <div className="rise mt-10">
            <p className="text-center font-script text-4xl text-primary">your answers</p>
            <h2 className="mt-1 text-center font-serif text-3xl text-foreground sm:text-4xl">
              Kept safe, every one of them
            </h2>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {questions.map((q) => (
                <div key={q.id} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-serif text-lg italic text-muted-foreground">{q.prompt}</dt>
                  <dd className="font-serif text-xl text-foreground sm:text-right">{answers[q.id] ?? "—"}</dd>
                </div>
              ))}
            </dl>
            <SendAnswers answers={answers} />
            <div className="mt-10 grid grid-cols-2 items-center gap-4">
              <button type="button" onClick={() => setStep(total - 1)} className="btn-quiet min-w-0 justify-self-start">
                <ArrowLeft className="h-4 w-4 shrink-0" />
                Back
              </button>
              <Link to="/memories" className="btn-love min-w-0 justify-self-end">
                <span className="truncate">Memories</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function SendAnswers({ answers }: { answers: Record<string, string> }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  if (!personal.submitUrl) return null;

  const send = async () => {
    setState("sending");
    try {
      const res = await fetch(personal.submitUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(questions.map((q) => [q.prompt, answers[q.id] ?? ""]))),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  return (
    <div className="mt-8 text-center">
      <p className="font-serif italic text-muted-foreground">
        Sending shares these answers with {personal.senderName}.
      </p>
      <button type="button" onClick={send} disabled={state === "sending" || state === "sent"} className="btn-love mt-3">
        {state === "sent" ? "Sent with love" : state === "sending" ? "Sending…" : "Send my answers"}
      </button>
      {state === "failed" ? (
        <p role="alert" className="mt-2 text-primary">
          That didn’t go through. Your answers are saved here, so please try again.
        </p>
      ) : null}
    </div>
  );
}
