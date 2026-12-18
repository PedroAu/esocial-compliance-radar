import { createServerFn } from '@tanstack/react-start';
import { leadSchema } from './lead-schema';
export const submitLead = createServerFn({method:'POST'}).inputValidator((input:unknown)=>leadSchema.parse(input)).handler(async({data})=>{
 if(data.trap) return {ok:false,message:'Não foi possível validar a solicitação. Recarregue a página e tente novamente.'};
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {trap,...row}=data;
 const {error}=await supabaseAdmin.from('raio_x_leads').insert(row);
 if(error?.code==='23505') return {ok:true};
 if(error) return {ok:false,message:'Não foi possível receber suas informações. Tente novamente; os campos foram preservados.'};
 try {
 const {notifyOwner}=await import('@lovable.dev/email-js');
 const result=await notifyOwner({subject:'Nova solicitação — Raio-X do eSocial',text:`Nova solicitação comercial (${data.segment}).\nOrganização: ${data.organization}\nContato: ${data.name}\nE-mail: ${data.email}\nTelefone: ${data.phone}\nCargo: ${data.role}\nContexto: ${data.description}\n\nConsulte os demais dados na tabela raio_x_leads do projeto.`,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`raio-x-${data.id}`});
 console.log('owner notification',JSON.stringify(result));
 await supabaseAdmin.from('raio_x_leads').update({notification_sent:result.sent}).eq('id',data.id);
 } catch { /* The stored request remains available even if email fails. */ }
 return {ok:true};
});
