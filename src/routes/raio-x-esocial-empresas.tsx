import {createFileRoute} from '@tanstack/react-router';
import {LandingPage} from '@/components/landing/landing-page';
import {empresas} from '@/content/empresas';
import {pageHead} from '@/lib/seo';
export const Route=createFileRoute('/raio-x-esocial-empresas')({head:()=>pageHead(empresas.seoTitle,empresas.seoDescription,empresas.path),component:()=> <LandingPage content={empresas}/>});
