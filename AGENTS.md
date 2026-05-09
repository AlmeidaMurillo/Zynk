# AGENTS.md

## Projeto

Este diretorio e o frontend Next.js do Zynk. O frontend Vite original fica em `../frontend` e deve ser mantido intacto, salvo pedido explicito.

## Stack

- Next.js App Router
- React
- TypeScript com `allowJs` durante a migracao
- CSS Modules e `src/global.css`
- Tailwind preparado para ativacao futura, ainda sem uso obrigatorio

## Regras para agentes

- Preserve a estrutura visual existente sempre que possivel.
- Prefira migracoes pequenas e verificaveis de `.jsx` para `.tsx`.
- Nao edite `../frontend` quando a tarefa for neste projeto Next.
- Use componentes em `src/Components` e telas em `src/Screens` antes de criar novas abstracoes.
- Mantenha rotas em `src/app/[[...slug]]/page.tsx` ate haver motivo para separar paginas fisicas.
- Rode `npm run typecheck` e `npm run build` depois de alteracoes estruturais quando as dependencias estiverem instaladas.
