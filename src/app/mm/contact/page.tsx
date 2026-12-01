import { Mail, MapPin, Phone } from "lucide-react";
import { socials } from "@/config/socialLinks.config";
import { site } from "@/config/site.config";
import { burmeseMetadata, MyHeading } from "../mm-page";

export const metadata = burmeseMetadata("/contact", "ဆက်သွယ်ရန် | Lin Htet Aung", "မြန်မာနိုင်ငံရှိ ERP၊ သင်ကြားရေးနှင့် ဝဘ်ဆော့ဖ်ဝဲ ပရောဂျက်များအကြောင်း ဆွေးနွေးရန် လင်းထက်အောင်ကို email၊ ဖုန်း သို့မဟုတ် လူမှုကွန်ရက်မှ ဆက်သွယ်နိုင်ပါသည်။");
export default function BurmeseContact() {
  return <main id="main-content" className="page-shell" lang="my"><MyHeading title="ဆက်သွယ်ရန်">ဆော့ဖ်ဝဲပရောဂျက်တစ်ခု တည်ဆောက်ရန် သို့မဟုတ် လုပ်ငန်းစဉ်တစ်ခုကို ရိုးရှင်းစေရန် ဆွေးနွေးလိုပါက ဆက်သွယ်နိုင်ပါသည်။</MyHeading>
    <div className="contact-grid"><section className="surface contact-notice"><h2>စာတိုပေးပို့မှု ဖောင်ကို ယာယီအသုံးမပြုနိုင်ပါ</h2><p>အောက်ပါ email၊ ဖုန်း သို့မဟုတ် လူမှုကွန်ရက် အချက်အလက်များမှတစ်ဆင့် ဆက်သွယ်ပေးပါ။</p><a className="action action-primary" href={`mailto:${site.email}`}><Mail size={17} aria-hidden="true" /> Email ပို့ရန်</a></section>
      <section className="surface contact-details"><p className="availability"><span aria-hidden="true" /> ပရောဂျက်ဆွေးနွေးမှုများ လက်ခံနေပါသည်</p><h2>ဆက်သွယ်ရန် အချက်အလက်</h2><a href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" /> {site.email}</a><a href="tel:0985212787"><Phone size={18} aria-hidden="true" /> 098-521-2787</a><p><MapPin size={18} aria-hidden="true" /> ချင်းမိုင်၊ ထိုင်းနိုင်ငံ</p><ul className="social-links">{socials.map(({ name, url, icon: Icon }) => <li key={name}><a className="text-link" href={url} target="_blank" rel="noopener noreferrer"><Icon size={17} aria-hidden="true" /> {name}</a></li>)}</ul></section>
    </div>
  </main>;
}
