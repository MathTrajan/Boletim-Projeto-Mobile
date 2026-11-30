import { documentTextOutline, easelOutline, schoolOutline } from 'ionicons/icons';

import type { Situacao, TipoCompromisso } from '../tipos';

const NOMES_CORES: Record<string, string> = {
  '#1D4ED8': 'Azul',
  '#0891B2': 'Ciano',
  '#059669': 'Verde',
  '#D97706': 'Âmbar',
  '#DC2626': 'Vermelho',
  '#7C3AED': 'Violeta',
  '#DB2777': 'Rosa',
  '#475569': 'Cinza',
};

export const CORES_MATERIA = Object.keys(NOMES_CORES);

export function descreverCor(cor: string): string {
  return NOMES_CORES[cor] ?? 'Cor personalizada';
}

interface DescricaoTipo {
  nome: string;
  icone: string;
  cor: string;
}

const TIPOS: Record<TipoCompromisso, DescricaoTipo> = {
  prova: { nome: 'Prova', icone: schoolOutline, cor: '#DC2626' },
  trabalho: { nome: 'Trabalho', icone: documentTextOutline, cor: '#1D4ED8' },
  apresentacao: { nome: 'Apresentação', icone: easelOutline, cor: '#7C3AED' },
};

export const TIPOS_COMPROMISSO = Object.entries(TIPOS).map(([id, descricao]) => ({
  id: id as TipoCompromisso,
  ...descricao,
}));

export function descreverTipo(tipo: TipoCompromisso): DescricaoTipo {
  return TIPOS[tipo] ?? TIPOS.trabalho;
}

interface DescricaoSituacao {
  nome: string;
  cor: 'success' | 'primary' | 'warning' | 'danger';
}

const SITUACOES: Record<Situacao, DescricaoSituacao> = {
  aprovado: { nome: 'Aprovado', cor: 'success' },
  em_andamento: { nome: 'Em andamento', cor: 'primary' },
  risco: { nome: 'Atenção', cor: 'warning' },
  reprovado_nota: { nome: 'Reprovado por nota', cor: 'danger' },
  reprovado_falta: { nome: 'Reprovado por falta', cor: 'danger' },
};

export function descreverSituacao(situacao: Situacao): DescricaoSituacao {
  return SITUACOES[situacao] ?? SITUACOES.em_andamento;
}
