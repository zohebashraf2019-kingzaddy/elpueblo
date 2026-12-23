"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Phone } from "lucide-react";
import { renoNow } from "@/lib/dates";
import type { Dict, Lang } from "@/lib/i18n";
import { errorsOf, inquirySchema, maxPhoto, occasions, photoTypes, type Inquiry } from "@/lib/inquiry";

type F = Dict["form"];
type Err = keyof F["err"];

export function InquiryForm({ lang, f, live, tel, phone, callLabel }: { lang: Lang; f: F; live: boolean; tel: string; phone: string; callLabel: string }) {
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<Err | null>(null);
  const [state, setState] = useState<"edit" | "sending" | "sent" | "ready">("edit");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const [min, setMin] = useState("");
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => { started.current = performance.now(); setMin(renoNow().date); }, []);
  useEffect(() => { if (state === "sent" || state === "ready") result.current?.focus(); }, [state]);

  const show = (e: Record<string, string>) => {
    setErrs(e);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  };
  const describe = (d: Inquiry) =>
    [[f.name, d.name], [f.phone, d.phone], [f.email, d.email], [f.occasion, f.occasions[d.occasion]], [f.date, d.date], [f.guests, d.guests], [f.flavor, d.flavor], [f.design, d.design], [f.budget, d.budget], [f.notes, d.notes]]
      .filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    setProblem(null);
    const data = new FormData(e.currentTarget);
    const parsed = inquirySchema.safeParse(Object.fromEntries([...data].filter(([, v]) => typeof v === "string")));
    const found = parsed.success ? {} : errorsOf(parsed.error);
    const photo = data.get("photo");
    if (photo instanceof File && photo.size > 0 && (photo.size > maxPhoto || !photoTypes.includes(photo.type))) found.photo = "photo";
    if (!parsed.success || found.photo) return show(found);
    setErrs({});
    if (!live) { setSummary(describe(parsed.data)); setState("ready"); return; }

    setState("sending");
    data.set("elapsed", String(Math.round(performance.now() - started.current)));
    try {
      const res = await fetch("/api/inquiry", { method: "POST", body: data });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) { form.current?.reset(); setState("sent"); return; }
      setState("edit");
      if (out.fields) show(out.fields); else setProblem(out.error === "rate" ? "rate" : "server");
    } catch { setState("edit"); setProblem("server"); }
  }

  const props = (n: string, required = false) => ({ id: n, name: n, className: "field", required, "aria-invalid": errs[n] ? true : undefined, "aria-describedby": errs[n] ? `${n}-err` : undefined });
  const field = (n: string, label: string, input: ReactNode, opts: { required?: boolean; wide?: boolean; hint?: string } = {}) => (
    <div className={opts.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={n} className="mb-1.5 block font-semibold">{label} <span className="font-normal text-[#6b5a4c]">({opts.required ? f.required : f.optional})</span></label>
      {input}
      {opts.hint && <p className="mt-1 text-sm text-[#6b5a4c]">{opts.hint}</p>}
      {errs[n] && <p id={`${n}-err`} className="mt-1 font-semibold text-red">{f.err[errs[n] as Err] ?? f.err.required}</p>}
    </div>
  );

  return (
    <>
      {(state === "sent" || state === "ready") && (
        <div ref={result} tabIndex={-1} role="status" className="mt-9 rounded-2xl bg-green p-7 text-cream md:p-10">
          <h3 className="text-3xl">{state === "sent" ? f.sentTitle : f.readyTitle}</h3>
          <p className="mt-3 text-lg">{state === "sent" ? f.sentText : f.readyText}</p>
          {state === "ready" && (
            <>
              <pre className="mt-5 whitespace-pre-wrap break-words rounded-xl bg-cream p-5 font-sans text-espresso">{summary}</pre>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${tel}`} className="btn btn-cream"><Phone aria-hidden /><span>{callLabel} <span className="whitespace-nowrap">{phone}</span></span></a>
                <button type="button" className="btn btn-line" onClick={async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); } catch { setCopied(false); } }}>{copied ? f.copied : f.copy}</button>
                <button type="button" className="btn btn-line" onClick={() => { setCopied(false); setState("edit"); }}>{f.edit}</button>
              </div>
            </>
          )}
        </div>
      )}
      <form ref={form} onSubmit={submit} noValidate hidden={state === "sent" || state === "ready"} className="mt-9 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        {field("name", f.name, <input {...props("name", true)} autoComplete="name" maxLength={100} />, { required: true })}
        {field("phone", f.phone, <input {...props("phone", true)} type="tel" autoComplete="tel" maxLength={30} />, { required: true })}
        {field("email", f.email, <input {...props("email")} type="email" autoComplete="email" maxLength={200} />)}
        {field("language", f.language, <select {...props("language", true)} defaultValue={lang}><option value="en">English</option><option value="es">Español</option></select>, { required: true })}
        {field("occasion", f.occasion, <select {...props("occasion", true)} defaultValue=""><option value="" disabled>{f.choose}</option>{occasions.map((o) => <option key={o} value={o}>{f.occasions[o]}</option>)}</select>, { required: true })}
        {field("date", f.date, <input {...props("date", true)} type="date" min={min} />, { required: true })}
        {field("guests", f.guests, <input {...props("guests")} inputMode="numeric" maxLength={4} />)}
        {field("budget", f.budget, <input {...props("budget")} maxLength={100} />)}
        {field("flavor", f.flavor, <input {...props("flavor")} maxLength={200} />, { wide: true })}
        {field("design", f.design, <textarea {...props("design")} rows={4} maxLength={1500} />, { wide: true })}
        {live && field("photo", f.photo, <input {...props("photo")} type="file" accept={photoTypes.join(",")} />, { wide: true, hint: f.photoHint })}
        {field("notes", f.notes, <textarea {...props("notes")} rows={3} maxLength={1500} />, { wide: true })}
        <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="sm:col-span-2">
          <div role="alert">
            {Object.keys(errs).length > 0 && <p className="mb-4 font-semibold text-red">{f.fix}</p>}
            {problem && <p className="mb-4 font-semibold text-red">{f.err[problem]} <a className="underline" href={`tel:${tel}`}>{phone}</a></p>}
          </div>
          <button type="submit" disabled={state === "sending"} className="btn btn-red disabled:opacity-70">{state === "sending" ? f.sending : live ? f.send : f.prepare}</button>
        </div>
      </form>
    </>
  );
}
