import Link from "next/link";
import { burmeseMetadata, MyHeading } from "../mm-page";

export const metadata = burmeseMetadata("/experience", "မြန်မာနိုင်ငံအတွက် Software Engineering အတွေ့အကြုံ", "မြန်မာနိုင်ငံရှိ အဖွဲ့များအတွက် ERP၊ အွန်လိုင်းသင်ကြားရေး၊ အိမ်ခြံမြေနှင့် အာမခံဆော့ဖ်ဝဲ ပရောဂျက်များတွင် လင်းထက်အောင်၏ full-stack engineering အတွေ့အကြုံ။");
const offers = [
  ["Full-stack ဝဘ်ဖွံ့ဖြိုးရေး", "Responsive interface၊ API နှင့် data workflow များပါဝင်သော ဝဘ်အက်ပလီကေးရှင်းများကို တည်ဆောက်ခြင်း သို့မဟုတ် တိုးချဲ့ခြင်း။"],
  ["ERP နှင့် လုပ်ငန်းစီမံမှုစနစ်", "အော်ဒါ၊ ကုန်ပစ္စည်းလက်ကျန်နှင့် စာရင်းကိုင်လုပ်ငန်းများကို ချိတ်ဆက်ပေးသော စနစ်များ။"],
  ["လက်ရှိစနစ်များ တိုးတက်ကောင်းမွန်ရေး", "လက်ရှိအသုံးပြုနေသော software များတွင် validation၊ integration၊ performance နှင့် အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း။"],
];
export default function BurmeseExperience() {
  return <main id="main-content" className="page-shell" lang="my"><MyHeading title="Software engineer အတွေ့အကြုံ">မြန်မာနိုင်ငံရှိ အဖွဲ့များအတွက် ERP၊ သင်ကြားရေးနှင့် အခြားဝဘ်ဆော့ဖ်ဝဲပရောဂျက်များတွင် လုပ်ကိုင်ခဲ့ပါသည်။ အိမ်ခြံမြေ၊ အာမခံနှင့် စီးပွားရေးလုပ်ငန်းဆိုင်ရာ digital product များတွင်လည်း အတွေ့အကြုံရှိပါသည်။</MyHeading>
    <section><h2>ကူညီပေးနိုင်သော အလုပ်များ</h2><div className="strength-grid">{offers.map(([title, description]) => <article className="surface content-panel" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="content-section" aria-labelledby="faq-title"><h2 id="faq-title">မေးလေ့ရှိသော မေးခွန်းများ</h2><div className="surface faq"><details><summary>လက်ရှိ codebase တွင် အလုပ်လုပ်နိုင်ပါသလား။</summary><p>လုပ်နိုင်ပါသည်။ လက်ရှိလုပ်ငန်းစဉ်၊ architecture နှင့် ဖြန့်ချိမှုလိုအပ်ချက်များကို နားလည်ပြီးမှ ပြင်ဆင်မှုများ စတင်ပါသည်။</p></details><details><summary>စိတ်ကြိုက် ERP workflow များ တည်ဆောက်ပေးနိုင်ပါသလား။</summary><p>ရပါသည်။ Invoice၊ stock movement၊ ကုန်ပစ္စည်းလက်ခံခြင်းနှင့် accounting ချိတ်ဆက်မှုများ ပါဝင်သော ERP လုပ်ငန်းစဉ်များတွင် အတွေ့အကြုံရှိပါသည်။</p></details><details><summary>ပရောဂျက်စတင်ရန် ဘာအချက်အလက်များ ပေးရမလဲ။</summary><p>တိုးတက်စေလိုသော လုပ်ငန်းစဉ်၊ အသုံးပြုမည့်သူများ၊ လက်ရှိသုံးနေသော software နှင့် မျှော်မှန်းထားသော အချိန်ကာလကို ပြောပြပေးပါ။</p></details></div></section>
    <section className="home-cta surface"><div><h2>သင့်ပရောဂျက်အကြောင်း ပြောပြပါ</h2><p>ရည်မှန်းချက်၊ လုပ်ငန်းအကျယ်အဝန်းနှင့် အချိန်ကာလကို ဆွေးနွေးနိုင်ပါသည်။</p></div><Link href="/mm/contact" className="action action-primary">ဆက်သွယ်ရန်</Link></section>
  </main>;
}
