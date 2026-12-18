import {createFileRoute} from '@tanstack/react-router';
import {LandingPage} from '@/components/landing/landing-page';
import {publico} from '@/content/publico';
import {pageHead} from '@/lib/seo';
export const Route=createFileRoute('/raio-x-esocial-setor-publico')({head:()=>pageHead(publico.seoTitle,publico.seoDescription,publico.path),component:()=> <LandingPage content={publico}/>});
