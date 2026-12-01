import Link from "next/link";
import { skills } from "@/config/skills.config";
import { burmeseMetadata, MyHeading } from "../mm-page";

export const metadata = burmeseMetadata("/about", "လင်းထက်အောင်အကြောင်း | Software Engineer", "မြန်မာနိုင်ငံနှင့် အခြားဒေသများရှိ အဖွဲ့များအတွက် ERP၊ သင်ကြားရေးနှင့် အိမ်ခြံမြေဆိုင်ရာ ဆော့ဖ်ဝဲများ တည်ဆောက်ခဲ့သော full-stack software engineer လင်းထက်အောင်၏ အတွေ့အကြုံနှင့် နည်းပညာများ။");

export default function BurmeseAbout() {
  return <main id="main-content" className="page-shell" lang="my">
    <MyHeading title="လင်းထက်အောင်အကြောင်း">ထိုင်းနိုင်ငံ၊ ချင်းမိုင်မြို့တွင် အခြေစိုက်သော full-stack software engineer တစ်ဦးဖြစ်ပါသည်။</MyHeading>
    <div className="about-grid">
      <section className="surface content-panel"><h2>လုပ်ငန်းအတွေ့အကြုံ</h2><p>ERP၊ ပညာရေး၊ အိမ်ခြံမြေနှင့် အာမခံလုပ်ငန်းများအတွက် ဝဘ်အက်ပလီကေးရှင်းများ၊ API များနှင့် လုပ်ငန်းစဉ်စနစ်များ တည်ဆောက်ခဲ့ပါသည်။ မြန်မာနိုင်ငံရှိ ပရောဂျက်များတွင် ကုန်ပစ္စည်းစီမံခန့်ခွဲမှု၊ အရောင်းနှင့် သင်ယူမှုတိုးတက်မှု စောင့်ကြည့်ခြင်းတို့ ပါဝင်ပါသည်။</p><p>အသုံးပြုသူများ၏ လိုအပ်ချက်နှင့် လုပ်ငန်းစဉ်ကို နားလည်ပြီး အသုံးပြုရလွယ်ကူသော စနစ်ဖြစ်အောင် အစမှအဆုံး အာရုံစိုက်တည်ဆောက်ပါသည်။</p><a className="action action-primary" href="/LinHtetAung_Resume.pdf" download>ကိုယ်ရေးအကျဉ်း ဒေါင်းလုဒ်လုပ်ရန်</a></section>
      <section className="surface content-panel"><h2>တည်ဆောက်ပုံအပေါ် ခံယူချက်</h2><p>ကောင်းမွန်သော ဆော့ဖ်ဝဲသည် ရှုပ်ထွေးသော အလုပ်များကို ရှင်းလင်းပြီး ယုံကြည်စိတ်ချရအောင် ကူညီပေးရမည်ဟု ယုံကြည်ပါသည်။ လုပ်ငန်းစဉ်ကို ဦးစွာနားလည်ပြီးနောက် အချက်အလက်ဖွဲ့စည်းပုံ၊ interface နှင့် backend ကို အတူတကွ ဒီဇိုင်းဆွဲပါသည်။</p><p>လက်တွေ့ဥပမာများ၊ သန့်ရှင်းသော data model များနှင့် စောစီးသော feedback များကို အသုံးပြုပါသည်။</p></section>
    </div>
    <section className="content-section" aria-labelledby="my-career"><h2 id="my-career">အတွေ့အကြုံ အကျဉ်း</h2><ol className="surface career-list">
      <li><p className="eyebrow">အိမ်ခြံမြေ</p><div><h3>မြေပုံဖြင့် အိမ်ခြံမြေရှာဖွေမှု</h3><p>တည်နေရာအလိုက် ရှာဖွေခြင်းနှင့် မြေပုံပေါ်တွင် အိမ်ခြံမြေများ ကြည့်ရှုနိုင်သည့် frontend အတွေ့အကြုံ။</p></div></li>
      <li><p className="eyebrow">ERP နှင့် လုပ်ငန်းစီမံမှု</p><div><h3>အရောင်း၊ ကုန်ပစ္စည်းနှင့် စာရင်းကိုင်</h3><p>POS၊ invoice၊ ကုန်ပစ္စည်းလက်ခံခြင်းနှင့် stock movement များကို ချိတ်ဆက်ထားသော လုပ်ငန်းစဉ်များ။</p></div></li>
      <li><p className="eyebrow">ပညာရေး</p><div><h3>သင်ယူမှုနှင့် တိုးတက်မှု စောင့်ကြည့်ခြင်း</h3><p>ကျောင်းသားစာရင်းသွင်းခြင်း၊ သင်ယူမှုတိုးတက်မှုနှင့် အချိန်နှင့်တပြေးညီ ဆက်သွယ်မှုများ။</p></div></li>
    </ol></section>
    <section className="content-section" id="stack"><h2>အသုံးပြုသော နည်းပညာများ</h2><ul className="tags">{skills.map(({ name }) => <li key={name}>{name}</li>)}</ul></section>
    <p className="content-section">ပိုမိုသိရှိရန် <Link className="inline-link" href="/mm/experience">လုပ်ငန်းအတွေ့အကြုံနှင့် ဝန်ဆောင်မှုများ</Link> ကိုကြည့်ပါ။</p>
  </main>;
}
