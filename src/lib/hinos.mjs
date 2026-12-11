// Tropários e kondákios vêm do slujb-api publicado (GitHub Pages), só os citados no config.json.
// Roda no build (frontmatter das páginas e integração do astro.config), nunca fica no repositório.
// SLUJB_API_URL troca a origem, por exemplo para testar contra outra cópia.
const API_URL = (process.env.SLUJB_API_URL ?? "https://davimmt.github.io/slujb-api").replace(/\/$/, "");

// Formato do slujb-api: lista de blocos, cada bloco é uma lista de linhas.
// Formato usado pela página: linhas separadas por " / ", blocos separados por " // ".
function compacto(item) {
  return {
    titulo: item.titulo,
    tom: String(item.tom),
    versos: item.versos.map((bloco) => bloco.join(" / ")).join(" // "),
  };
}

const pendentes = new Map();

function buscar(colecao, id) {
  const chave = `${colecao}/${id}`;
  if (!pendentes.has(chave)) {
    const url = `${API_URL}/api/v1/${colecao}/${id}.json`;
    const p = fetch(url).then(async (res) => {
      if (!res.ok) throw new Error(`${url} respondeu ${res.status}`);
      return compacto(await res.json());
    });
    p.catch(() => pendentes.delete(chave));
    pendentes.set(chave, p);
  }
  return pendentes.get(chave);
}

async function colecao(nome, ids) {
  const unicos = [...new Set(ids)];
  const itens = await Promise.all(unicos.map((id) => buscar(nome, id)));
  return Object.fromEntries(unicos.map((id, i) => [id, itens[i]]));
}

// vimosProprio: conteúdo de src/data/vimos-a-luz.json (textos próprios do Vimos a Luz).
export async function carregarHinos(config, vimosProprio) {
  // Vimos a Luz pode apontar para um tropário quando não há texto próprio.
  const vimos = config.vimos_a_luz_id;
  const troparios = [...config.troparios_ids];
  if (vimos && vimos !== "padrao" && !vimosProprio[vimos]) troparios.push(vimos);

  const [t, k] = await Promise.all([
    colecao("troparios", troparios),
    colecao("kondakios", config.kontakions_ids ?? []),
  ]);
  return { troparios: t, kondakions: k };
}
