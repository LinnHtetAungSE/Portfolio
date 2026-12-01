import Link from "next/link";
import Image from "next/image";
import { featuredProjects } from "@/config/projects.config";
import { burmeseMetadata, MyHeading } from "../mm-page";

export const metadata = burmeseMetadata("/projects", "မြန်မာနိုင်ငံမှ ERP နှင့် ဝဘ်ပရောဂျက်များ", "လင်းထက်အောင်၏ ERP စနစ်များ၊ အိမ်ခြံမြေပလက်ဖောင်းများနှင့် ပညာရေးဆော့ဖ်ဝဲ ပရောဂျက်များကို ကြည့်ရှုပါ။ DigitClover ERP၊ HP Tower ERP နှင့် အခြားလက်ရာများ။");
const copy: Record<string, { summary: string; sector: string }> = {
  "digitclover-erp": { sector: "ERP နှင့် လုပ်ငန်းစီမံမှု", summary: "ကုန်ပစ္စည်း၊ ဝယ်ယူမှု၊ အရောင်း၊ စာရင်းကိုင်နှင့် အစီရင်ခံစာများကို ချိတ်ဆက်ပေးသော လုပ်ငန်းသုံးစနစ်။" },
  "brick-ledger": { sector: "အိမ်ခြံမြေနည်းပညာ", summary: "အိမ်ခြံမြေစာရင်းများနှင့် blockchain wallet ချိတ်ဆက်မှု ပါဝင်သော ရင်းနှီးမြှုပ်နှံမှုပလက်ဖောင်း။" },
  "hp-tower-erp": { sector: "ERP နှင့် လုပ်ငန်းစီမံမှု", summary: "POS အရောင်း၊ ကုန်ပစ္စည်းထိန်းချုပ်မှုနှင့် စာရင်းကိုင်လုပ်ငန်းစဉ်များအတွက် စိတ်ကြိုက် ERP။" },
  "learning-center": { sector: "ပညာရေးနည်းပညာ", summary: "ကျောင်းသားစာရင်းသွင်းမှု၊ သင်ယူမှုတိုးတက်မှုနှင့် အချိန်နှင့်တပြေးညီ chat အတွက် ပလက်ဖောင်း။" },
  "bayon-app-v2": { sector: "အိမ်ခြံမြေနည်းပညာ", summary: "မြေပုံအခြေပြု အိမ်ခြံမြေရှာဖွေမှုနှင့် စာရင်းစီမံမှုကို ပိုမိုကောင်းမွန်စေသော ဝဘ်အက်ပလီကေးရှင်း။" },
};

export default function BurmeseProjects() {
  return <main id="main-content" className="page-shell" lang="my"><MyHeading title="ပရောဂျက်များ">ERP၊ အိမ်ခြံမြေ၊ ပညာရေးနှင့် စီးပွားရေးလုပ်ငန်းသုံး ဆော့ဖ်ဝဲများ။ မြန်မာနိုင်ငံရှိ ပရောဂျက်အတွေ့အကြုံများအပါအဝင် ရွေးချယ်ထားသော လက်ရာများ။</MyHeading>
    <div className="project-grid">{featuredProjects.map((project) => <article className="surface project-card" key={project.slug}><Link href={`/mm/projects/${project.slug}`}><div className="project-media"><Image src={project.imgUrl} alt={`${project.name} ပလက်ဖောင်း၏ မျက်နှာပြင်`} fill sizes="(max-width: 767px) 92vw, (max-width: 1244px) 44vw, 560px" loading="lazy" /></div><div className="project-content"><p className="eyebrow">{copy[project.slug]?.sector}</p><h2>{project.name}</h2><p>{copy[project.slug]?.summary}</p><span className="text-link">အသေးစိတ်ကြည့်ရန် →</span></div></Link></article>)}</div>
  </main>;
}
