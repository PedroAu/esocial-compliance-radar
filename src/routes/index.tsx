import { createFileRoute, redirect } from '@tanstack/react-router';
import {pageHead} from '@/lib/seo';
export const Route=createFileRoute('/')({head:()=>pageHead('Método Dra Ester Lima | Raio-X do eSocial','Diagnóstico técnico de divergências entre folha e eSocial para órgãos públicos e empresas.','/'),beforeLoad:()=>{throw redirect({to:'/raio-x-esocial-setor-publico'});}});
