# Project Status

## Feito

- Editores D&D 5e e 5.5e/2024 funcionais, com exportação para PDF preenchível nas duas edições.
- Contas e salvamento: login/cadastro, login social (Google e Facebook), e-mails de conta, personagens salvos no servidor (Upstash Redis em produção) e migração de personagens 5e → 5.5e.
- Catálogos oficiais ampliados por edição: espécies/raças e variantes, antecedentes com características oficiais, magias, talentos legados da 5e e opções das expansões 2024, agrupados por compêndio e com carregamento sob demanda.
- Guerreiro: catálogo de Estilos de Luta alinhado às 11 opções informadas, incluindo Guerreiro Arcano (AU).
- Editor 5e legado: seleção opcional das oito Dádivas Sombrias de *Van Richten’s Guide to Ravenloft*, disponível com o antecedente Assombrado e com hovercards de benefício e ônus; sub-raças humanas agrupadas por compêndio, Vistani e Párias identificados com sua fonte e detalhes dos povos locais exibidos junto à seleção.
- Conteúdo de cenários expandidos adicionados.
- Auditoria de armas e equipamentos 5e/2024 contra os catálogos de referência: pesos de armas e armaduras corrigidos, regras de lança/picareta/tridente alinhadas, conversão de moedas de compras 2024 corrigida e itens ausentes incluídos.
- Seleção de magias nas duas edições: em tela estreita, tocar numa magia disponível marca o checkbox sem abrir a prévia.
- Validação de perícias 5e: marcar além do limite da combinação atual continua permitido, como decidido por Guilherme em 2026-12-07 — ao marcar uma perícia que estoura o limite, um popup avisa que o limite foi atingido e pergunta se quer manter a perícia extra; confirmar mantém a marcação, cancelar desfaz só aquela marcação. Nenhuma perícia é desabilitada e desmarcar continua sempre possível. O aviso vermelho e a validação pelo resolvedor continuam apenas como aviso. Verificado por `check` e `test:unit` (237/237); verificação no site no ar depende do deploy.
- Identidade visual Sheetfy: home com tema arcano (claro e escuro), fluxo público, conta e admin alinhados, favicon novo e páginas de conta/magias estabilizadas no mobile.
- Qualidade: validação estrutural dos catálogos de recursos de classe, guardrail de Analytics em todos os HTMLs, testes de Bruxo e Artífice 2024 e auditorias de classe dos níveis 1 a 20 em `docs/`.

## Em andamento

- Push dos commits locais (correção do Mago 2024 e aviso de perícias 5e) pendente: falta Guilherme selecionar o repositório sheetfy no GitHub para o Muse ter acesso.

## Próximos passos

- Atualizar o `README.md`, que não descreve as expansões e os catálogos adicionados depois da última revisão.
- Quebrar arquivos grandes em módulos menores.
- Ampliar QA visual em desktop e mobile.
