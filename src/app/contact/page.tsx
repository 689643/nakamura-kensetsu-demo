import type { Metadata } from "next";
import { company } from "@/data/company";
import { SubPage } from "@/components/ui/SubPage";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "お問い合わせ",
  alternates: { canonical: "/contact" },
  description: "中村建設へのお問い合わせ、工事・事業に関するご相談はこちらから（架空企業のデモサイト・実際には送信されません）。",
};

export default function ContactPage() {
  return (
    <SubPage
      en={["Contact"]}
      ja="お問い合わせ"
      lead="会社に関するお問い合わせ、工事・事業のご相談、採用に関するご質問など、お気軽にご連絡ください。"
      crumbs={[{ label: "お問い合わせ" }]}
    >
      <section className="bg-paper py-[clamp(4rem,8vw,7rem)]">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-stone">By Phone</p>
              <p className="font-display mt-4 text-[clamp(2rem,3.4vw,2.8rem)] font-black">{company.tel}</p>
              <p className="mt-2 text-xs text-stone">受付時間 平日 8:30–17:30（DEMO・架空の番号です）</p>
              <div className="mt-12 border-t border-line pt-8">
                <p className="eyebrow text-stone">Head Office</p>
                <address className="mt-4 text-sm not-italic leading-relaxed">
                  {company.nameJa}
                  <br />
                  {company.address.postal} {company.address.line}
                </address>
              </div>
              <p className="mt-12 border-l-4 border-accent bg-mist p-5 text-xs leading-relaxed">
                本フォームはデモ用です。入力内容は送信・保存されません。
              </p>
            </div>
          </aside>
          <div id="form" className="scroll-mt-28 lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </SubPage>
  );
}
