import { z } from 'zod';
const short = z.string().trim().min(2, 'Preencha este campo com pelo menos 2 caracteres.').max(150, 'Use até 150 caracteres.');
export const leadSchema = z.object({
 id: z.uuid(), segment: z.enum(['publico','empresas']), name: short,
 email: z.string().trim().email('Informe um e-mail válido.').max(254), phone: z.string().trim().regex(/^[+()\d\s.-]{10,25}$/, 'Informe um telefone válido com DDD.'),
 organization: short, role: short, location: z.string().trim().max(150), organization_type: z.enum(['','Prefeitura','Autarquia municipal','Outro órgão público']), employee_range: z.string().trim().max(40),
 internal_payroll: z.enum(['Sim','Não','Parcialmente']), identified_divergence: z.enum(['Sim','Não','Em investigação']), description: z.string().trim().min(15,'Descreva brevemente a necessidade com pelo menos 15 caracteres.').max(1000),
 source_path: z.enum(['/raio-x-esocial-setor-publico','/raio-x-esocial-empresas']), variant: z.enum(['A','B']), attribution: z.object({utm_source:z.string().max(200).optional(),utm_medium:z.string().max(200).optional(),utm_campaign:z.string().max(200).optional(),utm_content:z.string().max(200).optional(),utm_term:z.string().max(200).optional()}).strict(), trap: z.string().max(200),
}).superRefine((d,ctx)=>{ if(d.segment==='publico' && (d.location.length<2 || !d.organization_type)) ctx.addIssue({code:'custom',path:['location'],message:'Informe município, UF e tipo do órgão.'}); if(d.segment==='empresas' && !['Até 50','51 a 200','201 a 500','501 a 1.000','Mais de 1.000'].includes(d.employee_range)) ctx.addIssue({code:'custom',path:['employee_range'],message:'Selecione a faixa de empregados.'}); if(d.source_path !== (d.segment==='publico'?'/raio-x-esocial-setor-publico':'/raio-x-esocial-empresas')) ctx.addIssue({code:'custom',path:['source_path'],message:'Página de origem inválida.'}); });
export const contactSchema = z.object({name:leadSchema.shape.name,email:leadSchema.shape.email,phone:leadSchema.shape.phone,organization:leadSchema.shape.organization,role:leadSchema.shape.role});
export type LeadInput = z.infer<typeof leadSchema>;
export function calculateEffort(professionals: number,hours: number,occurrences: number,hourlyCost: number) {
 const values=[professionals,hours,occurrences,hourlyCost];
 if(values.some(v=>!Number.isFinite(v)||v<0||v>100000)) return null;
 const monthlyHours=professionals*hours*occurrences;
 return {monthlyHours,monthlyCost:monthlyHours*hourlyCost,annualCost:monthlyHours*hourlyCost*12};
}
