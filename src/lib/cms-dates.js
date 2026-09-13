const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const fmtDate = (d) => { if (!d) return ""; const x = new Date(d); return `${x.getDate()} ${MONTHS[x.getMonth()]}, ${x.getFullYear()}`; };

export function nextOccurrence(ev) {
  const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastFri = (y,m)=>{const l=new Date(y,m+1,0);l.setDate(l.getDate()-((l.getDay()-5+7)%7));return l;};
  const firstSun = (y,m)=>{const d=new Date(y,m,1);d.setDate(d.getDate()+((7-d.getDay())%7));return d;};
  switch (ev.recurrence) {
    case "yearly_december": {let y=now.getFullYear(),d=new Date(y,11,1);if(d.getTime()<=today.getTime())d=new Date(y+1,11,1);return{date:`December ${d.getFullYear()}`,raw:d};}
    case "yearly_january": {let y=now.getFullYear(),d=new Date(y,0,1);if(d.getTime()<=today.getTime())d=new Date(y+1,0,1);return{date:`January ${d.getFullYear()}`,raw:d};}
    case "last_friday_monthly": {let d=lastFri(now.getFullYear(),now.getMonth());if(d.getTime()<=today.getTime()){const nm=now.getMonth()+1;d=lastFri(nm>11?now.getFullYear()+1:now.getFullYear(),nm%12);}return{date:fmtDate(d),raw:d};}
    case "first_sunday_monthly": {let d=firstSun(now.getFullYear(),now.getMonth());if(d.getTime()<=today.getTime()){const nm=now.getMonth()+1;d=firstSun(nm>11?now.getFullYear()+1:now.getFullYear(),nm%12);}return{date:fmtDate(d),raw:d};}
    default: return ev.start_date?{date:fmtDate(ev.start_date),raw:new Date(ev.start_date)}:{date:"",raw:null};
  }
}