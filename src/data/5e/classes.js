// classes.js
export const DATASET_VERSION = "0.3.2";
export const META_CLASSES = {
  dataset: "dnd5e-ptbr",
  version: DATASET_VERSION,
  locale: "pt-BR",
  builtAt: "2026-06-29",
  sources: {
    srd: "https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf",
    drs: "https://aventureirosdosreinos.com/documento-de-referencia-de-sistema-drs/"
  },
  changelog: [
    "0.3.2: Auditoria do nível 1 com normalização dos nomes legados de Bruxo, Feiticeiro, Guerreiro e Paladino.",
    "0.3.1: Auditoria do nível 2 com recursos oficiais ausentes de Bárbaro e Bardo e normalização de nomes de Guerreiro/Ladino.",
    "0.3.0: Auditoria do nível 5 com recursos textuais oficiais de classe e descrições completas das especializações de Artífice.",
    "0.2.9: Auditoria do nível 6 com recursos de classe ausentes, correções de subclasses e seletores persistentes alinhados aos fluxos oficiais.",
    "0.2.8: Auditoria do nível 7 com recursos de classe ausentes, correções de subclasses e progressão estruturada de runas do Cavaleiro Rúnico.",
    "0.2.7: Inclusão dos recursos textuais oficiais de classe de nível 8 para Druida e Patrulheiro, com correção da descrição de Forma Selvagem.",
    "0.2.6: Inclusão dos recursos textuais oficiais de classe de nível 9 no dataset 5e legado.",
    "0.2.5: Inclusão dos recursos textuais oficiais de classe de nível 10 no dataset 5e legado.",
    "0.2.4: Inclusão dos recursos de classe de nível 20 no dataset 5e legado para melhorar resumos e exportação de personagens épicos.",
    "0.2.3: Remoção de subclasses HB e UA sem publicação oficial do dataset principal, mantendo apenas material oficialmente publicado e sincronizando as listas de subclasses por classe.",
    "0.2.2: Reclassificação de entradas HB inspiradas em material oficial/UA (incluindo Plane Shift: Kaladesh), atualização das fontes reimpressas do monge e redução do conjunto restante de HB para entradas realmente autorais.",
    "0.2.1: Substituição de entradas HB confusas por subclasses oficiais equivalentes e remoção de duplicatas oficiais redundantes.",
    "0.2.0: Auditoria completa de classes/subclasses; correções de nomes e fontes oficiais; inclusão de subclasses oficiais faltantes; ordenação alfabética das classes e subclasses.",
    "0.1.0: Classes SRD (resumo), 1 subclasse SRD + 1 placeholder por classe; estilos de luta SRD; talento SRD (Agarrador)."
  ]
};

const feature = (nome, descricao, detalhes = []) => ({ nome, descricao, detalhes });
const EXTRA_ATTACK_LEVEL_5 = feature("Ataque Extra", "Ataca duas vezes sempre que usa a ação Atacar no turno.");

export const CLASSES = {
  "artifice": {
    id: "artifice",
    nome: "Artífice",
    descricao: "Inventor arcano que combina magia, engenhocas e infusões para apoiar o grupo.",
    dadoVida: 8,
    atributoPrincipal: ["int"],
    salvaguardas: ["con", "int"],
    proficiencias: {
      armaduras: ["leve", "media", "escudo"],
      armas: ["simples"],
      ferramentas: ["ferramentas-de-ladrao", "ferramentas-de-artesao"],
      periciasEscolha: { picks: 2, from: ["arcanismo","historia","investigacao","medicina","natureza","percepcao","prestidigitacao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "Besta leve e 20 virotes", armas: ["besta-leve"] },
      { grupo: "B", descr: "Duas armas simples à escolha", armas: [] },
      { grupo: "C", descr: "(a) armadura de couro batido OU (b) cota de escamas", armaduras: ["couro-batido"] },
      { grupo: "D", descr: "Ferramentas de ladrão e pacote do masmorrista", armas: [] }
    ],
    escolhas: {
      estilosLuta: [],
      talentosSugestao: []
    },
    features: {
      1: [
        {
          nome: "Conjuração Arcana",
          descricao: "Prepara magias de artífice usando Inteligência.",
          detalhes: []
        },
        {
          nome: "Funilaria Mágica",
          descricao: "Imbui um objeto Miúdo não mágico com uma propriedade mágica simples. O efeito dura até o fim do próximo descanso longo ou até você usar esta característica novamente.",
          detalhes: [
            "Pode manter um número de objetos afetados ao mesmo tempo igual ao modificador de Inteligência (mínimo 1).",
            "Escolha um efeito: luz brilhante e luz fraca; uma mensagem gravada de até 6 segundos que toca quando o objeto é tocado; um som não verbal ou odor; ou um efeito visual estático em uma superfície de até 25 cm²."
          ]
        }
      ],
      2: [
        {
          nome: "Infusões",
          descricao: "Imbui itens com efeitos mágicos por meio de infusões.",
          detalhes: [
            "Mantém um número limitado de infusões ativas; esse limite aumenta com o nível."
          ]
        }
      ],
      3: [
        {
          nome: "A Ferramenta Certa para o Trabalho",
          descricao: "Com ferramentas de ladrão em mãos, cria magicamente um conjunto de ferramentas de artesão em 1 hora de trabalho ininterrupto (pode coincidir com descanso curto ou longo).",
          detalhes: ["As ferramentas criadas são não-mágicas e desaparecem quando você usa esta característica novamente."]
        }
      ],
      6: [
        {
          nome: "Especialização em Ferramentas",
          descricao: "Dobra o bônus de proficiência em testes de atributo que usem ferramentas nas quais tenha proficiência.",
          detalhes: []
        }
      ],
      7: [
        {
          nome: "Lampejo de Gênio",
          descricao: "Usa a reação para somar o modificador de Inteligência a um teste de atributo ou salvaguarda feito por uma criatura à vista a até 9 metros.",
          detalhes: [
            "Pode usar esta característica um número de vezes igual ao modificador de Inteligência, no mínimo uma vez, recuperando todos os usos após descanso longo."
          ]
        }
      ],
      10: [
        {
          nome: "Adepto de Itens Mágicos",
          descricao: "Sintoniza-se com até quatro itens mágicos e cria itens mágicos comuns ou incomuns com mais eficiência.",
          detalhes: [
            "A ficha mantém os limites de infusões em automação separada."
          ]
        }
      ],
      11: [
        {
          nome: "Item de Armazenamento de Magia",
          descricao: "Guarda uma magia de Artífice de 1º ou 2º círculo em um item; qualquer criatura segurando o item pode conjurá-la com uma ação.",
          detalhes: ["O item pode conjurar a magia guardada um número de vezes igual a 2× o modificador de Inteligência (mínimo 2)."]
        }
      ],
      14: [
        {
          nome: "Conhecedor de Itens Mágicos",
          descricao: "Sintoniza-se com até 5 itens mágicos ao mesmo tempo.",
          detalhes: ["Ignora todos os requisitos de classe, raça, magia e nível para sintonizar-se com um item mágico ou usá-lo."]
        }
      ],
      18: [
        {
          nome: "Mestre de Itens Mágicos",
          descricao: "Sintoniza-se com até 6 itens mágicos ao mesmo tempo.",
          detalhes: []
        }
      ],
      20: [
        {
          nome: "Alma do Artífice",
          descricao: "Sua ligação com itens mágicos reforça salvaguardas e permite sacrificar uma infusão para resistir a cair.",
          detalhes: [
            "Adiciona bônus às salvaguardas conforme seus itens mágicos sintonizados.",
            "Ao cair a 0 PV, pode encerrar uma infusão para ficar com 1 PV em vez disso."
          ]
        }
      ]
    },
    subclasses: [
      "artifice-alquimista",
      "artifice-armeiro",
      "artifice-artilheiro",
      "artifice-ferreiro-batalha"
    ]
  },

  "barbaro": {
    id: "barbaro",
    nome: "Bárbaro",
    descricao: "Combatente feroz que canaliza a fúria para resistir mais e causar dano bruto.",
    dadoVida: 12,
    atributoPrincipal: ["for", "con"],
    salvaguardas: ["for", "con"],
    proficiencias: {
      armaduras: ["leve", "media", "escudo"],
      armas: ["simples", "marcial"],
      ferramentas: [],
      periciasEscolha: { picks: 2, from: ["atletismo","intimidacao","natureza","percepcao","sobrevivencia","adestrarAnimais"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) machado grande OU (b) qualquer arma marcial corpo-a-corpo", armas: ["machado-grande"] },
      { grupo: "B", descr: "(a) duas machadinhas OU (b) qualquer arma simples", armas: ["machadinha","machadinha"] },
      { grupo: "C", descr: "Pacote do explorador e 4 azagaias", armas: ["azagaia","azagaia","azagaia","azagaia"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: ["agarrador"] },
    features: {
      1: [
        {
          nome: "Fúria",
          descricao: "Entra em fúria para causar dano extra e resistir a dano físico.",
          detalhes: [
            "Usos por nível: 2 (nv 1–2), 3 (nv 3–5), 4 (nv 6–11), 5 (nv 12–16), 6 (nv 17–19), ilimitado (nv 20). Recupera 1 uso após descanso curto e todos após descanso longo.",
            "Dano extra da Fúria: +2 (nv 1–8), +3 (nv 9–15), +4 (nv 16–20), somado a ataques corpo a corpo com Força.",
            "Enquanto em Fúria: vantagem em testes e salvaguardas de Força; resistência a dano de concussão, perfurante e cortante; não pode conjurar magias nem manter concentração. A Fúria dura 1 minuto e termina antes se você não atacar uma criatura hostil nem sofrer dano desde o último turno, ou se ficar inconsciente."
          ]
        },
        {
          nome: "Defesa sem Armadura",
          descricao: "Sem armadura, sua CA usa Destreza e Constituição; você ainda pode usar escudo.",
          detalhes: []
        }
      ],
      2: [
        feature("Ataque Imprudente", "Pode atacar de forma imprudente para ganhar vantagem em ataques corpo a corpo com Força no turno, mas ataques contra você também têm vantagem até o início do seu próximo turno."),
        feature("Sentido de Perigo", "Tem vantagem em salvaguardas de Destreza contra efeitos que possa ver, desde que não esteja cego, surdo ou incapacitado.")
      ],
      3: [
        {
          nome: "Conhecimento Primal",
          descricao: "Ganha proficiência em uma perícia adicional da lista de perícias do Bárbaro.",
          detalhes: ["Regra opcional de Tasha's Cauldron of Everything. A escolha extra é configurada no painel de perícias junto às escolhas de classe do Bárbaro."]
        }
      ],
      5: [
        EXTRA_ATTACK_LEVEL_5,
        feature("Movimento Rápido", "Ganha +3 metros de deslocamento sem armadura pesada.")
      ],
      7: [
        {
          nome: "Instintos Primitivos",
          descricao: "Recebe vantagem em jogadas de iniciativa.",
          detalhes: [
            "Se estiver surpreso no início do combate e não estiver incapacitado, pode agir normalmente no primeiro turno desde que entre em Fúria antes de fazer qualquer outra coisa."
          ]
        },
        {
          nome: "Bote Instintivo",
          descricao: "Como parte da ação bônus usada para entrar em Fúria, pode se mover até metade do seu deslocamento.",
          detalhes: ["Regra opcional de Tasha's Cauldron of Everything."]
        }
      ],
      9: [
        {
          nome: "Crítico Brutal",
          descricao: "Ao causar acerto crítico com ataque corpo a corpo, rola 1 dado de dano adicional da arma.",
          detalhes: ["Aos níveis 13 e 17 de Bárbaro, rola 2 e 3 dados de dano adicionais da arma, respectivamente."]
        }
      ],
      11: [
        {
          nome: "Fúria Implacável",
          descricao: "Se cair a 0 PV durante a Fúria e não morrer na hora, pode fazer uma salvaguarda de Constituição (CD 10) para ficar com 1 PV em vez disso.",
          detalhes: ["Cada vez que usar depois da primeira, a CD aumenta em 5. A CD volta a 10 após descanso curto ou longo."]
        }
      ],
      13: [
        {
          nome: "Crítico Brutal (2 dados)",
          descricao: "Ao causar acerto crítico com ataque corpo a corpo, rola 2 dados de dano adicionais da arma.",
          detalhes: []
        }
      ],
      15: [
        {
          nome: "Fúria Persistente",
          descricao: "Sua Fúria dura até você decidir encerrá-la ou ficar inconsciente.",
          detalhes: ["Não termina mais por falta de ataque ou dano sofrido desde o último turno."]
        }
      ],
      17: [
        {
          nome: "Crítico Brutal (3 dados)",
          descricao: "Ao causar acerto crítico com ataque corpo a corpo, rola 3 dados de dano adicionais da arma.",
          detalhes: []
        }
      ],
      18: [
        {
          nome: "Poder Indomável",
          descricao: "Se o total de um teste de Força for menor que seu valor de Força, usa o valor de Força no lugar do total.",
          detalhes: []
        }
      ],
      20: [
        {
          nome: "Campeão Primal",
          descricao: "Força e Constituição aumentam em 4, até o máximo de 24.",
          detalhes: [
            "A ficha aplica esse aumento automaticamente aos atributos finais de Bárbaro 20."
          ]
        }
      ]
    },
    subclasses: [
      "barbaro-fera",
      "barbaro-magia-selvagem",
      "barbaro-arauto-tempestade",
      "barbaro-espinhos",
      "barbaro-berserker",
      "barbaro-fanatico",
      "barbaro-gigante",
      "barbaro-guardiao-ancestral",
      "barbaro-coracao-selvagem"
    ]
  },

  "bardo": {
    id: "bardo",
    nome: "Bardo",
    descricao: "Artista versátil que inspira aliados e usa magia por meio de talento, conhecimento e presença.",
    dadoVida: 8,
    atributoPrincipal: ["car"],
    salvaguardas: ["des", "car"],
    proficiencias: {
      armaduras: ["leve"],
      armas: ["simples", "besta-de-mao", "espada-longa", "rapieira", "espada-curta"],
      ferramentas: ["instrumentos-musicais"],
      periciasEscolha: { picks: 3, from: ["acrobacia","adestrarAnimais","arcanismo","atletismo","atuacao","enganacao","furtividade","historia","intimidacao","intuicao","investigacao","medicina","natureza","percepcao","persuasao","prestidigitacao","religiao","sobrevivencia"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) rapieira OU (b) espada longa OU (c) qualquer arma simples", armas: ["rapieira"] },
      { grupo: "B", descr: "(a) pacote do diplomata OU (b) pacote do artista", armas: [] },
      { grupo: "C", descr: "(a) alaúde OU (b) qualquer instrumento musical", armas: [] },
      { grupo: "D", descr: "Armadura de couro e adaga", armas: ["adaga"], armaduras: ["couro"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Inspiração Bárdica",
          descricao: "Concede dados de inspiração que aliados gastam em testes, ataques ou salvamentos.",
          detalhes: [
            "Usos: igual ao modificador de Carisma (mínimo 1) por descanso longo. A partir do nv 5 (Fonte de Inspiração), recupera todos os usos também em descanso curto.",
            "Dado de inspiração: d6 (nv 1–4), d8 (nv 5–9), d10 (nv 10–14), d12 (nv 15–20). Ação bônus, uma criatura a até 18 m que possa ouvir você; ela soma o dado a um teste, ataque ou salvaguarda nos próximos 10 minutos."
          ]
        },
        {
          nome: "Conjuração",
          descricao: "Conjura magias usando Carisma.",
          detalhes: []
        }
      ],
      2: [
        feature("Pau pra Toda Obra", "Adiciona metade do bônus de proficiência, arredondado para baixo, a testes de atributo em que ainda não some proficiência."),
        feature("Canção de Descanso (d6)", "Durante um descanso curto, aliados que gastem Dados de Vida recuperam 1d6 pontos de vida adicionais.")
      ],
      3: [
        {
          nome: "Expertise",
          descricao: "Escolhe duas perícias proficientes para dobrar o bônus de proficiência.",
          detalhes: ["No nv 10, escolhe mais duas perícias."]
        }
      ],
      5: [
        feature("Fonte de Inspiração", "Recupera a Inspiração Bárdica em descansos curtos ou longos."),
        feature("Inspiração Bárdica (d8)", "O dado de Inspiração Bárdica passa a ser d8.")
      ],
      6: [
        {
          nome: "Contra-Encantamento",
          descricao: "Usa uma ação para iniciar uma apresentação que concede a você e aliados a até 9 metros vantagem em salvaguardas contra Enfeitiçado ou Amedrontado até o fim do seu próximo turno.",
          detalhes: [
            "A apresentação termina antes se você ficar incapacitado, silenciado ou encerrá-la voluntariamente."
          ]
        }
      ],
      9: [
        {
          nome: "Canção de Descanso (d8)",
          descricao: "A Canção de Descanso usa d8 para aumentar a recuperação de aliados em descanso curto.",
          detalhes: []
        }
      ],
      10: [
        {
          nome: "Expertise",
          descricao: "Escolhe mais duas perícias proficientes para dobrar o bônus de proficiência.",
          detalhes: [
            "A ficha abre seletores de expertise para registrar as duas escolhas do nível 10."
          ]
        },
        feature("Inspiração Bárdica (d10)", "O dado de Inspiração Bárdica passa a ser d10."),
        {
          nome: "Segredos Mágicos",
          descricao: "Escolhe duas magias de qualquer classe para contar como magias de bardo.",
          detalhes: [
            "As magias escolhidas entram pelo seletor de fontes mágicas e contam no limite de magias conhecidas."
          ]
        }
      ],
      13: [feature("Canção de Descanso (d10)", "A Canção de Descanso usa d10 para aumentar a recuperação de aliados em descanso curto.")],
      14: [
        {
          nome: "Segredos Mágicos",
          descricao: "Escolhe duas magias de qualquer classe para contar como magias de bardo.",
          detalhes: ["As magias contam no limite de magias conhecidas. No nv 14, pode escolher magias de até 7º círculo."]
        }
      ],
      15: [feature("Inspiração Bárdica (d12)", "O dado de Inspiração Bárdica passa a ser d12.")],
      17: [feature("Canção de Descanso (d12)", "A Canção de Descanso usa d12 para aumentar a recuperação de aliados em descanso curto.")],
      18: [
        {
          nome: "Segredos Mágicos",
          descricao: "Escolhe duas magias de qualquer classe para contar como magias de bardo.",
          detalhes: ["As magias contam no limite de magias conhecidas. No nv 18, pode escolher magias de qualquer círculo."]
        }
      ],
      20: [
        {
          nome: "Inspiração Superior",
          descricao: "Ao rolar iniciativa sem usos de Inspiração Bárdica, recupera um uso.",
          detalhes: []
        }
      ]
    },
    subclasses: [
      "bardo-bravura",
      "bardo-criacao",
      "bardo-eloquencia",
      "bardo-espadas",
      "bardo-conhecimento",
      "bardo-glamour",
      "bardo-espiritos",
      "bardo-sussurros"
    ]
  },

  "bruxo": {
    id: "bruxo",
    nome: "Bruxo",
    descricao: "Conjurador que recebe poder de um patrono sobrenatural em troca de um pacto.",
    dadoVida: 8,
    atributoPrincipal: ["car"],
    salvaguardas: ["sab", "car"],
    proficiencias: {
      armaduras: ["leve"],
      armas: ["simples"],
      ferramentas: [],
      periciasEscolha: { picks: 2, from: ["arcanismo","enganacao","historia","intimidacao","investigacao","natureza","religiao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) besta leve e 20 virotes OU (b) qualquer arma simples", armas: ["besta-leve"] },
      { grupo: "B", descr: "(a) bolsa de componentes OU (b) foco arcano", armas: [] },
      { grupo: "C", descr: "(a) pacote do erudito OU (b) pacote do masmorrista", armas: [] },
      { grupo: "D", descr: "Armadura de couro, qualquer arma simples e duas adagas", armaduras: ["couro"], armas: ["clava","adaga","adaga"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Patrono Sobrenatural",
          descricao: "Recebe poderes do patrono sobrenatural escolhido.",
          detalhes: [
            "As habilidades variam conforme o patrono."
          ]
        },
        {
          nome: "Magia de Pacto",
          descricao: "Usa espaços de pacto que se recuperam em descanso curto.",
          detalhes: [
            "O número de espaços e o nível deles aumentam com o nível."
          ]
        }
      ],
      2: [
        {
          nome: "Invocações Místicas",
          descricao: "Aprende invocações que refinam a magia de pacto, a Rajada Mística ou outras capacidades sobrenaturais.",
          detalhes: [
            "Começa com 2 invocações no nível 2 e aprende mais conforme avança como bruxo."
          ]
        }
      ],
      3: [
        {
          nome: "Dádiva do Pacto",
          descricao: "Recebe uma dádiva do patrono, como Corrente, Lâmina, Tomo ou Talismã.",
          detalhes: [
            "A dádiva pode liberar pré-requisitos de invocações específicas."
          ]
        }
      ],
      11: [
        {
          nome: "Arcano Místico (6º círculo)",
          descricao: "Escolhe uma magia de bruxo de 6º círculo para conjurar uma vez por descanso longo."
        }
      ],
      13: [
        {
          nome: "Arcano Místico (7º círculo)",
          descricao: "Escolhe uma magia de bruxo de 7º círculo para conjurar uma vez por descanso longo."
        }
      ],
      15: [
        {
          nome: "Arcano Místico (8º círculo)",
          descricao: "Escolhe uma magia de bruxo de 8º círculo para conjurar uma vez por descanso longo."
        }
      ],
      17: [
        {
          nome: "Arcano Místico (9º círculo)",
          descricao: "Escolhe uma magia de bruxo de 9º círculo para conjurar uma vez por descanso longo."
        }
      ],
      20: [
        {
          nome: "Mestre Sobrenatural",
          descricao: "Pode suplicar ao patrono por 1 minuto para recuperar todos os espaços de Magia de Pacto gastos.",
          detalhes: [
            "Após usar esse recurso, só pode usá-lo novamente depois de um descanso longo."
          ]
        }
      ]
    },
    subclasses: [
      "bruxo-arquifada",
      "bruxo-lamina-maldita",
      "bruxo-celestial",
      "bruxo-genio",
      "bruxo-grande-antigo",
      "bruxo-imperecivel",
      "bruxo-infernal",
      "bruxo-abismal",
      "bruxo-morto-vivo"
    ]
  },

  "clerigo": {
    id: "clerigo",
    nome: "Clérigo",
    descricao: "Servo divino que canaliza o poder de sua divindade para curar, proteger e punir.",
    dadoVida: 8,
    atributoPrincipal: ["sab"],
    salvaguardas: ["sab", "car"],
    proficiencias: {
      armaduras: ["leve", "media", "escudo"],
      armas: ["simples"],
      ferramentas: [],
      periciasEscolha: { picks: 2, from: ["historia","intuicao","medicina","persuasao","religiao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) maça OU (b) martelo de guerra (se proficiente)", armas: ["maca"] },
      { grupo: "B", descr: "(a) armadura de escamas OU (b) armadura de couro OU (c) cota de malha (se proficiente)", armaduras: ["couro"] },
      { grupo: "C", descr: "(a) besta leve e 20 virotes OU (b) qualquer arma simples", armas: ["besta-leve"] },
      { grupo: "D", descr: "(a) pacote do sacerdote OU (b) pacote do explorador", armas: [] },
      { grupo: "E", descr: "Escudo e símbolo sagrado", armaduras: ["escudo"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Conjuração",
          descricao: "Prepara magias usando Sabedoria.",
          detalhes: []
        },
        {
          nome: "Domínio Divino",
          descricao: "Recebe as habilidades iniciais do domínio escolhido.",
          detalhes: [
            "O domínio também concede magias e, em alguns casos, proficiências adicionais."
          ]
        }
      ],
      2: [
        {
          nome: "Canalizar Divindade",
          descricao: "Canaliza poder divino para ativar efeitos do domínio.",
          detalhes: [
            "Usos: 1 por descanso (nv 2), 2 (nv 6), 3 (nv 18). Recupera todos os usos em descanso curto ou longo.",
            "Também pode usar Expulsar Mortos-Vivos (ver item 2).",
            "Os efeitos dependem do domínio escolhido."
          ]
        },
        {
          nome: "Expulsar Mortos-Vivos",
          descricao: "Usa Canalizar Divindade para expulsar mortos-vivos.",
          detalhes: [
            "Cada morto-vivo a até 9 m que possa ver ou ouvir você faz uma salvaguarda de Sabedoria contra sua CD de magia; se falhar, fica expulso por 1 minuto ou até sofrer dano.",
            "Criatura expulsa deve gastar os turnos tentando se afastar de você e não pode usar reações."
          ]
        }
      ],
      5: [feature("Destruir Mortos-Vivos (ND 1/2)", "Destrói mortos-vivos de ND 1/2 ou menor que falham contra Expulsar Mortos-Vivos.")],
      6: [feature("Canalizar Divindade (2/rest)", "Pode usar Canalizar Divindade 2 vezes entre descansos.")],
      8: [feature("Destruir Mortos-Vivos (ND 1)", "Destrói mortos-vivos de ND 1 ou menor que falham contra Expulsar Mortos-Vivos.")],
      11: [feature("Destruir Mortos-Vivos (ND 2)", "Destrói mortos-vivos de ND 2 ou menor que falham contra Expulsar Mortos-Vivos.")],
      14: [feature("Destruir Mortos-Vivos (ND 3)", "Destrói mortos-vivos de ND 3 ou menor que falham contra Expulsar Mortos-Vivos.")],
      17: [feature("Destruir Mortos-Vivos (ND 4)", "Destrói mortos-vivos de ND 4 ou menor que falham contra Expulsar Mortos-Vivos.")],
      18: [feature("Canalizar Divindade (3/rest)", "Pode usar Canalizar Divindade 3 vezes entre descansos.")],
      10: [
        {
          nome: "Intervenção Divina",
          descricao: "Pode pedir auxílio direto à divindade; o sucesso depende de uma rolagem percentual.",
          detalhes: [
            "Após funcionar, o recurso fica indisponível por 7 dias; se falhar, pode tentar novamente após descanso longo."
          ]
        }
      ],
      20: [
        {
          nome: "Intervenção Divina Aprimorada",
          descricao: "Sua Intervenção Divina passa a ter sucesso automaticamente.",
          detalhes: []
        }
      ]
    },
    subclasses: [
      "clerigo-arcano",
      "clerigo-enganacao",
      "clerigo-forja",
      "clerigo-guerra",
      "clerigo-luz",
      "clerigo-morte",
      "clerigo-natureza",
      "clerigo-ordem",
      "clerigo-paz",
      "clerigo-sepultura",
      "clerigo-tempestade",
      "clerigo-vida",
      "clerigo-conhecimento",
      "clerigo-crepusculo"
    ]
  },

  "druida": {
    id: "druida",
    nome: "Druida",
    descricao: "Guardião da natureza que manipula forças primordiais e pode assumir formas animais.",
    dadoVida: 8,
    atributoPrincipal: ["sab"],
    salvaguardas: ["int", "sab"],
    proficiencias: {
      armaduras: ["leve", "media", "escudo"],
      restricoes: ["Druidas não usam armaduras/escudos de metal por tradição."],
      armas: ["clava","adaga","dardo","azagaia","maca","bordao","cimitarra","foice","funda","lanca"],
      ferramentas: ["kit-de-herborismo"],
      periciasEscolha: { picks: 2, from: ["arcanismo","adestrarAnimais","intuicao","medicina","natureza","percepcao","religiao","sobrevivencia"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) escudo de madeira OU (b) qualquer arma simples", armaduras: ["escudo"], armas: [] },
      { grupo: "B", descr: "(a) cimitarra OU (b) qualquer arma simples corpo-a-corpo", armas: ["cimitarra"] },
      { grupo: "C", descr: "Armadura de couro, pacote do explorador e foco druídico", armaduras: ["couro"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Druídico",
          descricao: "Aprende o idioma secreto dos druidas.",
          detalhes: []
        },
        {
          nome: "Conjuração",
          descricao: "Prepara magias usando Sabedoria.",
          detalhes: []
        }
      ],
      2: [
        {
          nome: "Forma Selvagem"
        }
      ],
      4: [
        { nome: "Aprimoramento de Forma Selvagem" }
      ],
      8: [
        {
          nome: "Aprimoramento de Forma Selvagem",
          descricao: "Forma Selvagem passa a aceitar animais de ND 1 sem limitações de deslocamento.",
          detalhes: [
            "O fluxo de ASI/talento do nível 8 permanece no seletor estruturado."
          ]
        }
      ],
      18: [
        { nome: "Corpo Atemporal" },
        { nome: "Magias de Besta" }
      ],
      20: [
        { nome: "Arquidruida" }
      ]
    },
    subclasses: [
      "druida-lua",
      "druida-terra",
      "druida-estrelas",
      "druida-fogo-selvagem",
      "druida-pastor",
      "druida-esporos",
      "druida-sonhos"
    ]
  },

  "feiticeiro": {
    id: "feiticeiro",
    nome: "Feiticeiro",
    descricao: "Conjurador cujo poder mágico é inato e flui do sangue, destino ou transformação.",
    dadoVida: 6,
    atributoPrincipal: ["car"],
    salvaguardas: ["con", "car"],
    proficiencias: {
      armaduras: [],
      armas: ["adaga","dardo","funda","bordao","besta-leve"],
      ferramentas: [],
      periciasEscolha: { picks: 2, from: ["arcanismo","enganacao","intuicao","intimidacao","persuasao","religiao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) besta leve e 20 virotes OU (b) qualquer arma simples", armas: ["besta-leve"] },
      { grupo: "B", descr: "(a) bolsa de componentes OU (b) foco arcano", armas: [] },
      { grupo: "C", descr: "(a) pacote do masmorrista OU (b) pacote do explorador", armas: [] },
      { grupo: "D", descr: "Duas adagas", armas: ["adaga","adaga"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Conjuração",
          descricao: "Conjura magias usando Carisma.",
          detalhes: []
        },
        {
          nome: "Origem Feiticeira",
          descricao: "Recebe os traços iniciais da linhagem ou manifestação mágica escolhida.",
          detalhes: []
        }
      ],
      2: [
        {
          nome: "Fonte de Magia",
          descricao: "Ganha pontos de feitiçaria para alimentar Metamagia e outros efeitos.",
          detalhes: [
            "Pontos de feitiçaria: igual ao seu nível de feiticeiro; recupera em descanso longo."
          ]
        }
      ],
      20: [
        {
          nome: "Restauração Feiticeira",
          descricao: "Recupera 4 pontos de feitiçaria ao terminar um descanso curto.",
          detalhes: []
        }
      ]
    },
    subclasses: [
      "feiticeiro-alma-favorecida",
      "feiticeiro-alma-mecanica",
      "feiticeiro-tempestade",
      "feiticeiro-sombras",
      "feiticeiro-lunar",
      "feiticeiro-draconico",
      "feiticeiro-magia-selvagem",
      "feiticeiro-mente-aberrante"
    ]
  },

  "guerreiro": {
    id: "guerreiro",
    nome: "Guerreiro",
    descricao: "Especialista marcial flexível, treinado para dominar armas, armaduras e táticas.",
    dadoVida: 10,
    atributoPrincipal: ["for", "des"],
    salvaguardas: ["for", "con"],
    proficiencias: {
      armaduras: ["leve", "media", "pesada", "escudo"],
      armas: ["simples", "marcial"],
      ferramentas: [],
      periciasEscolha: { picks: 2, from: ["acrobacia","adestrarAnimais","atletismo","historia","intuicao","intimidacao","percepcao","sobrevivencia"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) cota de malha OU (b) couro, arco longo e 20 flechas", armaduras: ["cota-de-malha"], armas: ["arco-longo"] },
      { grupo: "B", descr: "(a) arma marcial e escudo OU (b) duas armas marciais", armas: ["espada-longa"], armaduras: ["escudo"] },
      { grupo: "C", descr: "(a) besta leve e 20 virotes OU (b) duas machadinhas", armas: ["besta-leve"] },
      { grupo: "D", descr: "(a) pacote do explorador OU (b) pacote do masmorrista", armas: [] }
    ],
    escolhas: {
      estilosLuta: ["arquearia","luta-as-cegas","defesa","duelismo","armas-grandes","interceptacao","protecao","armas-arremesso","duas-armas","combate-desarmado","tecnica-superior","guerreiro-abencoado","guerreiro-druidico"],
      talentosSugestao: ["agarrador"]
    },
    features: {
      1: [
        {
          nome: "Estilo de Luta",
          descricao: "Escolha um estilo de combate com bônus específicos.",
          detalhes: []
        },
        {
          nome: "Retomar Fôlego",
          descricao: "Como ação bônus no seu turno, recupera PV iguais a 1d10 + seu nível de Guerreiro.",
          detalhes: ["Usos: 1. Recupera o uso ao terminar um descanso curto ou longo."]
        }
      ],
      2: [
        {
          nome: "Surto de Ação",
          descricao: "No seu turno, pode realizar uma ação adicional além da sua ação normal e possível ação bônus.",
          detalhes: ["Usos: 1. Recupera o uso ao terminar um descanso curto ou longo.", "No nv 17, passa a 2 usos por descanso (só 1 por turno)."]
        }
      ],
      5: [EXTRA_ATTACK_LEVEL_5],
      11: [{ nome: "Ataque Extra (2)", descricao: "Pode atacar três vezes ao usar a ação de Ataque.", detalhes: [] }],
      9: [
        {
          nome: "Indomável",
          descricao: "Pode repetir um teste de resistência fracassado e deve usar o novo resultado.",
          detalhes: ["Usos: 1 no nv 9, 2 no nv 13, 3 no nv 17. Recupera os usos ao terminar um descanso longo."]
        }
      ],
      13: [{ nome: "Indomável (2 usos)", descricao: "Pode repetir um teste de resistência fracassado e deve usar o novo resultado.", detalhes: ["Usos: 2. Recupera os usos ao terminar um descanso longo."] }],
      17: [
        { nome: "Surto de Ação (2 usos)", descricao: "No seu turno, pode realizar uma ação adicional além da sua ação normal e possível ação bônus.", detalhes: ["Usos: 2 por descanso curto ou longo; só pode usar 1 por turno.", "Indomável passa a 3 usos neste nível."] },
        { nome: "Indomável (3 usos)", descricao: "Pode repetir um teste de resistência fracassado e deve usar o novo resultado.", detalhes: ["Usos: 3. Recupera os usos ao terminar um descanso longo."] }
      ],
      20: [
        {
          nome: "Ataque Extra (3)",
          descricao: "Pode atacar quatro vezes ao usar a ação de Ataque.",
          detalhes: []
        }
      ]
    },
  subclasses: [
      "guerreiro-arqueiro-arcano",
      "guerreiro-campeao",
      "guerreiro-cavaleiro",
      "guerreiro-cavaleiro-arcano",
      "guerreiro-cavaleiro-do-eco",
      "guerreiro-cavaleiro-runico",
      "guerreiro-guerreiro-psiquico",
      "guerreiro-mestre-de-batalha",
      "guerreiro-porta-estandarte",
      "guerreiro-samurai"
    ]
  },

  "ladino": {
    id: "ladino",
    nome: "Ladino",
    descricao: "Especialista em precisão, furtividade e truques, brilhando fora e dentro de combate.",
    dadoVida: 8,
    atributoPrincipal: ["des"],
    salvaguardas: ["des", "int"],
    proficiencias: {
      armaduras: ["leve"],
      armas: ["simples", "besta-de-mao", "espada-longa", "rapieira", "espada-curta"],
      ferramentas: ["ferramentas-de-ladrao"],
      periciasEscolha: { picks: 4, from: ["acrobacia","atletismo","atuacao","enganacao","furtividade","intimidacao","intuicao","investigacao","percepcao","persuasao","prestidigitacao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) rapieira OU (b) espada curta", armas: ["rapieira"] },
      { grupo: "B", descr: "(a) arco curto e 20 flechas OU (b) espada curta", armas: ["arco-curto"] },
      { grupo: "C", descr: "(a) pacote do assaltante OU (b) pacote do masmorrista OU (c) pacote do explorador", armas: [] },
      { grupo: "D", descr: "Armadura de couro, duas adagas e ferramentas de ladrão", armaduras: ["couro"], armas: ["adaga","adaga"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Ataque Furtivo",
          descricao: "Ganha dano extra quando acerta um ataque que cumpre os requisitos de ataque furtivo.",
          detalhes: ["O dano extra aumenta com o nível."]
        },
        {
          nome: "Especialização",
          descricao: "Escolhe duas proficiências para dobrar o bônus de proficiência.",
          detalhes: []
        },
        {
          nome: "Gíria de Ladrão",
          descricao: "Aprende o código secreto usado entre ladinos.",
          detalhes: []
        }
      ],
      2: [
        {
          nome: "Ação Ardilosa",
          descricao: "Como ação bônus, pode usar Correr, Desengajar ou Esconder.",
          detalhes: []
        }
      ],
      5: [feature("Esquiva Sobrenatural", "Com sua reação, reduz à metade o dano de um ataque que pode ver.")],
      7: [
        {
          nome: "Evasão",
          descricao: "Em efeitos que permitem salvaguarda de Destreza para sofrer metade do dano, não sofre dano em sucesso e sofre apenas metade em falha.",
          detalhes: []
        }
      ],
      20: [
        {
          nome: "Golpe de Sorte",
          descricao: "Transforma um ataque falho em acerto ou trata um teste de atributo falho como 20.",
          detalhes: [
            "Recupera o uso em descanso curto ou longo."
          ]
        }
      ]
    },
    subclasses: [
      "ladino-assassino",
      "ladino-batedor",
      "ladino-duelista",
      "ladino-faca-alma",
      "ladino-fantasma",
      "ladino-inquiridor",
      "ladino-ladrao",
      "ladino-mentor",
      "ladino-trapaceiro-arcano"
    ]
  },

  "mago": {
    id: "mago",
    nome: "Mago",
    descricao: "Estudioso da magia arcana que domina feitiços por pesquisa, preparo e disciplina.",
    dadoVida: 6,
    atributoPrincipal: ["int"],
    salvaguardas: ["int", "sab"],
    proficiencias: {
      armaduras: [],
      armas: ["adaga","dardo","funda","bordao","besta-leve"],
      ferramentas: [],
      periciasEscolha: { picks: 2, from: ["arcanismo","historia","intuicao","investigacao","medicina","religiao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) cajado OU (b) adaga", armas: ["bordao"] },
      { grupo: "B", descr: "(a) bolsa de componentes OU (b) foco arcano", armas: [] },
      { grupo: "C", descr: "(a) pacote do erudito OU (b) pacote do explorador", armas: [] },
      { grupo: "D", descr: "Livro de magias", armas: [] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Recuperação Arcana",
          descricao: "Permite recuperar alguns espaços de magia após um descanso curto.",
          detalhes: [
            "Usos: 1 vez por dia após um descanso curto."
          ]
        },
        {
          nome: "Conjuração",
          descricao: "Prepara magias usando Inteligência.",
          detalhes: []
        }
      ],
      20: [
        {
          nome: "Magias Assinatura",
          descricao: "Escolhe duas magias de 3º círculo do grimório; elas ficam sempre preparadas e podem ser conjuradas uma vez sem gastar espaço por descanso curto ou longo.",
          detalhes: [
            "A ficha abre seletores dedicados para registrar essas duas magias e enviá-las ao bloco de magia/PDF."
          ]
        }
      ]
    },
    subclasses: [
      "mago-cronurgista",
      "mago-abjuracao",
      "mago-adivinhacao",
      "mago-conjuracao",
      "mago-evocacao",
      "mago-ilusao",
      "mago-necromancia",
      "mago-transmutacao",
      "mago-encantamento",
      "mago-graviturgista",
      "mago-lamina-cantante",
      "mago-guerra",
      "mago-escribas"
    ]
  },

  "monge": {
    id: "monge",
    nome: "Monge",
    descricao: "Lutador disciplinado que usa ki, mobilidade e técnica para superar inimigos.",
    dadoVida: 8,
    atributoPrincipal: ["des", "sab"],
    salvaguardas: ["for", "des"],
    proficiencias: {
      armaduras: [],
      armas: ["simples", "espada-curta"],
      ferramentas: ["ferramenta-de-artesao-ou-instrumento"],
      periciasEscolha: { picks: 2, from: ["acrobacia","atletismo","furtividade","historia","intuicao","religiao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) espada curta OU (b) qualquer arma simples", armas: ["espada-curta"] },
      { grupo: "B", descr: "(a) pacote do masmorrista OU (b) pacote do explorador", armas: [] },
      { grupo: "C", descr: "10 dardos", armas: ["dardo","dardo","dardo","dardo","dardo","dardo","dardo","dardo","dardo","dardo"] }
    ],
    escolhas: { estilosLuta: [], talentosSugestao: [] },
    features: {
      1: [
        {
          nome: "Defesa sem Armadura",
          descricao: "Sem armadura e sem escudo, sua CA = 10 + mod. DES + mod. SAB.",
          detalhes: []
        },
        {
          nome: "Artes Marciais",
          descricao: "Sem armadura nem escudo, desarmado ou só com armas de monge (espadas curtas e armas simples corpo a corpo sem as propriedades duas mãos/pesada): pode usar DES em vez de FOR no ataque e no dano de golpes desarmados e armas de monge; pode rolar o dado de Artes Marciais no lugar do dano normal (1d4 nos nv 1-4, 1d6 nos nv 5-10, 1d8 nos nv 11-16, 1d10 nos nv 17-20); ao usar a ação Atacar com golpe desarmado ou arma de monge, pode fazer 1 golpe desarmado como ação bônus (sem custo de ki).",
          detalhes: []
        }
      ],
      2: [
        {
          nome: "Ki",
          descricao: "Pontos de ki = nível de Monge. Recupera todos ao terminar um descanso curto ou longo, desde que passe pelo menos 30 minutos do descanso meditando. CD de ki = 8 + bônus de proficiência + mod. SAB.",
          detalhes: [
            "Rajada de Golpes: logo após a ação Atacar, gaste 1 ki para fazer 2 golpes desarmados como ação bônus.",
            "Defesa Paciente: gaste 1 ki para usar a ação Esquivar como ação bônus.",
            "Passo do Vento: gaste 1 ki para usar Desengajar ou Disparar como ação bônus; a distância de salto dobra neste turno."
          ]
        },
        {
          nome: "Movimento sem Armadura",
          descricao: "Sem armadura e sem escudo, seu deslocamento aumenta em +3 m (nv 2), +4,5 m (nv 6), +6 m (nv 10), +7,5 m (nv 14) e +9 m (nv 18).",
          detalhes: []
        }
      ],
      3: [
        feature("Aparar Projéteis", "Reação ao ser atingido por ataque com arma à distância: reduz o dano em 1d10 + mod. DES + nível de Monge.", ["Se reduzir o dano a 0, pode pegar o projétil (pequeno, 1 mão livre) e gastar 1 ki para fazer um ataque à distância com ele como parte da mesma reação: proficiente, conta como arma de monge, alcance 6/18 m."]),
      ],
      4: [feature("Queda Lenta", "Reação ao cair: reduz o dano de queda em 5 × nível de Monge.")],
      5: [
        EXTRA_ATTACK_LEVEL_5,
        feature("Golpe Atordoante", "Ao acertar um ataque corpo a corpo com arma (inclui golpe desarmado), pode gastar 1 ponto de Ki: o alvo faz salvaguarda de Constituição contra sua CD de ki (8 + proficiência + SAB) ou fica Atordoado até o fim do seu próximo turno.")
      ],
      6: [
        {
          nome: "Golpes Potencializados por Ki",
          descricao: "Seus ataques desarmados contam como mágicos para superar resistência e imunidade a ataques e danos não mágicos.",
          detalhes: []
        }
      ],
      7: [
        {
          nome: "Evasão",
          descricao: "Em efeitos que permitem salvaguarda de Destreza para sofrer metade do dano, não sofre dano em sucesso e sofre apenas metade em falha.",
          detalhes: []
        },
        {
          nome: "Mente Tranquila",
          descricao: "Pode usar uma ação para encerrar em si um efeito que esteja causando Enfeitiçado ou Amedrontado.",
          detalhes: []
        }
      ],
      9: [
        {
          nome: "Movimento sem Armadura Aprimorado",
          descricao: "Enquanto se move no seu turno, pode atravessar superfícies verticais e líquidos sem cair durante o movimento.",
          detalhes: []
        }
      ],
      10: [
        {
          nome: "Pureza do Corpo",
          descricao: "Seu domínio do ki o torna imune a doenças e venenos.",
          detalhes: []
        }
      ],
      13: [feature("Língua do Sol e da Lua", "Entende todos os idiomas falados; qualquer criatura que entenda um idioma entende você.")],
      14: [feature("Alma de Diamante", "Ganha proficiência em todas as salvaguardas.", ["Ao falhar em uma salvaguarda, pode gastar 1 ki para rolar de novo e usar o segundo resultado."])],
      15: [feature("Corpo Atemporal", "Não sofre fragilidade da velhice nem pode ser envelhecido magicamente (ainda morre de velhice); não precisa de comida nem água.")],
      18: [feature("Corpo Vazio", "Ação + 4 ki: fica invisível por 1 minuto e ganha resistência a todo dano, exceto dano de energia (force).", ["Ou gaste 8 ki para conjurar Projeção Astral sem componentes materiais, sem levar outras criaturas."])],
      20: [
        {
          nome: "Eu Perfeito",
          descricao: "Ao rolar iniciativa sem pontos de Ki, recupera 4 pontos de Ki.",
          detalhes: []
        }
      ]
    },
    subclasses: [
      "monge-alma-solar",
      "monge-forma-astral",
      "monge-misericordia",
      "monge-morte-ampla",
      "monge-palma-aberta",
      "monge-sombras",
      "monge-dragao",
      "monge-kensei",
      "monge-mestre-bebado",
      "monge-quatro-elementos"
    ]
  },

  "paladino": {
    id: "paladino",
    nome: "Paladino",
    descricao: "Guerreiro sagrado guiado por um juramento, capaz de proteger aliados e punir o mal.",
    dadoVida: 10,
    atributoPrincipal: ["for", "car"],
    salvaguardas: ["sab", "car"],
    proficiencias: {
      armaduras: ["leve", "media", "pesada", "escudo"],
      armas: ["simples", "marcial"],
      ferramentas: [],
      periciasEscolha: { picks: 2, from: ["atletismo","intuicao","intimidacao","medicina","persuasao","religiao"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) arma marcial e escudo OU (b) duas armas marciais", armas: ["espada-longa"], armaduras: ["escudo"] },
      { grupo: "B", descr: "(a) cinco azagaias OU (b) qualquer arma simples corpo-a-corpo", armas: ["azagaia","azagaia","azagaia","azagaia","azagaia"] },
      { grupo: "C", descr: "(a) pacote do sacerdote OU (b) pacote do explorador", armas: [] },
      { grupo: "D", descr: "Cota de malha e símbolo sagrado", armaduras: ["cota-de-malha"] }
    ],
    escolhas: {
      estilosLuta: ["defesa","duelismo","armas-grandes","protecao"],
      talentosSugestao: []
    },
    features: {
      1: [
        {
          nome: "Sentido Divino",
          descricao: "Detecta celestiais, corruptores e mortos-vivos, além de locais consagrados ou profanados.",
          detalhes: []
        },
        {
          nome: "Cura pelas Mãos",
          descricao: "Possui uma reserva de cura para restaurar pontos de vida.",
          detalhes: [
            "Reserva de cura: nível de paladino × 5; recupera em descanso longo."
          ]
        }
      ],
      2: [
        {
          nome: "Conjuração",
          descricao: "Prepara magias usando Carisma.",
          detalhes: []
        },
        {
          nome: "Estilo de Luta",
          descricao: "Escolha um estilo de combate com bônus específicos.",
          detalhes: []
        },
        {
          nome: "Golpe Divino",
          descricao: "Pode gastar espaços de magia para causar dano radiante extra ao acertar com arma corpo a corpo.",
          detalhes: []
        }
      ],
      3: [
        {
          nome: "Saúde Divina",
          descricao: "Torna-se imune a doenças.",
          detalhes: []
        },
        {
          nome: "Juramento",
          descricao: "O juramento define suas habilidades e magias adicionais.",
          detalhes: ["Efeitos específicos dependem do juramento escolhido."]
        }
      ],
      5: [EXTRA_ATTACK_LEVEL_5],
      6: [
        {
          nome: "Aura de Proteção",
          descricao: "Você e criaturas aliadas a até 3 metros somam seu modificador de Carisma, no mínimo +1, às salvaguardas enquanto você estiver consciente.",
          detalhes: [
            "O alcance da aura aumenta para 9 metros no nível 18."
          ]
        }
      ],
      10: [
        {
          nome: "Aura de Coragem",
          descricao: "Você e criaturas aliadas próximas não podem ficar amedrontados enquanto você estiver consciente.",
          detalhes: []
        }
      ],
      20: [
        {
          nome: "Característica de Juramento",
          descricao: "Recebe a característica final do juramento sagrado escolhido.",
          detalhes: [
            "A ficha puxa o efeito concreto da subclasse de Paladino selecionada."
          ]
        }
      ]
    },
    subclasses: [
      "paladino-conquista",
      "paladino-coroa",
      "paladino-devocao",
      "paladino-gloria",
      "paladino-redencao",
      "paladino-vinganca",
      "paladino-ancioes",
      "paladino-vigilantes",
      "paladino-quebrador-de-juramento"
    ]
  },

  "patrulheiro": {
    id: "patrulheiro",
    nome: "Patrulheiro",
    descricao: "Caçador e explorador perito em sobrevivência, rastreamento e combate contra ameaças.",
    dadoVida: 10,
    atributoPrincipal: ["des", "sab"],
    salvaguardas: ["for", "des"],
    proficiencias: {
      armaduras: ["leve", "media", "escudo"],
      armas: ["simples", "marcial"],
      ferramentas: [],
      periciasEscolha: { picks: 3, from: ["adestrarAnimais","atletismo","furtividade","intuicao","investigacao","natureza","percepcao","sobrevivencia"] }
    },
    equipamentoInicial: [
      { grupo: "A", descr: "(a) cota de malha OU (b) couro, arco longo e 20 flechas", armaduras: ["couro"], armas: ["arco-longo"] },
      { grupo: "B", descr: "(a) duas espadas curtas OU (b) duas armas simples corpo-a-corpo", armas: ["espada-curta","espada-curta"] },
      { grupo: "C", descr: "(a) pacote do masmorrista OU (b) pacote do explorador", armas: [] }
    ],
    escolhas: {
      estilosLuta: ["arquearia","defesa","duelismo","duas-armas"],
      talentosSugestao: []
    },
    features: {
      1: [
        {
          nome: "Inimigo Favorito",
          descricao: "Especializa-se em rastrear e lidar com certos tipos de inimigos.",
          detalhes: []
        },
        {
          nome: "Explorador Nato",
          descricao: "Seu treinamento favorece deslocamento, navegação e sobrevivência em terrenos familiares.",
          detalhes: [
            "Escolha um terreno favorito no nível 1; escolha terrenos adicionais nos níveis 6 e 10.",
            "Em terreno favorito, recebe benefícios de viagem, navegação, rastreamento, furtividade solitária e coleta de alimento."
          ]
        }
      ],
      2: [
        {
          nome: "Conjuração",
          descricao: "Conjura magias limitadas usando Sabedoria.",
          detalhes: []
        },
        {
          nome: "Estilo de Luta",
          descricao: "Escolha um estilo de combate com bônus específicos.",
          detalhes: []
        }
      ],
      5: [EXTRA_ATTACK_LEVEL_5],
      8: [
        {
          nome: "Passo da Terra",
          descricao: "Mover-se através de terreno difícil não mágico não custa movimento adicional.",
          detalhes: [
            "Também pode atravessar vegetação não mágica sem ser atrasado e sem sofrer dano dela.",
            "Tem vantagem em salvaguardas contra plantas criadas ou manipuladas magicamente para impedir movimento.",
            "O fluxo de ASI/talento do nível 8 permanece no seletor estruturado."
          ]
        }
      ],
      10: [
        {
          nome: "Esconder-se à Vista de Todos",
          descricao: "Pode preparar camuflagem natural para se esconder melhor quando permanece imóvel.",
          detalhes: [
            "Explorador Nato também ganha o terceiro terreno favorito no nível 10 por seletor estruturado."
          ]
        }
      ],
      20: [
        {
          nome: "Algoz de Inimigos",
          descricao: "Uma vez em cada turno, pode somar Sabedoria ao ataque ou dano contra um inimigo favorito.",
          detalhes: []
        }
      ]
    },
    subclasses: [
      "patrulheiro-andarilho-horizonte",
      "patrulheiro-andarilho-feerico",
      "patrulheiro-cacador",
      "patrulheiro-exterminador",
      "patrulheiro-enxame",
      "patrulheiro-dracos",
      "patrulheiro-mestre-feras",
      "patrulheiro-perseguidor"
    ]
  }
};
