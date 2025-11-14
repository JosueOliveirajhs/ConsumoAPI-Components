import { Estado, Municipio } from '../tipos/navegacao';

const URL_BASE = 'https://servicodados.ibge.gov.br/api/v1/localidades';

export const api = {
  obterEstados: async (): Promise<Estado[]> => {
    try {
      const resposta = await fetch(`${URL_BASE}/estados?orderBy=nome`);
      if (!resposta.ok) {
        throw new Error('Erro ao buscar estados');
      }
      return await resposta.json();
    } catch (erro) {
      console.error('Erro na API:', erro);
      throw erro;
    }
  },

  obterMunicipiosPorEstado: async (siglaEstado: string): Promise<Municipio[]> => {
    try {
      const resposta = await fetch(`${URL_BASE}/estados/${siglaEstado}/municipios?orderBy=nome`);
      if (!resposta.ok) {
        throw new Error('Erro ao buscar municípios');
      }
      return await resposta.json();
    } catch (erro) {
      console.error('Erro na API:', erro);
      throw erro;
    }
  },

  obterInformacoesEstado: async (siglaEstado: string): Promise<any> => {
    try {
      const resposta = await fetch(`${URL_BASE}/estados/${siglaEstado}`);
      if (!resposta.ok) {
        throw new Error('Erro ao buscar informações do estado');
      }
      return await resposta.json();
    } catch (erro) {
      console.error('Erro na API:', erro);
      throw erro;
    }
  }
};