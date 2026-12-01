import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { featuredProjects } from "@/config/projects.config";
import { burmeseMetadata, MyHeading } from "../../mm-page";

type Props = { params: Promise<{ slug: string }> };
const content: Record<string, { sector: string; description: string; problem: string; solution: string; result: string }> = {
  "digitclover-erp": { sector: "ERP နှင့် လုပ်ငန်းစီမံမှု", description: "ကုန်ပစ္စည်း၊ ဝယ်ယူမှု၊ အရောင်း၊ စာရင်းကိုင်နှင့် အစီရင်ခံစာများကို တစ်နေရာတည်းတွင် ချိတ်ဆက်ပေးသော ERP စနစ်။", problem: "အရောင်း၊ ကုန်ပစ္စည်းနှင့် ငွေစာရင်းများ မတူညီသောစနစ်များတွင် ရှိနေပါက လုပ်ငန်းအခြေအနေကို သိရန် အချက်အလက်များကို လက်ဖြင့် ပြန်လည်တိုက်ဆိုင်ရသည်။", solution: "ပစ္စည်းနှင့် ဂိုဒေါင်မှတ်တမ်းများကို ဝယ်ယူမှု၊ အော်ဒါ၊ invoice၊ အရောင်းစာရွက်စာတမ်းနှင့် စာရင်းကိုင်လုပ်ငန်းစဉ်များနှင့် ချိတ်ဆက်ပေးသည်။ Dashboard မှ လုပ်ငန်းလှုပ်ရှားမှုနှင့် ဘဏ္ဍာရေးအစီရင်ခံစာများကို ကြည့်ရှုနိုင်သည်။", result: "အဖွဲ့များအနေဖြင့် ဌာနနှင့် ဆိုင်ခွဲများအလိုက် လုပ်ငန်းအချက်အလက်များကို တစ်နေရာတည်းမှ ပြန်လည်သုံးသပ်နိုင်ရန် ရည်ရွယ်ထားသည်။" },
  "brick-ledger": { sector: "အိမ်ခြံမြေနည်းပညာ", description: "အိမ်ခြံမြေစာရင်းများနှင့် tokenized share ဝယ်ယူမှုများအတွက် platform။", problem: "ဝယ်ယူသူများသည် အိမ်ခြံမြေရှယ်ယာများကို ဝယ်ယူရန်နှင့် ရောင်းချသူများသည် ပိုင်ဆိုင်မှုစာရင်းများကို စီမံရန် နည်းလမ်းလိုအပ်ခဲ့သည်။", solution: "Wallet ချိတ်ဆက်မှု၊ smart contract မှတစ်ဆင့် token ဝယ်ယူမှုနှင့် platform ကို ပံ့ပိုးသည့် backend service များတွင် ပါဝင်လုပ်ကိုင်ခဲ့သည်။", result: "အိမ်ခြံမြေစာရင်းစီမံမှု၊ wallet ချိတ်ဆက်မှုနှင့် share ဝယ်ယူမှုတို့ကို interface တစ်ခုတည်းတွင် အသုံးပြုနိုင်သည်။" },
  "hp-tower-erp": { sector: "ERP နှင့် လုပ်ငန်းစီမံမှု", description: "POS၊ ကုန်ပစ္စည်းထိန်းချုပ်မှုနှင့် စာရင်းကိုင်လုပ်ငန်းစဉ်များအတွက် ERP။", problem: "အရောင်းနှင့် ကုန်ပစ္စည်းပြောင်းလဲမှုများကို တိကျသောစာရင်းအတွက် စာရင်းကိုင်မှုနှင့် ချိတ်ဆက်ရန်လိုသည်။", solution: "Invoice၊ ကုန်ပစ္စည်းလက်ခံခြင်း၊ stock movement နှင့် စာရင်းကိုင်လုပ်ငန်းစဉ်များအတွက် frontend နှင့် backend ကို တည်ဆောက်ခဲ့သည်။", result: "Invoice ထုတ်သည့်အခါ ကုန်ပစ္စည်းလက်ကျန်ကို အလိုအလျောက် ပြင်ဆင်ပြီး အရောင်းနှင့် stock အချက်အလက်ကို စနစ်တစ်ခုတည်းတွင် ထိန်းသိမ်းနိုင်သည်။" },
  "learning-center": { sector: "ပညာရေးနည်းပညာ", description: "ကျောင်းသားစာရင်းသွင်းမှု၊ သင်ယူမှုတိုးတက်မှု၊ interview နှင့် real-time chat အတွက် platform။", problem: "ကျောင်းသားများနှင့် ဝန်ထမ်းများသည် စာရင်းသွင်းမှု၊ သင်ယူမှုနှင့် ဆက်သွယ်ရေးကို ပူးပေါင်းစီမံရန် နေရာတစ်ခုလိုအပ်သည်။", solution: "ကျောင်းသားစာရင်းသွင်းမှု၊ တိုးတက်မှုစောင့်ကြည့်မှုနှင့် WebSocket အခြေပြု chat လုပ်ဆောင်ချက်များကို တည်ဆောက်ခဲ့သည်။", result: "ကျောင်းသားများသည် platform တစ်ခုတည်းတွင် စာရင်းသွင်းခြင်း၊ တိုးတက်မှုကြည့်ခြင်းနှင့် အချိန်နှင့်တပြေးညီ ဆက်သွယ်ခြင်းတို့ ပြုလုပ်နိုင်သည်။" },
  "bayon-app-v2": { sector: "အိမ်ခြံမြေနည်းပညာ", description: "မြေပုံအခြေပြုရှာဖွေမှုနှင့် အိမ်ခြံမြေစီမံမှုပါဝင်သော ပလက်ဖောင်းဒီဇိုင်းအသစ်။", problem: "အိမ်ခြံမြေရှာဖွေသူများသည် ဒေသအလိုက် စာရင်းများကို ရှင်းလင်းစွာရှာဖွေပြီး အသေးစိတ်ကို ကြည့်ရှုရန်လိုသည်။", solution: "Frontend ကို ပြန်လည်ပြုပြင်ပြီး Google geocoding နှင့် interactive map ကို ပေါင်းစည်းခဲ့သည်။", result: "Preview ဗားရှင်းတွင် တည်နေရာအလိုက် ရှာဖွေခြင်းနှင့် မြေပုံပေါ်တွင် အိမ်ခြံမြေများ စူးစမ်းခြင်းတို့ ပါဝင်သည်။" },
};

export function generateStaticParams() { return featuredProjects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  const info = content[slug];
  return burmeseMetadata(`/projects/${slug}`, `${project.name} | ${info.sector}`, info.description, project.imgUrl);
}

export default async function BurmeseProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  const info = content[slug];
  return <main id="main-content" className="page-shell project-detail" lang="my">
    <nav className="breadcrumb" aria-label="လမ်းညွှန်"><ol><li><a className="text-link" href="/mm/projects">ပရောဂျက်များ</a></li><li aria-current="page">{project.name}</li></ol></nav>
    <article><MyHeading title={project.name}>{info.description}</MyHeading>
      <div className="detail-layout"><div className="project-media"><Image src={project.imgUrl} alt={`${project.name} ပလက်ဖောင်း၏ မျက်နှာပြင်`} fill sizes="(max-width: 767px) 92vw, (max-width: 1244px) 62vw, 760px" priority /></div><aside className="detail-facts surface"><p className="eyebrow">{info.sector}</p><p className="meta">{project.year}</p><h2>အသုံးပြုသော နည်းပညာများ</h2>{project.techs.length ? <ul className="tags">{project.techs.map((tech) => <li key={tech}>{tech}</li>)}</ul> : <p>အသုံးပြုထားသော နည်းပညာအချက်အလက်ကို မဖော်ပြထားပါ။</p>}{project.websiteLink && <a className="action action-primary" href={project.websiteLink} target="_blank" rel="noopener noreferrer">တိုက်ရိုက်ကြည့်ရန် <ExternalLink size={16} aria-hidden="true" /></a>}</aside></div>
      <div className="detail-story"><section><h2>ပြဿနာ</h2><p>{info.problem}</p></section><section><h2>ဖြေရှင်းနည်း</h2><p>{info.solution}</p></section><section><h2>ရလဒ်</h2><p>{info.result}</p></section></div>
    </article>
  </main>;
}
