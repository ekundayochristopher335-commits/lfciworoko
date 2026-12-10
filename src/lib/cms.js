import { supabase, isCmsConfigured } from "./supabase";
import { nextOccurrence } from "./cms-dates";
import * as seed from "../data/church";

export async function getPublicData() {
  if (!isCmsConfigured) return shapeFallback(seed);
  const [settings,services,events,sermons,ministries,leadership,testimonies,albums,socials,nav,sections,content] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id",1).maybeSingle(),
    supabase.from("services").select("*").eq("published",true).is("deleted_at",null).order("sort"),
    supabase.from("events").select("*").eq("status","published").is("deleted_at",null).order("featured",{ascending:false}),
    supabase.from("sermons").select("*").eq("status","published").is("deleted_at",null).order("featured",{ascending:false}),
    supabase.from("ministries").select("*").eq("published",true).is("deleted_at",null).order("sort"),
    supabase.from("leadership").select("*").eq("active",true).is("deleted_at",null).order("sort"),
    supabase.from("testimonies").select("*").eq("status","published").is("deleted_at",null).order("created_at",{ascending:false}),
    supabase.from("gallery_albums").select("*, gallery_images(*)").eq("status","published").is("deleted_at",null).order("created_at",{ascending:false}),
    supabase.from("social_links").select("*").eq("visible",true).order("sort"),
    supabase.from("nav_items").select("*").eq("enabled",true).order("sort"),
    supabase.from("homepage_sections").select("*").eq("enabled",true).order("sort"),
    supabase.from("site_content").select("*"),
  ]);
  if ([settings,services,events,sermons,ministries,leadership,testimonies,albums,socials,nav,sections,content].some(result=>result.error) || !settings.data) {
    return shapeFallback(seed);
  }
  const s=settings.data||{}; const phone=s.phone_raw||"2348129374001";
  const whatsappLink=(m)=>`https://wa.me/${phone}${m?`?text=${encodeURIComponent(m)}`:""}`;
  const shapedEvents=(events.data||[]).map(e=>{const o=nextOccurrence(e);let t=e.title;if(/yearly/.test(e.recurrence||"")&&o.raw&&!/\d{4}/.test(t))t=`${t} ${o.raw.getFullYear()}`;return{...e,title:t,date:o.date||e.start_time,time:e.start_time,href:e.registration_url,videoId:e.youtube_id,image:e.image,text:e.description,featured:e.featured};});
  const shapedSermons=(sermons.data||[]).map(x=>({...x,href:x.youtube_url,videoId:x.youtube_id,image:x.image,excerpt:x.description,duration:x.duration||"Watch on YouTube"}));
  const shapedMin=(ministries.data||[]).map(m=>({id:m.id,title:m.title,subtitle:m.subtitle,icon:m.icon,text:m.description,image:m.image}));
  const shapedLead=(leadership.data||[]).map(l=>({name:l.name,role:l.role,text:l.bio,image:l.image}));
  const shapedTest=(testimonies.data||[]).map(t=>({name:t.name,role:t.role,text:t.text}));
  const galleryImages=[];(albums.data||[]).forEach(a=>(a.gallery_images||[]).forEach(i=>galleryImages.push({src:i.src,alt:i.alt||`${a.title} photo`})));
  const siteContent={};(content.data||[]).forEach(c=>{siteContent[c.key]=c.body;});
  const homepageSections={};(sections.data||[]).forEach(sec=>{homepageSections[sec.key]=sec;});
  const giving=s.giving||{};
  const alumni=s.alumni||{};
  return{_fromDb:true,church:{name:s.name,fullName:s.full_name,branch:s.branch,network:s.network,tagline:s.tagline,description:s.description,location:s.location,locationShort:s.location_short,phoneDisplay:s.phone_display,phoneRaw:s.phone_raw,email:s.email},whatsappLink,whatsappChannel:"https://whatsapp.com/channel/0029Vb8EeZdAu3aTqHxMdA1L",socials:(socials.data||[]).map(x=>({name:x.platform,href:x.url,icon:x.icon})),serviceTimes:(services.data||[]).map(x=>({day:x.name,title:x.title,times:Array.isArray(x.times)?x.times:[],icon:x.icon,highlight:x.highlight})),departments:shapedMin,leadership:shapedLead,sermons:shapedSermons,events:shapedEvents,testimonies:shapedTest,giving:{...giving,options:Array.isArray(giving.options)?giving.options:[],bank:Array.isArray(giving.bank)?giving.bank:[]},imNewSteps:Array.isArray(s.im_new_steps)?s.im_new_steps:[],alumni:{...alumni,highlights:Array.isArray(alumni.highlights)?alumni.highlights:[]},galleryImages,liveStream:s.live_stream||{},stats:Array.isArray(s.stats)?s.stats:[],navItems:nav.data||[],homepageSections,siteContent,settings:s};
}

function shapeFallback(f){const whatsappLink=(m)=>`https://wa.me/${f.church.phoneRaw}${m?`?text=${encodeURIComponent(m)}`:""}`;return{_fromDb:false,...f,whatsappLink,navItems:[{label:"Home",path:"/"},{label:"About",path:"/about"},{label:"Ministries",path:"/ministries"},{label:"Sermons",path:"/sermons"},{label:"Events",path:"/events"},{label:"Gallery",path:"/gallery"},{label:"Give",path:"/give"},{label:"Contact",path:"/contact"}],homepageSections:{},siteContent:{},settings:{}};}

export async function signIn(email,password){if(!isCmsConfigured)return{error:"CMS not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file."};const{data,error}=await supabase.auth.signInWithPassword({email,password});if(error)return{error:error.message};const role=await getCurrentRole();if(!role){await supabase.auth.signOut();return{error:"This account does not have active admin access. Ask a Super Admin to check your profile."};}return{user:data.user,role};}
export async function signOut(){if(isCmsConfigured)await supabase.auth.signOut();}
export async function getSession(){if(!isCmsConfigured)return null;const{data}=await supabase.auth.getSession();return data.session;}
export async function getCurrentRole(){if(!isCmsConfigured)return null;const{data:{user},error}=await supabase.auth.getUser();if(error||!user)return null;const{data:profile}=await supabase.from("profiles").select("role,is_active").eq("id",user.id).maybeSingle();return profile?.is_active ? profile.role : null;}
export function onAuthChange(cb){if(!isCmsConfigured)return ()=>{};const{data:sub}=supabase.auth.onAuthStateChange((_,s)=>cb(s));return ()=>sub.subscription.unsubscribe();}
