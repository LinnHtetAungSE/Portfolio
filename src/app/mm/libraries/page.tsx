import Link from "next/link";
import { libraries } from "@/config/library.config";
import { burmeseMetadata, MyHeading } from "../mm-page";

export const metadata = burmeseMetadata("/libraries", "JavaScript Cache Brain Open-Source Libraries", "JavaScript၊ React နှင့် Vue application များအတွက် Cache Brain open-source caching နှင့် state synchronization library များကို လေ့လာပါ။");
const descriptions: Record<string, string> = {
  "@pixel-pulse/cache-brain": "Framework မရွေး အသုံးပြုနိုင်သော caching နှင့် state synchronization core engine။ ရှုပ်ထွေးသော စနစ်များအတွက် cache strategy များကို စီမံပေးသည်။",
  "@pixel-pulse/cache-brain-react": "React နှင့် Next.js app များတွင် cache ကို ချိတ်ဆက်ရန် hooks နှင့် provider pattern များ။",
  "@pixel-pulse/cache-brain-react-devtools": "Development လုပ်နေစဉ် cache ပြောင်းလဲမှုနှင့် state များကို အချိန်နှင့်တပြေးညီ ကြည့်ရှုစစ်ဆေးရန် visual debugger။",
  "@pixel-pulse/cache-brain-vue": "Vue နှင့် Nuxt app များတွင် cache-brain engine ကို reactive integration ဖြင့် အသုံးပြုရန်။",
  "@pixel-pulse/cache-brain-vue-devtools": "Development အတွင်း cache state နှင့် ပြောင်းလဲမှုများကို မြင်သာစွာ စစ်ဆေးရန် debugger။",
};
export default function BurmeseLibraries() {
  return <main id="main-content" className="page-shell" lang="my"><MyHeading title="Open-source libraries">JavaScript developer များအတွက် caching၊ server state synchronization နှင့် cache debugging ဆိုင်ရာ Cache Brain project များ။</MyHeading><div className="strength-grid">{libraries.map((library) => <article className="surface content-panel" key={library.name}><p className="eyebrow">Open source · {library.version}</p><h2>{library.name}</h2><p>{descriptions[library.name]}</p><a className="text-link" href={library.npmLink} target="_blank" rel="noopener noreferrer">npm package ကြည့်ရန် →</a></article>)}</div><p className="content-section">အခြားလက်ရာများကို <Link className="inline-link" href="/mm/projects">ပရောဂျက်စာမျက်နှာ</Link> တွင် ကြည့်ပါ။</p></main>;
}
