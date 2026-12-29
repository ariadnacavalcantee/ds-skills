# DS Skills

IA adora inventar cor, botão e sombra. Com estas três skills, ela usa os do seu design system.

[**Demo**](https://ariadnacavalcantee.github.io/ds-skills/) · [English](README.md)

![Duas versões do mesmo app de lavanderia lado a lado, com os problemas da primeira marcados](site/preview.png)

| Skill | |
| --- | --- |
| [`ds-map`](skills/ds-map/SKILL.md) | Lê seu código e anota quais tokens e componentes existem |
| [`ds-build`](skills/ds-build/SKILL.md) | Monta telas com eles e avisa quando falta alguma peça |
| [`ds-review`](skills/ds-review/SKILL.md) | Acha o que escapou |

As instruções estão em inglês, mas dá pra conversar com a IA em português.

## Instalar

```
npx skills add ariadnacavalcantee/ds-skills
```

Como plugin do Claude Code:

```
/plugin marketplace add ariadnacavalcantee/ds-skills
/plugin install ds-skills@ds-skills
```

Ou copie as pastas de `skills/` para `.claude/skills/`. Depois peça pra sua IA: "mapeia meu design system".

## Só o verificador

Um arquivo, sem dependências, Node 18 ou mais novo.

```
node skills/ds-review/scripts/ds-check.mjs --config ds.config.json src/
```

Lê HTML, CSS, SCSS, JSX, TSX, Vue, Svelte e classes do Tailwind. Termina com código 1 quando acha algo, então funciona no CI. A configuração está explicada [aqui](skills/ds-map/references/contract.md), com um exemplo de shadcn/ui.

## Limites

- Código limpo ainda pode ser design ruim. O verificador só sabe se você usou o sistema.
- Ele lê texto, então não vê estilo criado em tempo de execução.
- Os tokens precisam ser custom properties de CSS.
- O contraste só é testado nos pares que você listar.

## O exemplo

A [Varal](examples/varal/DS.md) é um app de lavanderia inventado. As duas versões de cada tela foram montadas para mostrar a diferença, não são resultado gravado de um modelo. Para testar a sua IA, entregue um `prompt.md` com e sem as skills e rode o verificador nos dois.

MIT, [Ariadna Cavalcante](https://ariadnacavalcante-site.vercel.app). Fontes sob a SIL Open Font License.
