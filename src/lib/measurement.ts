export function track(event: string, segment: string, variant='A') {
 // No personal data, free text or URL query strings are sent to measurement tools.
 const win=window as Window & {dataLayer?:Record<string,string>[]};
 win.dataLayer?.push({event,segment,variant});
}
export function attribution(){
 const p=new URLSearchParams(window.location.search); const result:Record<string,string>={};
 for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){const v=p.get(k);if(v)result[k]=v.slice(0,200);}
 return result;
}
