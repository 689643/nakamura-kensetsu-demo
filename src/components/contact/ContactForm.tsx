"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { Arrow } from "@/components/ui/primitives";

/**
 * お問い合わせフォーム（DEMO）
 * ------------------------------------------------------------
 * 入力検証と完了表示のみを行い、入力内容はどこにも送信しません。
 * 本番運用時は handleSubmit 内で Server Action / API へ送信する処理を追加してください。
 */

const types = [
  { value: "general", label: "お問い合わせ（会社・取材など）" },
  { value: "consultation", label: "工事・事業に関するご相談" },
  { value: "recruit", label: "採用について" },
  { value: "other", label: "その他" },
] as const;
type InquiryType = (typeof types)[number]["value"];

type Errors = Partial<Record<"name" | "email" | "tel" | "message" | "agree", string>>;

function subscribe() {
  return () => {};
}
function queryType(): InquiryType | null {
  const t = new URLSearchParams(window.location.search).get("type");
  return types.some((x) => x.value === t) ? (t as InquiryType) : null;
}

export function ContactForm() {
  const initialType = useSyncExternalStore(subscribe, queryType, () => null);
  const [picked, setPicked] = useState<InquiryType | null>(null);
  const type = picked ?? initialType ?? "general";
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const tel = String(fd.get("tel") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    if (!name) e.name = "お名前を入力してください。";
    if (!email) e.email = "メールアドレスを入力してください。";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "メールアドレスの形式が正しくありません。";
    if (tel && !/^[0-9+\-() ]{10,15}$/.test(tel)) e.tel = "電話番号は半角数字とハイフンで入力してください。";
    if (!message) e.message = "お問い合わせ内容を入力してください。";
    else if (message.length > 2000) e.message = "2000文字以内で入力してください。";
    if (!fd.get("agree")) e.agree = "個人情報の取り扱いへの同意が必要です。";
    return e;
  }

  function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate(new FormData(ev.currentTarget));
    setErrors(e);
    if (Object.keys(e).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    // DEMO: 送信処理は行わない
    setSent(true);
    requestAnimationFrame(() => document.getElementById("form-complete")?.focus());
  }

  if (sent) {
    return (
      <div id="form-complete" tabIndex={-1} className="border border-ink p-10 outline-none lg:p-16" role="status">
        <p className="eyebrow text-stone">Thank you</p>
        <h2 className="mt-6 text-2xl font-bold tracking-[0.08em]">送信が完了しました（DEMO）</h2>
        <p className="mt-6 text-sm leading-[2.1] text-ink/75">
          これはデモサイトのため、入力内容は送信・保存されていません。
          <br />
          実際の運用では、担当者より3営業日以内にご連絡する旨などをここに表示します。
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setErrors({});
          }}
          className="mt-10 inline-flex items-center gap-4 border border-ink/25 px-6 py-3 text-sm hover:bg-ink hover:text-white"
        >
          フォームに戻る
        </button>
      </div>
    );
  }

  const errorList = Object.values(errors).filter(Boolean);

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-10">
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="border-l-4 border-accent bg-accent/5 p-6 text-sm outline-none">
          <p className="font-bold">入力内容をご確認ください（{errorList.length}件）</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {errorList.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      <fieldset>
        <legend className="text-sm font-bold tracking-[0.08em]">
          お問い合わせ種別 <Required />
        </legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {types.map((t) => (
            <label
              key={t.value}
              className={`flex cursor-pointer items-center gap-3 border px-5 py-4 text-sm transition-colors ${
                type === t.value ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
              }`}
            >
              <input
                type="radio"
                name="type"
                value={t.value}
                checked={type === t.value}
                onChange={() => setPicked(t.value)}
                className="accent-[var(--color-accent)]"
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 md:grid-cols-2">
        <Field label="会社名・団体名" name="company" autoComplete="organization" />
        <Field label="お名前" name="name" required autoComplete="name" error={errors.name} />
        <Field label="メールアドレス" name="email" type="email" required autoComplete="email" error={errors.email} />
        <Field label="電話番号" name="tel" type="tel" autoComplete="tel" error={errors.tel} hint="半角数字・ハイフン可" />
      </div>

      {type === "consultation" && (
        <div className="grid gap-8 border-l-2 border-accent pl-6 md:grid-cols-3">
          <SelectField label="工事の種類" name="work" options={["建築（新築）", "建築（改修・リニューアル）", "土木", "未定・相談したい"]} />
          <Field label="計画地（市区町村）" name="site" />
          <SelectField label="着工予定時期" name="schedule" options={["半年以内", "1年以内", "1年以上先", "未定"]} />
        </div>
      )}

      <Field label="お問い合わせ内容" name="message" required multiline error={errors.message} hint="2000文字以内" />

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="agree"
            aria-invalid={!!errors.agree}
            aria-describedby={errors.agree ? "agree-error" : undefined}
            className="mt-1.5 h-4 w-4 accent-[var(--color-accent)]"
          />
          <span>
            個人情報の取り扱いに同意する <Required />
            <span className="mt-1 block text-xs text-stone">
              ご入力いただいた個人情報は、お問い合わせへの回答のみに利用します（DEMO：実際には送信されません）。
            </span>
          </span>
        </label>
        {errors.agree && (
          <p id="agree-error" className="mt-2 text-xs text-accent">
            {errors.agree}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-6 bg-accent px-10 py-5 text-sm font-bold tracking-[0.16em] text-ink transition-colors hover:bg-navy hover:text-white sm:w-auto"
      >
        入力内容を送信する（DEMO）
        <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
      </button>
    </form>
  );
}

function Required() {
  return <span className="ml-1 bg-accent px-1.5 py-0.5 text-[0.65rem] font-bold text-ink">必須</span>;
}

const inputClass =
  "mt-3 w-full border border-line bg-paper px-4 py-3.5 text-base outline-none transition-colors focus:border-ink aria-[invalid=true]:border-accent";

function Field({
  label,
  name,
  type = "text",
  required,
  multiline,
  error,
  hint,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  error?: string;
  hint?: string;
  autoComplete?: string;
}) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name,
    required,
    autoComplete,
    "aria-invalid": !!error,
    "aria-describedby": describedBy,
    className: inputClass,
  };
  return (
    <div className={multiline ? "md:col-span-2" : ""}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {multiline ? <textarea rows={8} {...common} /> : <input type={type} {...common} />}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-stone">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <select id={id} name={name} defaultValue="" className={inputClass}>
        <option value="" disabled>
          選択してください
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-bold tracking-[0.08em]">
      {children}
      {required && <Required />}
    </label>
  );
}
