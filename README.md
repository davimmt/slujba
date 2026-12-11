# Slujba

Uma aplicação em Astro para gerar as partes variáveis da Divina Liturgia de acordo com a configuração do dia.

## Requisitos

* Docker
* GNU Make

## Executando

Construir e iniciar a aplicação:

```sh
make dev
```

A aplicação ficará disponível em:

```
http://localhost:4321
```

## Configuração

Edite o arquivo `config.json` na raiz do projeto para definir a liturgia do dia.

Exemplo:

```json
{
  "titulo": "4º Domingo após o Pentecostes",
  "tom": "2",
  "troparios_ids": [
    "ressurrecional_t2",
    "zinaida_filonila"
  ],
  "kontakions_ids": [
    "ressurrecional_t2",
    "zinaida_filonila",
    "protetora_cristaos"
  ],
  "prokimenos1_id": "d2",
  "prokimenos2_id": "sl115-15"
}
```

## Estrutura dos dados

Os textos litúrgicos estão organizados em arquivos JSON em `src/data/`:

```
src/data/
├── prokimenos.json
└── ...
```

Tropários e kondákios não ficam aqui: vêm do `slujb-api` publicado (`https://davimmt.github.io/slujb-api`).
O build busca só os hinos citados no `config.json`, uma vez, e os entrega à página (`virtual:hinos`, em `astro.config.mjs`).
Nada disso é gravado no repositório nem em `dist/`. `SLUJB_API_URL` troca a origem.

Cada item é identificado por uma chave única, utilizada no `config.json`.

## Desenvolvimento

O projeto utiliza:

* Astro 5
* Tailwind CSS v4

## Licença

MIT.
