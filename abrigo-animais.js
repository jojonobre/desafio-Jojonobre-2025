// Desafio: Abrigo de Animais

class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { especie: 'cão', favoritos: ['RATO', 'BOLA'] },
      Mimi: { especie: 'gato', favoritos: ['BOLA', 'LASER'] },
      Fofo: { especie: 'gato', favoritos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { especie: 'gato', favoritos: ['RATO', 'BOLA'] },
      Bola: { especie: 'cão', favoritos: ['CAIXA', 'NOVELO'] },
      Bebe: { especie: 'cão', favoritos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { especie: 'jabuti', favoritos: ['SKATE', 'RATO'] },
    };

    /*brinquedos válidos */
    this.brinquedosValidos = new Set(
      Object.values(this.animais).flatMap((a) => a.favoritos)
    );
  }

  /**
   * API pública exigida pelo desafio
   * @param {string} brinquedosPessoa1 
   * @param {string} brinquedosPessoa2 
   * @param {string} ordemAnimais 
   * @returns {{lista: string[]} | {erro: string}}
   */
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    const p1 = this.#parseLista(brinquedosPessoa1);
    const p2 = this.#parseLista(brinquedosPessoa2);
    const ordem = this.#parseLista(ordemAnimais, true);

    // Validações - brinquedos
    if (!this.#brinquedosSaoValidos(p1) || !this.#brinquedosSaoValidos(p2)) {
      return { erro: 'Brinquedo inválido' };
    }

    // Validação - animais em ordem
    const validacaoAnimais = this.#ordemAnimaisValida(ordem);
    if (!validacaoAnimais.ok) {
      return { erro: 'Animal inválido' };
    }

    // Estados de adoção
    let p1Count = 0;
    let p2Count = 0;
    const p1CatToys = new Set(); // "Gatos não dividem seus brinquedos" (por pessoa)
    const p2CatToys = new Set();

    /* Resultado por animal na ordem processada */
    const atribuicoesSequenciais = [];

    for (const nome of ordem) {
      const animal = this.animais[nome];

      //(regras + capacidade + gatos)
      const p1Pode = this.#podeAdotar({
        pessoa: 1,
        animal,
        brinquedosPessoa: p1,
        possuiCompanhia: p1Count > 0,
        qtdAtual: p1Count,
        catToys: p1CatToys,
      });

      const p2Pode = this.#podeAdotar({
        pessoa: 2,
        animal,
        brinquedosPessoa: p2,
        possuiCompanhia: p2Count > 0,
        qtdAtual: p2Count,
        catToys: p2CatToys,
      });

      if (p1Pode && p2Pode) {
        atribuicoesSequenciais.push({ nome, destino: 'abrigo' });
        continue;
      }

      if (p1Pode) {
        atribuicoesSequenciais.push({ nome, destino: 'pessoa 1' });
        p1Count++;
        if (animal.especie === 'gato') {
          animal.favoritos.forEach((t) => p1CatToys.add(t));
        }
        continue;
      }

      if (p2Pode) {
        atribuicoesSequenciais.push({ nome, destino: 'pessoa 2' });
        p2Count++;
        if (animal.especie === 'gato') {
          animal.favoritos.forEach((t) => p2CatToys.add(t));
        }
        continue;
      }

      atribuicoesSequenciais.push({ nome, destino: 'abrigo' });
    }

    // Monta saída ordenada alfabeticamente por nome do animal
    const listaOrdenada = atribuicoesSequenciais
      .slice()
      .sort((a, b) => a.nome.localeCompare(b.nome))
      .map((x) => `${x.nome} - ${x.destino}`);

    return { lista: listaOrdenada };
  }

  #parseLista(str, permitirVazio = false) {
    if (str == null) return [];
    const lista = String(str)
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (!permitirVazio && lista.length === 0) return [];
    return lista;
  }

  /** Verifica lista de brinquedos válida e sem duplicados */
  #brinquedosSaoValidos(lista) {
    // Duplicados
    const set = new Set(lista);
    if (set.size !== lista.length) return false;
    // Válidos
    for (const item of lista) {
      if (!this.brinquedosValidos.has(item)) return false;
    }
    return true;
  }

  /** Valida a lista de animais (existentes e não duplicados) */
  #ordemAnimaisValida(ordem) {
    const set = new Set(ordem);
    if (set.size !== ordem.length) return { ok: false };
    for (const nome of ordem) {
      if (!this.animais[nome]) return { ok: false };
    }
    return { ok: true };
  }

  /** Regra por pessoa/animal */
  #podeAdotar({ pessoa, animal, brinquedosPessoa, possuiCompanhia, qtdAtual, catToys }) {
    // Regra 5: limite de 3 animais por pessoa
    if (qtdAtual >= 3) return false;

    // Regra 3: "Gatos não dividem seus brinquedos" (por pessoa)
    if (animal.especie === 'gato') {
      const conflito = animal.favoritos.some((t) => catToys.has(t));
      if (conflito) return false;
    }

    // Regras 1 e 2 (subsequência) + Regra 6 (Loco)
    let atendeBrinquedos = false;
    if (animal === this.animais.Loco && possuiCompanhia) {
      atendeBrinquedos = this.#contemTodos(brinquedosPessoa, animal.favoritos);
    } else {
      atendeBrinquedos = this.#ehSubsequencia(animal.favoritos, brinquedosPessoa);
    }

    return atendeBrinquedos;
  }

  #ehSubsequencia(alvo, lista) {
    let j = 0;
    for (let i = 0; i < lista.length && j < alvo.length; i++) {
      if (lista[i] === alvo[j]) j++;
    }
    return j === alvo.length;
  }

  /** Verifica se todos os itens de "necessarios" estão presentes em "lista" */
  #contemTodos(lista, necessarios) {
    const set = new Set(lista);
    return necessarios.every((n) => set.has(n));
  }
}
export { AbrigoAnimais as AbrigoAnimais };
