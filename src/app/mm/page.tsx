import Link from "next/link";
import Image from "next/image";
import { featuredProjects } from "@/config/projects.config";
import { HeroSection } from "@/components/heroSection/HeroSection";
import { burmeseMetadata } from "./mm-page";

export const metadata = burmeseMetadata(
  "/",
  "လင်းထက်အောင် | မြန်မာနိုင်ငံ၏ Software engineer",
  "လင်းထက်အောင်သည် မြန်မာနိုင်ငံရှိ အဖွဲ့များအတွက် ERP၊ အွန်လိုင်းသင်ကြားရေးနှင့် ဝဘ်အက်ပလီကေးရှင်းများ တည်ဆောက်ခဲ့သော full-stack software engineer ဖြစ်သည်။",
);

const names: Record<string, string> = {
  "digitclover-erp": "DigitClover ERP",
  "brick-ledger": "Brick Ledger",
  "hp-tower-erp": "HP Tower ERP",
  "learning-center": "Learning Center & Agency Services",
  "bayon-app-v2": "BAYON App v2",
};
const sectors: Record<string, string> = {
  "digitclover-erp": "ERP နှင့် လုပ်ငန်းစီမံမှု",
  "hp-tower-erp": "ERP နှင့် လုပ်ငန်းစီမံမှု",
  "brick-ledger": "အိမ်ခြံမြေနည်းပညာ",
  "learning-center": "ပညာရေးနည်းပညာ",
  "bayon-app-v2": "အိမ်ခြံမြေနည်းပညာ",
};
const imageAlts: Record<string, string> = {
  "digitclover-erp":
    "ကုန်ပစ္စည်း၊ ဝယ်ယူမှုနှင့် စာရင်းကိုင်စနစ်များ ပါဝင်သော DigitClover ERP မျက်နှာပြင်",
  "hp-tower-erp":
    "ကုန်ပစ္စည်းနှင့် invoice လုပ်ငန်းစဉ်များပါဝင်သော HP Tower ERP dashboard",
  "brick-ledger":
    "အိမ်ခြံမြေ ရင်းနှီးမြှုပ်နှံမှု platform Brick Ledger မျက်နှာပြင်",
  "learning-center":
    "သင်ကြားရေးနှင့် ကျောင်းသားတိုးတက်မှု platform မျက်နှာပြင်",
  "bayon-app-v2": "မြေပုံအခြေပြု BAYON အိမ်ခြံမြေရှာဖွေမှု interface",
};

export default function BurmeseHome() {
  return (
    <main id="main-content" className="page-shell" lang="my">
      <HeroSection locale="my" />
      <section className="home-section" aria-labelledby="my-work-title">
        <div className="section-top">
          <h2 id="my-work-title">ရွေးချယ်ထားသော ပရောဂျက်များ</h2>
          <Link className="text-link" href="/mm/projects">
            ပရောဂျက်အားလုံး →
          </Link>
        </div>
        <div className="project-grid home-projects">
          {featuredProjects.slice(0, 3).map((project) => (
            <article className="surface project-card" key={project.slug}>
              <Link href={`/mm/projects/${project.slug}`}>
                <div className="project-media">
                  <Image
                    src={project.imgUrl}
                    alt={imageAlts[project.slug] ?? project.name}
                    fill
                    sizes="(max-width: 767px) 92vw, (max-width: 1244px) 44vw, 560px"
                    loading="lazy"
                  />
                </div>
                <div className="project-content">
                  <p className="eyebrow">{sectors[project.slug]}</p>
                  <h3>{names[project.slug] ?? project.name}</h3>
                  <p>
                    {project.slug === "digitclover-erp"
                      ? "ကုန်ပစ္စည်းလက်ကျန်၊ ဝယ်ယူမှု၊ အရောင်းနှင့် စာရင်းကိုင်လုပ်ငန်းများကို တစ်နေရာတည်းတွင် စီမံရန် ERP စနစ်။"
                      : project.slug === "hp-tower-erp"
                        ? "အရောင်းဆိုင်၊ ကုန်ပစ္စည်းလက်ကျန်နှင့် စာရင်းကိုင်လုပ်ငန်းများ ချိတ်ဆက်ထားသော ERP။"
                        : "အိမ်ခြံမြေ၊ ဒစ်ဂျစ်တယ်ဝန်ဆောင်မှုနှင့် လုပ်ငန်းအသုံးပြုမှုများအတွက် ဝဘ်ပလက်ဖောင်း။"}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="home-cta surface">
        <div>
          <h2>သင့်ပရောဂျက်အကြောင်း ဆွေးနွေးကြမယ်</h2>
          <p>တည်ဆောက်လိုသော စနစ်အကြောင်း ပြောပြပါ။</p>
        </div>
        <Link className="action action-primary" href="/mm/contact">
          ဆက်သွယ်ရန်
        </Link>
      </section>
    </main>
  );
}
