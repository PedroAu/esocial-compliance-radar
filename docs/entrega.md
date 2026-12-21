# Método Dra Ester Lima — especificações da entrega

## Design system e wireframes
Tokens centralizados em src/styles.css: azul institucional, azul noturno, off-white, dourado e estados técnicos. Manrope Variable para títulos e Inter Variable para leitura. Botões com foco, hover, active, disabled e loading; recebimento confirmado gera estado de sucesso. A hierarquia se adapta em 640, 900, 1100 e 1440 px. Relatórios são documentos ilustrativos, não software.

Pública: cabeçalho → proposta institucional + rastreabilidade → trajetória → dores administrativas → fluxo origem/folha/eSocial/diagnóstico → entregáveis ampliáveis → caso hipotético → especialista → escopo/preço → cinco etapas → FAQ → qualificação em duas etapas → CTA → rodapé.
Empresarial: cabeçalho → proposta executiva + análise da rubrica → trajetória → retrabalho e prioridades → processo → simulador opcional → entregáveis → exemplo de DP → especialista → escopo/preço → evolução operacional → FAQ → qualificação → CTA → rodapé.

## Conversão e mensuração
O formulário valida contato na etapa 1 e contexto na etapa 2. Os dados são validados também no servidor. A chave UUID de cada solicitação impede duplicação de uma mesma tentativa; botões bloqueiam envios em andamento. Honeypot impede que bots com campo preenchido gerem contatos ou notificações. RLS não concede acesso público aos contatos. Há notificação ao proprietário e registro do resultado; falha de e-mail não perde o contato.
Não há rate limiting artesanal: a infraestrutura não possui primitiva padrão. A adoção de alternativa exige aprovação específica.

Eventos preparados: landing_page_view, hero_cta_click, deliverable_preview_open, pricing_section_view, faq_open, form_start, form_step_complete, generate_lead. Só generate_lead depende de recebimento real. Eventos passam apenas nome, segmento e variante para dataLayer quando ela existe. Nenhum terceiro é carregado. Origem, segmento, cinco UTMs e variante ficam no contato, não em ferramentas de analytics. CRM deve registrar qualify_lead, schedule_meeting, proposal_sent e contract_signed após fatos comerciais reais.

## Testes A/B
URL ?variante=A (padrão) ou ?variante=B permite comparar título de origem vs fundamento/retrabalho, CTA de enquadramento vs conversa, preço na oferta vs também no início e simulador empresarial ligado/desligado. Não há atribuição aleatória nem vencedor declarado. Testes independentes de prova técnica e formato de formulário dependem de definição de experimento e ferramenta; não foram ativados simultaneamente para evitar conclusões confundidas. Ambos os públicos mantêm exemplo e formulário progressivo.

## Acessibilidade e performance
Um H1 por página, links de salto, landmarks, foco visível, labels, erros textuais, accordion e modal Radix com teclado e foco, alvos de toque, redução de movimento. Foto e logo WebP via CDN; dimensões explícitas e foto abaixo da dobra lazy. Fontes locais. Sem vídeo, scripts publicitários ou animações contínuas. Metas LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1 e Lighthouse >90 não são resultados medidos: exigem medição em produção e conexão representativa.
Metadados independentes, canonical relativo e robots aberto. Sitemap aguarda URL pública real; não usa URL temporária de projeto. Dados estruturados Service descrevem apenas produto, organização e preço real, sem avaliações ou resultados.

## Materiais utilizados e pendências de aprovação
Foto profissional e logo fornecidos; currículo fundamenta formação, experiência, OAB e contato. Guia interno apenas fundamenta oferta; não é publicado, não inclui custos ou margens.
Antes de publicar: validar autorização comercial de nome/foto e disponibilidade da especialista; confirmar contato institucional, dados completos da empresa e responsável por privacidade; aprovar retenção, política de privacidade e termos; autorizar nomes de instituições antes de exibi-los; definir domínio público para sitemap e canonical absoluto; fornecer identificadores GA4/GTM, CRM e ferramenta de testes quando autorizados. Nenhum depoimento, selo, cliente do Raio-X ou resultado foi inventado.

## Autoavaliação heurística (não mede conversão)
Proposta de valor 9; primeira dobra 9; diferenciação 9; credibilidade 8 (sem referências não autorizadas); hierarquia 9; sofisticação 9; tangibilidade 9; investimento 10; objeções 9; conversão 9; responsividade 9; acessibilidade 8 (sem auditoria especializada completa); performance 8 (sem Lighthouse em produção); consistência 9; fidelidade comercial 10.
