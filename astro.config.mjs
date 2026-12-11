import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { carregarHinos } from './src/lib/hinos.mjs';

// Os hinos são buscados uma vez por processo (no build, ou ao subir o dev) e entregues à página
// pelo módulo virtual `virtual:hinos`. Nenhum arquivo de dados é gravado.
let hinos;
const obterHinos = () => {
  if (!hinos) {
    const config = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));
    const vimosProprio = JSON.parse(readFileSync(new URL('./src/data/vimos-a-luz.json', import.meta.url), 'utf8'));
    hinos = carregarHinos(config, vimosProprio);
  }
  return hinos;
};

const ID_VIRTUAL = 'virtual:hinos';
const ID_RESOLVIDO = '\0' + ID_VIRTUAL;

const hinosIntegracao = {
  name: 'hinos',
  hooks: {
    'astro:config:setup': async ({ updateConfig }) => {
      const dados = await obterHinos();
      updateConfig({
        vite: {
          plugins: [{
            name: 'hinos-virtual',
            resolveId: (id) => (id === ID_VIRTUAL ? ID_RESOLVIDO : undefined),
            load: (id) => (id === ID_RESOLVIDO ? `export default ${JSON.stringify(dados)};` : undefined),
          }],
        },
      });
    },
  },
};

export default defineConfig({
  site: 'https://davimmt.github.io',
  base: 'slujba',

  integrations: [hinosIntegracao],

  vite: {
    plugins: [tailwindcss()],

    server: {
     watch: {
       usePolling: true
     },
    },
  },
});
