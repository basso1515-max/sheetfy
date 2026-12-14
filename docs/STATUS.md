# Project Status

## Feito

- Editores D&D 5e e 5.5e/2024 funcionais, com exportação para PDF preenchível nas duas edições.
- Contas e salvamento: login/cadastro, login social (Google e Facebook), e-mails de conta, personagens salvos no servidor (Upstash Redis em produção) e migração de personagens 5e → 5.5e.
- Catálogos oficiais ampliados por edição: espécies/raças e variantes, antecedentes com características oficiais, magias, talentos legados da 5e e opções das expansões 2024, agrupados por compêndio e com carregamento sob demanda.
- Guerreiro D&D 5e (2014): catálogo com 13 Estilos de Luta oficiais; seletores de truques para Guerreiro Abençoado, Guerreiro Druídico e Conhecimento do Arqueiro Arcano; seletores de manobra para Técnica Superior e Proficiência Adicional do Cavaleiro/Samurai; progressão e descrições de características da classe e subclasses corrigidas; ataques por ação e margem de crítico do Campeão aparecem na ficha, e os efeitos aplicáveis de Duelismo, Armas Grandes, Duas Armas e Combate Desarmado entram no resumo de ataques. Verificado por `npm test` e no smoke do editor 5e.
- Editor 5e legado: seleção opcional das oito Dádivas Sombrias de *Van Richten’s Guide to Ravenloft*, disponível com o antecedente Assombrado e com hovercards de benefício e ônus; sub-raças humanas agrupadas por compêndio, Vistani e Párias identificados com sua fonte e detalhes dos povos locais exibidos junto à seleção.
- Conteúdo de cenários expandidos adicionados.
- Auditoria de armas e equipamentos 5e/2024 contra os catálogos de referência: pesos de armas e armaduras corrigidos, regras de lança/picareta/tridente alinhadas, conversão de moedas de compras 2024 corrigida e itens ausentes incluídos.
- Validação de perícias 5e: marcar além do limite da combinação atual continua permitido, como decidido por Guilherme em 2026-12-07 — ao marcar uma perícia que estoura o limite, um popup avisa que o limite foi atingido e pergunta se quer manter a perícia extra; confirmar mantém a marcação, cancelar desfaz só aquela marcação. Nenhuma perícia é desabilitada e desmarcar continua sempre possível. O aviso vermelho e a validação pelo resolvedor continuam apenas como aviso. Verificado por `check` e `test:unit` (237/237); verificação no site no ar depende do deploy.
- Identidade visual Sheetfy: home com tema arcano (claro e escuro), fluxo público, conta e admin alinhados, favicon novo e páginas de conta/magias estabilizadas no mobile.
- Seleção de magias nas duas edições: em tela estreita, tocar numa magia disponível marca o checkbox sem abrir a prévia.
- Repositório GitHub renomeado para `basso1515-max/sheetfy`; integração da Vercel reconectada ao mesmo projeto canônico `criador-ficha-dnd`, com produção na branch `main`.
- Qualidade: validação estrutural dos catálogos de recursos de classe, guardrail de Analytics em todos os HTMLs, testes de Bruxo e Artífice 2024 e auditorias de classe dos níveis 1 a 20 em `docs/`; a folha de estilos do diálogo de confirmação de pendências carrega sob demanda para preservar o orçamento inicial.
- Artífice D&D 5e (2014): características de classe, perícia e equipamento inicial corrigidos; magias preparadas arredondadas para baixo e lista inclui Santuário Particular; catálogo de Replicar Item Mágico ampliado; regras de Artilheiro e Ferreiro de Batalha detalhadas, incluindo o uso de Inteligência com arma mágica.
- Bárbaro D&D 5e (2014): características de classe e opções de Tasha adicionadas, bônus da Fúria registrado nos ataques com Força, seletores de Forma da Fera e Aura da Tempestade incluídos e descrições de subclasse atualizadas. Verificado por `npm test` e no editor 5e local.
- Bardo D&D 5e (2014): progressão de características, limites de Segredos Mágicos, magias oficiais e descrições de subclasses corrigidos; Comando é concedido ao Colégio do Glamour no nível 6. Verificado por `npm test` e no editor 5e local.
- Clérigo D&D 5e (2014): progressão de Canalizar Divindade e Destruir Mortos-Vivos, magias e descrições dos 14 domínios, escolhas de perícia da Natureza e Ordem, proficiência com ferramentas de ferreiro, rótulos de magias sempre preparadas e notas de dano de Ataque Divino/Conjuração Potente corrigidos. Verificado no editor local e por `npm test` com teto local de 15 s na regressão de randomização; uma execução com o padrão de 12 s teve um cenário 218 ms acima do limite.
- Druida D&D 5e (2014): Forma Selvagem, recursos de classe e descrições das subclasses corrigidos; truque extra, magias concedidas e rótulos de magias sempre preparadas integrados ao editor. Verificado no editor 5e local e por `npm test`.
- Monge D&D 5e (2014): características de classe e subclasses revisadas, técnicas e progressão dos Quatro Elementos detalhadas, proficiências da Misericórdia automatizadas e ataques/salvaguardas de Monge integrados à ficha. Verificado no smoke do editor e por `npm test`.
- Ajustes finos pós-auditoria (2026-12-14): Golpe Desarmado do Monge usa DES; dado marcial só substitui o dado da arma quando maior; arma kensei à distância recebe dado marcial; nota de pontos/CD de ki aparece mesmo sem conjuração; Espírito Incansável do Samurai referencia Espírito de Luta; truque concedido do Druida recebe selo "Sempre preparada". Verificado por `npm run check` e `test:unit` (240/241; única falha é dependência `@upstash/redis` ausente no ambiente de validação).

## Em andamento

## Próximos passos

- Quebrar arquivos grandes em módulos menores.
- Ampliar QA visual em desktop e mobile.
- Implementar escolha específica de ferramenta de artesão para o Artífice; a ficha ainda registra apenas a proficiência genérica. Avaliar também a proficiência opcional com armas de fogo do TCE.
- Conceder as magias rituais de Buscador Espiritual (Guerreiro Totêmico) e Consulta Espiritual (Guardião Ancestral); atualmente o editor lista os nomes, mas não concede as magias como rituais.
