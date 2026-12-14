export const SUBCLASSES = {
// ===== ARTIFICE =====
  "artifice-alquimista": {
    id: "artifice-alquimista",
    classeBase: "artifice",
    nome: "Alquimista",
    fonte: "ERftLW",
    nivel: 3,
    descricao: "Especialista em poções e misturas mágicas.",
    features: {
      3: [
        { nome: "Elixir Experimental", descricao: "Cria poções com efeitos aleatórios." }
      ],
      5: [
        {
          nome: "Alquimia Aprimorada",
          descricao: "Ao conjurar uma magia usando suprimentos de alquimista como foco, soma seu modificador de Inteligência, mínimo +1, a uma rolagem de cura ou de dano de ácido, fogo, necrótico ou veneno da magia."
        }
      ],
      9: [
        { nome: "Reagentes Restauradores", descricao: "Remove condições e cura aliados." }
      ],
      15: [
        { nome: "Mestre Alquimista", descricao: "Resistência a dano e efeitos aprimorados." }
      ]
    }
  },
  "artifice-armeiro": {
    id: "artifice-armeiro",
    classeBase: "artifice",
    nome: "Armeiro",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Cria armaduras mágicas poderosas.",
    features: {
      3: [
        { nome: "Armadura Arcana", descricao: "Transforma armadura em foco mágico." },
        { nome: "Modelo de Armadura", descricao: "Escolhe entre proteção ou infiltração." }
      ],
      5: [
        { nome: "Ataque Extra", descricao: "Pode atacar duas vezes, em vez de uma, sempre que usa a ação Atacar no seu turno." }
      ],
      9: [
        { nome: "Modificações de Armadura", descricao: "Adiciona melhorias mágicas." }
      ],
      15: [
        { nome: "Armadura Perfeita", descricao: "Maximiza defesa e utilidade." }
      ]
    }
  },
  "artifice-artilheiro": {
    id: "artifice-artilheiro",
    classeBase: "artifice",
    nome: "Artilheiro",
    fonte: "ERftLW",
    nivel: 3,
    descricao: "Especialista em armas mágicas e explosivos.",
    features: {
      3: [
        {
          nome: "Canhão Arcano",
          descricao: "Com uma ação e usando ferramentas de entalhador ou de ferreiro, cria um canhão Pequeno ou Miúdo em um espaço desocupado sobre uma superfície horizontal a até 1,5 m; só pode manter um por vez. Após descanso longo, pode criar outro sem gastar espaço; antes disso, pode gastar um espaço de magia de 1º círculo ou superior para recriá-lo. O canhão tem CA 18, PV 5 × seu nível de Artífice, é imune a dano de veneno e psíquico e a todas as condições; para testes de atributo e salvaguardas, seus valores de atributo são 10. Remendo restaura 2d6 PV. Some com 0 PV ou depois de 1 hora; pode dispensá-lo com uma ação. Como ação bônus, ativa um canhão a até 18 m; ele produz o efeito da forma escolhida e, se tiver pernas, pode se mover 4,5 m após a ativação."
        }
      ],
      5: [
        {
          nome: "Arma Arcana",
          descricao: "Transforma um bastão, cajado ou varinha em foco arcano; ao conjurar uma magia de Artífice por ele, rola 1d8 e soma o resultado a uma rolagem de dano da magia."
        }
      ],
      9: [
        {
          nome: "Canhão Explosivo",
          descricao: "Todas as rolagens de dano do canhão recebem +1d8. Como ação, pode detonar o canhão a até 18 m, destruindo-o: criaturas a até 6 m fazem salvaguarda de Destreza contra sua CD de magia, sofrendo 3d8 de dano de força ou metade em sucesso."
        }
      ],
      15: [
        {
          nome: "Posição Fortificada",
          descricao: "Você e seus aliados têm meia-cobertura enquanto estiverem a até 3 m de um canhão. Pode manter dois canhões ao mesmo tempo e criar ambos com a mesma ação, mas não com o mesmo espaço de magia; também pode ativar os dois com a mesma ação bônus."
        }
      ]
    }
  },
  "artifice-ferreiro-batalha": {
    id: "artifice-ferreiro-batalha",
    classeBase: "artifice",
    nome: "Ferreiro de Batalha",
    fonte: "ERftLW",
    nivel: 3,
    descricao: "Combina combate e construção mecânica.",
    features: {
      3: [
        {
          nome: "Prontidão de Batalha",
          descricao: "Ao atacar com uma arma mágica, pode usar seu modificador de Inteligência no lugar de Força ou Destreza nas jogadas de ataque e dano."
        },
        {
          nome: "Defensor de Aço",
          descricao: "Cria um construto aliado. Ele tem CA 15 + seu bônus de proficiência, PV 2 + seu modificador de Inteligência + 5 × seu nível de Artífice, deslocamento de 12 m e FOR 14, DES 12, CON 14, INT 4, SAB 10 e CAR 6. É imune a dano de veneno e às condições encantado, exaustão e envenenado; tem visão no escuro a 18 m, Percepção passiva 10 e entende os idiomas que você fala. Golpe Energizado de Força: ataque corpo a corpo com arma, usando seu modificador de ataque de magia para acertar, alcance 1,5 m, dano 1d8 + bônus de proficiência de força. Reparar (3/dia): como ação, restaura 2d8 + bônus de proficiência PV a si mesmo ou a um construto a até 1,5 m. Desviar Ataque (reação): quando uma criatura que vê a até 1,5 m dele é atingida por um ataque contra outra criatura, impõe desvantagem nesse ataque. Compartilha sua iniciativa e age logo após você; só usa Esquiva, a menos que você gaste uma ação bônus para comandá-lo; se estiver incapacitado, age livremente. Remendo restaura 2d6 PV. Se morreu há menos de 1 hora, você pode usar ferramentas de ferreiro como ação a até 1,5 m e gastar um espaço de magia de 1º círculo ou superior; ele revive após 1 minuto com PV total. Você pode criar um novo defensor após descanso longo usando ferramentas de ferreiro; ele morre se você morrer."
        }
      ],
      5: [
        { nome: "Ataque Extra", descricao: "Pode atacar duas vezes, em vez de uma, sempre que usa a ação Atacar no seu turno." }
      ],
      9: [
        {
          nome: "Golpe Arcano",
          descricao: "Quando você acerta com o ataque de uma arma mágica ou seu defensor acerta, pode canalizar energia: o alvo sofre 2d6 de dano de força ou você restaura 2d6 PV a uma criatura ou objeto que possa ver, a até 9 m do alvo. Pode usar um número de vezes igual ao modificador de Inteligência (mínimo 1), no máximo uma vez por turno; recupera todos os usos após descanso longo."
        }
      ],
      15: [
        {
          nome: "Defensor Aprimorado",
          descricao: "O dano ou a cura de Golpe Arcano aumenta para 4d6. Seu defensor recebe +2 na CA, e Desviar Ataque causa 1d4 + seu modificador de Inteligência de dano de força ao atacante."
        }
      ]
    }
  },

// ===== BARBARO =====
  "barbaro-fera": {
    id: "barbaro-fera",
    classeBase: "barbaro",
    nome: "Caminho da Fera",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Canaliza a fúria bestial, transformando o corpo em arma.",
    features: {
      3: [
        { nome: "Forma da Fera", descricao: "Ao entrar em Fúria, manifesta uma arma natural até o fim da Fúria (conta como arma simples corpo a corpo; soma FOR no ataque e no dano). Escolha a forma a cada Fúria." }
      ],
      6: [
        { nome: "Alma Bestial", descricao: "Ataques tornam-se mágicos e ganha adaptação física." }
      ],
      10: [
        { nome: "Fúria Infecciosa", descricao: "Força alvo a atacar outro ou sofrer dano." }
      ],
      14: [
        { nome: "Chamado da Caçada", descricao: "Aliados ganham bônus de combate." }
      ]
    }
  },
  "barbaro-magia-selvagem": {
    id: "barbaro-magia-selvagem",
    classeBase: "barbaro",
    nome: "Caminho da Magia Selvagem",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Fúria imbuída de magia caótica e imprevisível.",
    features: {
      3: [
        { nome: "Surto de Magia Selvagem", descricao: "Efeitos mágicos aleatórios ao entrar em fúria." }
      ],
      6: [
        { nome: "Magia Fortalecedora", descricao: "Como ação, toca uma criatura: por 10 minutos ela soma 1d3 a ataques e testes, ou rola 1d3 e recupera um espaço gasto desse círculo ou inferior. Usa um número de vezes igual ao bônus de proficiência por descanso longo; cada criatura só recebe o benefício uma vez por descanso longo." }
      ],
      10: [
        { nome: "Fluxo Instável", descricao: "Pode alterar efeitos da magia selvagem." }
      ],
      14: [
        { nome: "Reação Controlada", descricao: "Escolhe resultado da magia selvagem." }
      ]
    }
  },
  "barbaro-arauto-tempestade": {
    id: "barbaro-arauto-tempestade",
    classeBase: "barbaro",
    nome: "Caminho do Arauto da Tempestade",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Canaliza o poder das tempestades e elementos.",
    features: {
      3: [
        { nome: "Aura da Tempestade", descricao: "Enquanto em Fúria, emana uma aura de 3 m (não atravessa cobertura total). O efeito ativa ao entrar em Fúria e pode ativar de novo a cada turno com ação bônus. CD das salvaguardas: 8 + bônus de proficiência + mod. CON. Pode trocar o ambiente ao ganhar um nível na classe." }
      ],
      6: [
        { nome: "Alma da Tempestade", descricao: "Ganha resistência elemental." }
      ],
      10: [
        { nome: "Escudo Tempestuoso", descricao: "Protege aliados com efeitos elementais." }
      ],
      14: [
        { nome: "Fúria da Tempestade", descricao: "Reflete dano elemental ao ser atingido." }
      ]
    }
  },
  "barbaro-espinhos": {
    id: "barbaro-espinhos",
    classeBase: "barbaro",
    nome: "Caminho do Batalhador",
    fonte: "SCAG",
    nivel: 3,
    descricao: "Bárbaro que se transforma em arma viva ao vestir armadura com espinhos e mergulhar de cabeça no combate.",
    features: {
      3: [
        { nome: "Armadura do Batalhador", descricao: "Enquanto usa armadura espinhosa, pode atacar com os espinhos como ação bônus e ferir inimigos que agarrar." }
      ],
      6: [
        { nome: "Abandono Temerário", descricao: "Recebe pontos de vida temporários ao usar Ataque Descuidado durante a Fúria." }
      ],
      10: [
        { nome: "Investida do Batalhador", descricao: "Pode Disparar como ação bônus enquanto estiver em Fúria." }
      ],
      14: [
        { nome: "Retaliação Espinhosa", descricao: "Quando uma criatura adjacente o acerta em combate corpo a corpo, seus espinhos causam dano perfurante de volta." }
      ]
    }
  },
  "barbaro-berserker": {
    id: "barbaro-berserker",
    classeBase: "barbaro",
    nome: "Caminho do Berserker",
    fonte: "PHB",
    nivel: 3,
    descricao: "Entrega-se à fúria total, ignorando limites físicos.",
    features: {
      3: [
        { nome: "Frenesi", descricao: "Ataque bônus adicional durante fúria." }
      ],
      6: [
        { nome: "Fúria Irracional", descricao: "Durante a Fúria, não pode ficar Enfeitiçado ou Amedrontado; entrar em Fúria suspende essas condições." }
      ],
      10: [
        { nome: "Presença Intimidante", descricao: "Com uma ação, assusta uma criatura visível a até 9 m que possa ver ou ouvir você: salvaguarda de SAB (CD 8 + bônus de proficiência + mod. CAR) ou fica amedrontada até o fim do seu próximo turno. Pode estender com ação nos turnos seguintes; termina se a criatura terminar o turno sem linha de visão ou a mais de 18 m. Se passar, não pode usar nela por 24 horas." }
      ],
      14: [
        { nome: "Retaliação", descricao: "Contra-ataca ao sofrer dano." }
      ]
    }
  },
  "barbaro-fanatico": {
    id: "barbaro-fanatico",
    classeBase: "barbaro",
    nome: "Caminho do Fanático",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Luta com fervor religioso e energia divina.",
    features: {
      3: [
        { nome: "Fúria Divina", descricao: "Causa dano radiante ou necrótico adicional." }
      ],
      6: [
        { nome: "Concentração Fanática", descricao: "Uma vez por Fúria, pode refazer uma salvaguarda falha e deve usar o novo resultado." }
      ],
      10: [
        { nome: "Presença Fanática", descricao: "Fortalece aliados próximos." }
      ],
      14: [
        { nome: "Fúria Além da Morte", descricao: "Continua lutando mesmo morto." }
      ]
    }
  },
  "barbaro-gigante": {
    id: "barbaro-gigante",
    classeBase: "barbaro",
    nome: "Caminho do Gigante",
    fonte: "GotG",
    nivel: 3,
    descricao: "Canaliza o poder dos gigantes.",
    features: {
      3: [
        { nome: "Poder do Gigante", descricao: "Aumenta tamanho e alcance." }
      ],
      6: [
        { nome: "Cutelo Elemental", descricao: "Ao entrar em Fúria, imbui uma arma: o dano dela muda para ácido, frio, fogo, elétrico ou trovejante, causa 1d6 adicional, recebe Arremesso (6/18 m) e retorna à mão após um ataque à distância." }
      ],
      10: [
        { nome: "Impulso Poderoso", descricao: "Como ação bônus em Fúria, escolhe uma criatura Média ou menor ao seu alcance e a move para um espaço desocupado visível a até 9 m; criatura relutante faz salvaguarda de FOR (CD 8 + bônus de proficiência + mod. FOR) para evitar. Se terminar sem superfície ou líquido de apoio, cai e fica caída." }
      ],
      14: [
        { nome: "Colosso Demiurgo", descricao: "Ao entrar em Fúria, seu alcance aumenta em 3 m, seu tamanho pode aumentar para Grande ou Enorme (à escolha), e o Impulso Poderoso passa a mover criaturas Grandes ou menores. O dano extra do Cutelo Elemental aumenta para 2d6." }
      ]
    }
  },
  "barbaro-guardiao-ancestral": {
    id: "barbaro-guardiao-ancestral",
    classeBase: "barbaro",
    nome: "Caminho do Guardião Ancestral",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Invoca espíritos ancestrais para proteger aliados.",
    features: {
      3: [
        { nome: "Protetores Ancestrais", descricao: "Inimigos causam menos dano a aliados." }
      ],
      6: [
        { nome: "Escudo Espiritual", descricao: "Reduz dano em aliados." }
      ],
      10: [
        { nome: "Consulta Espiritual", descricao: "Ganha habilidades de comunicação espiritual." }
      ],
      14: [
        { nome: "Vingança Ancestral", descricao: "Reflete dano ao inimigo." }
      ]
    }
  },
  "barbaro-coracao-selvagem": {
    id: "barbaro-coracao-selvagem",
    classeBase: "barbaro",
    nome: "Caminho do Guerreiro Totêmico",
    fonte: "PHB",
    nivel: 3,
    descricao: "Une-se aos espíritos totêmicos para canalizar força animal, percepção e orientação espiritual.",
    features: {
      3: [
        { nome: "Buscador Espiritual", descricao: "Pode conjurar magia ritualística para se comunicar e perceber através dos espíritos animais." },
        { nome: "Espírito Totêmico", descricao: "Escolhe um espírito animal que fortalece sua Fúria com benefícios marciais e defensivos." }
      ],
      6: [
        { nome: "Aspecto da Fera", descricao: "Recebe um benefício utilitário permanente inspirado em seu totem animal." }
      ],
      10: [
        { nome: "Andarilho Espiritual", descricao: "Pode conjurar magia ritualística para obter orientação sobrenatural dos espíritos." }
      ],
      14: [
        { nome: "Sintonia Totêmica", descricao: "Seu espírito totêmico evolui e concede um poder de combate ainda mais marcante." }
      ]
    }
  },

// ===== BARDO =====
  "bardo-bravura": {
    id: "bardo-bravura",
    classeBase: "bardo",
    nome: "Colégio da Bravura",
    fonte: "PHB",
    nivel: 3,
    descricao: "Bardos guerreiros que inspiram aliados em combate.",
    features: {
      3: [
        { nome: "Proficiências de Combate", descricao: "Ganha proficiência com armaduras médias, escudos e armas marciais." },
        { nome: "Inspiração de Combate", descricao: "Aliados podem adicionar dano ou CA com inspiração." }
      ],
      6: [
        { nome: "Ataque Extra", descricao: "Pode atacar duas vezes na ação de Ataque." }
      ],
      14: [
        { nome: "Magia de Batalha", descricao: "Pode conjurar magia e atacar como ação bônus." }
      ]
    }
  },
  "bardo-criacao": {
    id: "bardo-criacao",
    classeBase: "bardo",
    nome: "Colégio da Criação",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Canaliza o poder da criação primordial.",
    features: {
      3: [
        { nome: "Nota da Criação", descricao: "Quando uma criatura soma um dado de Inspiração Bárdica a um teste de atributo, pode rolar o dado novamente e escolher qual resultado usar. Ao somar o dado a um ataque, causa dano trovejante igual ao valor rolado no dado a um alvo atingido. Ao somar o dado a uma salvaguarda, recebe pontos de vida temporários iguais ao valor rolado mais seu modificador de Carisma." },
        { nome: "Performance da Criação", descricao: "Com uma ação, cria um item não mágico à escolha em um espaço desocupado a até 3 m, sobre uma superfície ou líquido que o sustente. O valor máximo é 20 × seu nível de Bardo em po. O item é Médio ou menor (Grande no nv 6, Enorme no nv 14) e desaparece após horas iguais ao seu bônus de proficiência. Só pode criar outro após um descanso longo ou gastando um espaço de magia de 2º círculo ou maior. Só pode haver um item criado por vez." }
      ],
      6: [
        { nome: "Performance Animada", descricao: "Dá vida a objetos para lutar." }
      ],
      14: [
        { nome: "Crescendo Criativo", descricao: "Ao usar Performance da Criação, pode criar vários itens de uma vez, em quantidade igual ao seu modificador de Carisma (mínimo 2). Só um item pode ter o tamanho máximo; os demais devem ser Pequenos ou Miúdos. O limite de valor em po deixa de se aplicar." }
      ]
    }
  },
  "bardo-eloquencia": {
    id: "bardo-eloquencia",
    classeBase: "bardo",
    nome: "Colégio da Eloquência",
    fonte: "MOoT",
    nivel: 3,
    descricao: "Especialista em palavras que moldam a realidade.",
    features: {
      3: [
        { nome: "Língua Prateada", descricao: "Não pode rolar baixo em testes sociais." },
        { nome: "Palavras Inquietantes", descricao: "Reduz salvaguardas de inimigos." }
      ],
      6: [
        { nome: "Inspiração Infalível", descricao: "Inspiração não é perdida ao falhar." },
        { nome: "Discurso Universal", descricao: "Com uma ação, escolhe criaturas a até 18 m, até um número igual ao seu modificador de Carisma (mínimo 1). Por 1 hora, elas entendem você magicamente, qualquer que seja o idioma falado. Só pode usar de novo após um descanso longo ou gastando um espaço de magia." }
      ],
      14: [
        { nome: "Inspiração Contagiante", descricao: "Quando uma criatura a até 18 m soma um dado de Inspiração Bárdica a um teste, ataque ou salvaguarda e passa no teste, você pode usar sua reação para dar um dado de Inspiração Bárdica a outra criatura (que não seja você) que possa ouvir você a até 18 m, sem gastar usos. Pode usar essa reação um número de vezes igual ao seu modificador de Carisma (mínimo 1) e recupera todos os usos em um descanso longo." }
      ]
    }
  },
  "bardo-espadas": {
    id: "bardo-espadas",
    classeBase: "bardo",
    nome: "Colégio das Espadas",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Combina arte marcial e performance.",
    features: {
      3: [
        { nome: "Proficiências Adicionais", descricao: "Ganha proficiência com armaduras médias e com cimitarra. Se for proficiente com uma arma simples ou marcial corpo a corpo, pode usá-la como foco de conjuração das magias de bardo." },
        { nome: "Estilo de Combate", descricao: "Ganha estilo de combate." },
        { nome: "Floradas de Lâmina", descricao: "Ao usar a ação Atacar, seu deslocamento aumenta em 3 m até o fim do turno. Uma vez por turno, pode gastar um dado de Inspiração Bárdica para usar uma florada: Florada Defensiva causa dano extra igual ao dado e soma o valor rolado à CA até o início do próximo turno; Florada Cortante causa dano extra igual ao dado e pode causar esse dano a outro alvo à sua escolha a até 1,5 m de você; Florada Móvel causa dano extra igual ao dado, empurra o alvo até 1,5 m mais o valor rolado e permite que você use sua reação para se mover até seu deslocamento para um espaço desocupado a até 1,5 m do alvo." }
      ],
      6: [
        { nome: "Ataque Extra", descricao: "Pode atacar duas vezes." }
      ],
      14: [
        { nome: "Florada Mestre", descricao: "Pode usar floradas sem gastar inspiração." }
      ]
    }
  },
  "bardo-conhecimento": {
    id: "bardo-conhecimento",
    classeBase: "bardo",
    nome: "Colégio do Conhecimento",
    fonte: "PHB",
    nivel: 3,
    descricao: "Busca saberes antigos e habilidades diversas.",
    features: {
      3: [
        { nome: "Perícias Adicionais", descricao: "Ganha proficiência em várias perícias." },
        { nome: "Palavras Cortantes", descricao: "Reduz ataques e testes inimigos." }
      ],
      6: [
        { nome: "Segredos Mágicos Adicionais", descricao: "No nv 6, aprende duas magias ou truques de qualquer classe, de nível para o qual tenha espaços de magia. Contam como magias de bardo, mas não contam no limite de magias conhecidas." }
      ],
      14: [
        { nome: "Habilidade Inigualável", descricao: "Gasta inspiração para melhorar testes." }
      ]
    }
  },
  "bardo-glamour": {
    id: "bardo-glamour",
    classeBase: "bardo",
    nome: "Colégio do Glamour",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Canaliza a beleza e o fascínio do Reino das Fadas para encantar multidões e inspirar aliados.",
    features: {
      3: [
        { nome: "Manto da Inspiração", descricao: "Distribui pontos de vida temporários e permite que aliados se movam sem provocar ataques de oportunidade." },
        { nome: "Performance Cativante", descricao: "Após se apresentar, pode encantar espectadores por longos períodos." }
      ],
      6: [
        { nome: "Manto da Majestade", descricao: "Aprende a magia Comando. Enquanto o Manto da Majestade estiver ativo, pode conjurá-la como ação bônus sem gastar espaço de magia." }
      ],
      14: [
        { nome: "Majestade Inquebrável", descricao: "Sua presença dificulta ataques inimigos e pune quem ousa atingi-lo." }
      ]
    }
  },
  "bardo-espiritos": {
    id: "bardo-espiritos",
    classeBase: "bardo",
    nome: "Colégio dos Espíritos",
    fonte: "VRGtR",
    nivel: 3,
    descricao: "Canaliza histórias e espíritos do além.",
    features: {
      3: [
        { nome: "Foco Espiritual", descricao: "Pode usar uma vela, bola de cristal, crânio, tábua espírita ou baralho de tarokka como foco de conjuração das magias de bardo. A partir do nv 6, ao conjurar com esse foco uma magia de bardo que cause dano ou restaure PV, soma 1d6 a uma rolagem de dano ou cura." },
        { nome: "Sussurros Espirituais", descricao: "Ganha magias e comunicação espiritual." },
        { nome: "Contos Sobrenaturais", descricao: "Efeitos aleatórios ao usar inspiração." }
      ],
      6: [
        { nome: "Sessão Espiritual", descricao: "Pode conduzir um ritual de 1 hora canalizando espíritos, inclusive durante um descanso curto ou longo, usando o Foco Espiritual e com criaturas voluntárias em número igual ao seu bônus de proficiência (incluindo você). Ao fim, aprende temporariamente uma magia à escolha, de qualquer classe, das escolas de adivinhação ou necromancia, de nível igual ou menor que o número de participantes e que possa conjurar. A magia conta como magia de bardo, mas não conta no limite de magias conhecidas. Só pode conduzir o ritual de novo após um descanso longo e conhece a magia até o próximo descanso longo." }
      ],
      14: [
        { nome: "Conexão Mística", descricao: "Ao rolar na tabela de Contos Sobrenaturais, pode rolar o dado duas vezes e escolher qual dos dois efeitos conceder. Se obtiver o mesmo número nos dois dados, pode ignorar esse resultado e escolher qualquer efeito da tabela." }
      ]
    }
  },
  "bardo-sussurros": {
    id: "bardo-sussurros",
    classeBase: "bardo",
    nome: "Colégio dos Sussurros",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Manipula medo e segredos sombrios.",
    features: {
      3: [
        { nome: "Lâminas Psíquicas", descricao: "Causa dano psíquico adicional." },
        { nome: "Palavras do Terror", descricao: "Assusta inimigos após conversa." }
      ],
      6: [
        { nome: "Manto dos Sussurros", descricao: "Rouba identidade de mortos." }
      ],
      14: [
        { nome: "Sombra Sombria", descricao: "Controla criatura aterrorizada." }
      ]
    }
  },

// ===== BRUXO =====
  "bruxo-arquifada": {
    id: "bruxo-arquifada",
    classeBase: "bruxo",
    nome: "A Arquifada",
    fonte: "PHB",
    nivel: 1,
    descricao: "Seu patrono é uma entidade feérica poderosa ligada à magia e engano.",
    features: {
      1: [
        { nome: "Presença Feérica", descricao: "Pode enfeitiçar ou assustar criaturas em área." }
      ],
      6: [
        { nome: "Fuga Nebulosa", descricao: "Fica invisível e se teleporta ao sofrer dano." }
      ],
      10: [
        { nome: "Defesas Sedutoras", descricao: "Imunidade a charme e reflete o efeito." }
      ],
      14: [
        { nome: "Delírio Sombrio", descricao: "Aprisiona inimigo em ilusão aterrorizante." }
      ]
    }
  },
  "bruxo-lamina-maldita": {
    id: "bruxo-lamina-maldita",
    classeBase: "bruxo",
    nome: "A Lâmina Maldita",
    fonte: "XGtE",
    nivel: 1,
    descricao: "Seu patrono é uma arma senciente ou entidade sombria ligada ao combate.",
    features: {
      1: [
        { nome: "Maldição da Lâmina", descricao: "Marca alvo para dano extra e críticos ampliados." },
        { nome: "Guerreiro Hexblade", descricao: "Ganha proficiência com armas e usa Carisma para ataques." }
      ],
      6: [
        { nome: "Espectro Maldito", descricao: "Invoca espírito ao derrotar inimigo." }
      ],
      10: [
        { nome: "Armadura das Maldições", descricao: "Contra o alvo da Maldição da Lâmina, pode rolar 1d6 quando ele acerta você; com 4 ou mais, o ataque erra." }
      ],
      14: [
        { nome: "Maldição Expandida", descricao: "Espalha maldição para novos alvos." }
      ]
    }
  },
  "bruxo-celestial": {
    id: "bruxo-celestial",
    classeBase: "bruxo",
    nome: "O Celestial",
    fonte: "XGtE",
    nivel: 1,
    descricao: "Seu patrono é uma entidade divina que concede poder curativo.",
    features: {
      1: [
        { nome: "Luz Curativa", descricao: "Cura aliados com energia radiante." }
      ],
      6: [
        { nome: "Alma Radiante", descricao: "Adiciona bônus a dano radiante e fogo." }
      ],
      10: [
        { nome: "Resiliência Celestial", descricao: "Ganha resistência e PV temporários." }
      ],
      14: [
        { nome: "Explosão Sagrada", descricao: "Causa dano radiante e cega inimigos." }
      ]
    }
  },
  "bruxo-genio": {
    id: "bruxo-genio",
    classeBase: "bruxo",
    nome: "O Gênio",
    fonte: "TCoE",
    nivel: 1,
    descricao: "Seu patrono é um poderoso gênio elemental.",
    features: {
      1: [
        { nome: "Recipiente do Gênio", descricao: "Objeto mágico que concede bônus e refúgio." }
      ],
      6: [
        { nome: "Dádiva Elemental", descricao: "Ganha resistência ao tipo de dano ligado ao patrono e pode receber deslocamento de voo temporário." }
      ],
      10: [
        { nome: "Recipiente Santuário", descricao: "Pode levar criaturas voluntárias para o recipiente do gênio e melhorar a recuperação delas em descanso curto." }
      ],
      14: [
        { nome: "Desejo Limitado", descricao: "Conjura efeitos poderosos semelhantes a desejo." }
      ]
    }
  },
  "bruxo-grande-antigo": {
    id: "bruxo-grande-antigo",
    classeBase: "bruxo",
    nome: "O Grande Antigo",
    fonte: "PHB",
    nivel: 1,
    descricao: "Seu patrono é uma entidade cósmica incompreensível.",
    features: {
      1: [
        { nome: "Mente Desperta", descricao: "Comunicação telepática." }
      ],
      6: [
        { nome: "Guarda Entrópica", descricao: "Impõe desvantagem a um ataque contra você e, se ele errar, ganha vantagem contra o atacante." }
      ],
      10: [
        { nome: "Escudo Mental", descricao: "Seus pensamentos não podem ser lidos, ganha resistência a dano psíquico e reflete parte desse dano." }
      ],
      14: [
        { nome: "Criar Servo", descricao: "Domina a mente de inimigo." }
      ]
    }
  },
  "bruxo-imperecivel": {
    id: "bruxo-imperecivel",
    classeBase: "bruxo",
    nome: "O Imperecível",
    fonte: "SCAG",
    nivel: 1,
    descricao: "Seu patrono venceu a morte e concede resistência sobrenatural à decadência do corpo e da alma.",
    features: {
      1: [
        { nome: "Entre os Mortos", descricao: "Aprende um truque de necromancia e ganha proteção contra mortos-vivos comuns." }
      ],
      6: [
        { nome: "Desafiar a Morte", descricao: "Quando estabiliza alguém ou resiste à morte, pode recuperar pontos de vida." }
      ],
      10: [
        { nome: "Natureza Imperecível", descricao: "Não precisa comer, beber ou respirar e envelhece muito mais devagar." }
      ],
      14: [
        { nome: "Vida Indestrutível", descricao: "Como ação bônus, recompõe o próprio corpo e se recupera de ferimentos graves." }
      ]
    }
  },
  "bruxo-infernal": {
    id: "bruxo-infernal",
    classeBase: "bruxo",
    nome: "O Infernal",
    fonte: "PHB",
    nivel: 1,
    descricao: "Seu patrono é um ser dos Planos Inferiores que recompensa destruição, sobrevivência e poder ofensivo.",
    features: {
      1: [
        { nome: "Bênção do Infernal", descricao: "Ao derrotar uma criatura hostil, recebe pontos de vida temporários." }
      ],
      6: [
        { nome: "Sorte do Infernal", descricao: "Pode somar 1d10 a um teste de habilidade ou resistência depois de rolar." }
      ],
      10: [
        { nome: "Resiliência Infernal", descricao: "Após um descanso, escolhe um tipo de dano para resistir temporariamente." }
      ],
      14: [
        { nome: "Arremessar ao Inferno", descricao: "Bane momentaneamente um alvo para os Planos Inferiores, causando dano psíquico ao retornar." }
      ]
    }
  },
  "bruxo-abismal": {
    id: "bruxo-abismal",
    classeBase: "bruxo",
    nome: "O Insondável",
    fonte: "TCoE",
    nivel: 1,
    descricao: "Seu patrono vem das profundezas oceânicas ou de abismos antigos além da compreensão mortal.",
    features: {
      1: [
        { nome: "Tentáculo das Profundezas", descricao: "Invoca um tentáculo espectral que ataca, reduz deslocamento e pode ser reposicionado." },
        { nome: "Presente do Mar", descricao: "Recebe deslocamento de natação e a capacidade de respirar debaixo d'água." }
      ],
      6: [
        { nome: "Alma Oceânica", descricao: "Ganha resistência a frio e se comunica melhor com criaturas submersas." },
        { nome: "Espiral Guardiã", descricao: "Seu tentáculo pode reduzir dano sofrido por você ou por aliados próximos." }
      ],
      10: [
        { nome: "Tentáculos Aprisionantes", descricao: "Aprende Evard's Black Tentacles como magia extra e a conjura com benefícios defensivos." }
      ],
      14: [
        { nome: "Mergulho Insondável", descricao: "Teleporta a si mesmo e aliados para um corpo d'água conhecido nas proximidades." }
      ]
    }
  },
  "bruxo-morto-vivo": {
    id: "bruxo-morto-vivo",
    classeBase: "bruxo",
    nome: "O Morto-Vivo",
    fonte: "VRGtR",
    nivel: 1,
    descricao: "Seu patrono é uma entidade além da morte.",
    features: {
      1: [
        { nome: "Forma do Terror", descricao: "Transforma-se e causa medo." }
      ],
      6: [
        { nome: "Tocado pela Morte", descricao: "Não precisa comer, beber ou respirar; uma vez por turno, pode trocar dano de ataque para necrótico e rolar dado extra durante a Forma do Terror." }
      ],
      10: [
        { nome: "Casca Necromântica", descricao: "Ganha resistência a dano necrótico e, durante a Forma do Terror, torna-se imune; ao cair a 0 PV, pode ficar com 1 PV e explodir energia necrótica." }
      ],
      14: [
        { nome: "Projeção Espiritual", descricao: "Projeta o espírito para agir separado do corpo, com voo, resistência e benefícios para dano necrótico e conjuração." }
      ]
    }
  },

// ===== CLERIGO =====
  "clerigo-arcano": {
    id: "clerigo-arcano",
    classeBase: "clerigo",
    nome: "Domínio Arcano",
    fonte: "SCAG",
    nivel: 1,
    descricao: "Une magia divina e arcana.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Iniciado Arcano", descricao: "Aprende truques de mago." }
      ],
      2: [
        { nome: "Abjuração Arcana", descricao: "Usa Canalizar Divindade para expulsar celestiais, elementais, fadas e infernais a até 9 m: cada um faz uma salvaguarda de Sabedoria ou fica expulso por 1 minuto." }
      ],
      6: [
        { nome: "Quebrar Magia", descricao: "Remove efeitos mágicos." }
      ],
      8: [
        { nome: "Conjuração Potente", descricao: "Adiciona o modificador de Sabedoria ao dano causado por truques de clérigo." }
      ],
      17: [
        { nome: "Maestria Arcana", descricao: "Aumenta poder de magias arcanas." }
      ]
    }
  },
  "clerigo-enganacao": {
    id: "clerigo-enganacao",
    classeBase: "clerigo",
    nome: "Domínio da Enganação",
    fonte: "PHB",
    nivel: 1,
    descricao: "Manipula ilusões e mentiras.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Bênção Trapaceira", descricao: "Concede vantagem em furtividade." }
      ],
      2: [
        { nome: "Invocar Duplicidade", descricao: "Cria uma duplicata ilusória de você a até 9 m (concentração, até 1 minuto); pode conjurar magias como se estivesse no espaço da duplicata e movê-la 9 m com uma ação bônus." }
      ],
      6: [
        { nome: "Manto de Sombras", descricao: "Usa Canalizar Divindade como ação para ficar invisível até o fim do próximo turno ou até atacar ou conjurar uma magia." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Duplicidade Aprimorada", descricao: "Pode criar até quatro duplicatas de uma vez ao usar Invocar Duplicidade." }
      ]
    }
  },
  "clerigo-forja": {
    id: "clerigo-forja",
    classeBase: "clerigo",
    nome: "Domínio da Forja",
    fonte: "XGtE",
    nivel: 1,
    descricao: "Deuses da criação e metalurgia.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiência com Armadura Pesada", descricao: "Ganha proficiência com armadura pesada e com ferramentas de ferreiro." },
        { nome: "Bênção da Forja", descricao: "Encanta armas ou armaduras." }
      ],
      2: [
        { nome: "Bênção do Artesão", descricao: "Com um ritual de 1 hora e Canalizar Divindade, cria um item não mágico que inclua metal, de valor até 100 PO. Só pode usar de novo após descanso longo." }
      ],
      6: [
        { nome: "Alma da Forja", descricao: "Ganha resistência a dano de fogo. Enquanto estiver usando armadura pesada, ganha +1 na CA." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Santo da Forja e do Fogo", descricao: "Ganha imunidade a dano de fogo. Enquanto estiver usando armadura pesada, tem resistência a dano contundente, cortante e perfurante de ataques não mágicos." }
      ]
    }
  },
  "clerigo-guerra": {
    id: "clerigo-guerra",
    classeBase: "clerigo",
    nome: "Domínio da Guerra",
    fonte: "PHB",
    nivel: 1,
    descricao: "Focado no combate divino.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiências Marciais", descricao: "Ganha proficiência com armas marciais e com armadura pesada." },
        { nome: "Sacerdote da Guerra", descricao: "Ataque bônus adicional." }
      ],
      2: [
        { nome: "Golpe Guiado", descricao: "Garante acerto em ataque." }
      ],
      6: [
        { nome: "Bênção do Deus da Guerra", descricao: "Usa a reação e Canalizar Divindade para conceder +10 ao ataque de uma criatura a até 9 metros." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Avatar da Batalha", descricao: "Resistência a dano físico." }
      ]
    }
  },
  "clerigo-luz": {
    id: "clerigo-luz",
    classeBase: "clerigo",
    nome: "Domínio da Luz",
    fonte: "PHB",
    nivel: 1,
    descricao: "Canaliza luz e fogo sagrado.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Labareda Protetora", descricao: "Quando uma criatura a até 9 m que você possa ver ataca você ou um aliado, pode usar sua reação para impor desvantagem na jogada de ataque. O domínio também concede o truque Luz (já concedido nas magias de domínio)." }
      ],
      2: [
        { nome: "Radiância da Aurora", descricao: "Usa Canalizar Divindade para dissipar escuridão mágica a até 9 m; cada criatura hostil a até 9 m sofre 2d10 + nível de Clérigo de dano radiante (salvaguarda de Constituição reduz à metade)." }
      ],
      6: [
        { nome: "Labareda Protetora Aprimorada", descricao: "Pode usar Labareda Protetora quando uma criatura a até 9 metros ataca outra criatura que não seja você." }
      ],
      8: [
        { nome: "Conjuração Potente", descricao: "Adiciona o modificador de Sabedoria ao dano causado por truques de clérigo." }
      ],
      17: [
        { nome: "Coroa de Luz", descricao: "Emite luz plena a até 18 m; inimigos a até 18 m têm desvantagem em salvaguardas contra suas magias que causem dano de fogo ou radiante." }
      ]
    }
  },
  "clerigo-morte": {
    id: "clerigo-morte",
    classeBase: "clerigo",
    nome: "Domínio da Morte",
    fonte: "DMG",
    nivel: 1,
    descricao: "Manipula energia necrótica.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiência Marcial", descricao: "Ganha proficiência com armas marciais." },
        { nome: "Ceifador", descricao: "Melhora magias de necromancia." }
      ],
      2: [
        { nome: "Toque da Morte", descricao: "Dano necrótico massivo." }
      ],
      6: [
        { nome: "Destruição Inevitável", descricao: "Dano necrótico causado por suas magias de clérigo e por Canalizar Divindade ignora resistência a dano necrótico." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Ceifador Aprimorado", descricao: "Quando conjura um truque de necromancia que tenha como alvo apenas uma criatura, o truque pode ter como alvo duas criaturas dentro do alcance e a até 1,5 m uma da outra." }
      ]
    }
  },
  "clerigo-natureza": {
    id: "clerigo-natureza",
    classeBase: "clerigo",
    nome: "Domínio da Natureza",
    fonte: "PHB",
    nivel: 1,
    descricao: "Protetor do mundo natural.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiência com Armadura Pesada", descricao: "Ganha proficiência com armadura pesada." },
        { nome: "Acólito da Natureza", descricao: "Ganha proficiência em uma perícia à escolha entre Adestrar Animais, Natureza e Sobrevivência e aprende um truque da lista de druida." }
      ],
      2: [
        { nome: "Encantar Animais e Plantas", descricao: "Usa Canalizar Divindade para encantar animais e plantas a até 9 m por 1 minuto (salvaguarda de Sabedoria)." }
      ],
      6: [
        { nome: "Amortecer Elementos", descricao: "Usa a reação para conceder a você ou criatura próxima resistência a dano ácido, frio, fogo, elétrico ou trovejante de uma ocorrência." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Mestre da Natureza", descricao: "Controla criaturas naturais." }
      ]
    }
  },
  "clerigo-ordem": {
    id: "clerigo-ordem",
    classeBase: "clerigo",
    nome: "Domínio da Ordem",
    fonte: "GGtR",
    nivel: 1,
    descricao: "Impõe ordem e disciplina.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiências de Ordem", descricao: "Ganha proficiência com armadura pesada e com Intimidação ou Persuasão (à escolha)." },
        { nome: "Voz da Autoridade", descricao: "Aliados atacam ao receber magia." }
      ],
      2: [
        { nome: "Exigência da Ordem", descricao: "Usa Canalizar Divindade: cada criatura à escolha a até 9 m faz uma salvaguarda de Sabedoria ou fica enfeitiçada por você até o fim do seu próximo turno (ou até sofrer dano); pode fazer a criatura soltar o que estiver segurando." }
      ],
      6: [
        { nome: "Corporificação da Lei", descricao: "Ao conjurar com espaço uma magia de Encantamento de ação, pode conjurá-la como ação bônus; usa um número de vezes igual ao modificador de Sabedoria por descanso longo." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Ira da Ordem", descricao: "Quando causa dano com um ataque ou magia, pode usar a reação para causar dano psíquico extra igual ao modificador de Sabedoria e dar vantagem no próximo ataque contra a criatura até o fim do seu próximo turno." }
      ]
    }
  },
  "clerigo-paz": {
    id: "clerigo-paz",
    classeBase: "clerigo",
    nome: "Domínio da Paz",
    fonte: "TCoE",
    nivel: 1,
    descricao: "Promove união e harmonia.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Vínculo Encorajador", descricao: "Pode unir até 10 criaturas voluntárias a até 9 m por 10 minutos: cada uma soma 1d4 a jogadas de ataque, testes de atributo e salvaguardas. Usos iguais ao bônus de proficiência por descanso longo." }
      ],
      2: [
        { nome: "Bálsamo da Paz", descricao: "Usa Canalizar Divindade para se mover até seu deslocamento sem provocar ataques de oportunidade; cada criatura à escolha a até 9 m que você possa ver recupera 2d6 + mod. SAB em PV." }
      ],
      6: [
        { nome: "Vínculo Protetor", descricao: "Divide dano entre aliados." }
      ],
      8: [
        { nome: "Conjuração Potente", descricao: "Adiciona o modificador de Sabedoria ao dano causado por truques de clérigo." }
      ],
      17: [
        { nome: "Vínculo Expansivo", descricao: "O Vínculo Encorajador passa a alcançar criaturas a até 18 m de você e a durar 1 hora; criaturas unidas também podem usar a reação para teleportar até 9 m para perto de um aliado unido quando ele sofrer dano." }
      ]
    }
  },
  "clerigo-sepultura": {
    id: "clerigo-sepultura",
    classeBase: "clerigo",
    nome: "Domínio da Sepultura",
    fonte: "XGtE",
    nivel: 1,
    descricao: "Guarda a fronteira entre a vida e a morte, amparando moribundos e punindo a profanação do descanso final.",
    features: {
      1: [
        { nome: "Círculo da Mortalidade", descricao: "Suas curas funcionam melhor em alvos à beira da morte e você aprende um truque de necromancia." },
        { nome: "Olhos da Sepultura", descricao: "Detecta mortos-vivos próximos mesmo quando estão ocultos." },
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." }
      ],
      2: [
        { nome: "Caminho para a Sepultura", descricao: "Usa Canalizar Divindade para tornar um alvo extremamente vulnerável ao próximo ataque." }
      ],
      6: [
        { nome: "Sentinela à Porta da Morte", descricao: "Cancela acertos críticos contra criaturas próximas." }
      ],
      8: [
        { nome: "Conjuração Potente", descricao: "Adiciona o modificador de Sabedoria ao dano causado por truques de clérigo." }
      ],
      17: [
        { nome: "Guardião das Almas", descricao: "Quando inimigos morrem perto de você, pode converter a passagem deles em cura para aliados." }
      ]
    }
  },
  "clerigo-tempestade": {
    id: "clerigo-tempestade",
    classeBase: "clerigo",
    nome: "Domínio da Tempestade",
    fonte: "PHB",
    nivel: 1,
    descricao: "Controla trovões e relâmpagos.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiências Marciais", descricao: "Ganha proficiência com armas marciais e com armadura pesada." },
        { nome: "Ira da Tempestade", descricao: "Reflete dano ao ser atingido." }
      ],
      2: [
        { nome: "Ira Destrutiva", descricao: "Quando rola dano elétrico ou trovejante, pode usar Canalizar Divindade para causar o dano máximo em vez de rolar." }
      ],
      6: [
        { nome: "Golpe Trovejante", descricao: "Empurra inimigos." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Nascido da Tempestade", descricao: "Ganha deslocamento de voo igual ao de caminhada quando não estiver no subsolo ou em ambiente fechado." }
      ]
    }
  },
  "clerigo-vida": {
    id: "clerigo-vida",
    classeBase: "clerigo",
    nome: "Domínio da Vida",
    fonte: "PHB",
    nivel: 1,
    descricao: "Especialista em cura.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiência com Armadura Pesada", descricao: "Ganha proficiência com armadura pesada." },
        { nome: "Discípulo da Vida", descricao: "Melhora cura." }
      ],
      2: [
        { nome: "Preservar Vida", descricao: "Cura múltiplos aliados." }
      ],
      6: [
        { nome: "Cura Abençoada", descricao: "Cura adicional em si." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Cura Suprema", descricao: "Maximiza cura." }
      ]
    }
  },
  "clerigo-conhecimento": {
    id: "clerigo-conhecimento",
    classeBase: "clerigo",
    nome: "Domínio do Conhecimento",
    fonte: "PHB",
    nivel: 1,
    descricao: "Busca saber e segredos.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Bênçãos do Conhecimento", descricao: "Aprende 2 idiomas à escolha e ganha proficiência em 2 perícias à escolha entre Arcanismo, História, Natureza e Religião; o bônus de proficiência é dobrado nessas 2 perícias." }
      ],
      2: [
        { nome: "Conhecimento das Eras", descricao: "Usa Canalizar Divindade para ganhar por 10 minutos proficiência em uma perícia ou ferramenta." }
      ],
      6: [
        { nome: "Ler Pensamentos", descricao: "Usa Canalizar Divindade para ler os pensamentos superficiais de uma criatura e pode encerrar o efeito conjurando Sugestão sem gastar espaço." }
      ],
      8: [
        { nome: "Conjuração Potente", descricao: "Adiciona o modificador de Sabedoria ao dano causado por truques de clérigo." }
      ],
      17: [
        { nome: "Visões do Passado", descricao: "Pode gastar 1 minuto em oração para receber visões sobre uma pessoa, lugar ou objeto." }
      ]
    }
  },
  "clerigo-crepusculo": {
    id: "clerigo-crepusculo",
    classeBase: "clerigo",
    nome: "Domínio do Crepúsculo",
    fonte: "TCoE",
    nivel: 1,
    descricao: "Protege na escuridão e transição.",
    features: {
      1: [
        { nome: "Magias de Domínio", descricao: "Ganha magias de domínio sempre preparadas (não contam no limite de magias preparadas)." },
        { nome: "Proficiências Marciais", descricao: "Ganha proficiência com armas marciais e com armadura pesada." },
        { nome: "Olhos da Noite", descricao: "Ganha visão no escuro de 90 m (se já tiver, aumenta em 90 m). Com uma ação, pode compartilhar a visão no escuro com criaturas voluntárias em número igual ao mod. SAB (mín. 1) a até 3 m, por 1 hora." },
        { nome: "Bênção Vigilante", descricao: "Você ganha vantagem em testes de iniciativa." }
      ],
      2: [
        { nome: "Santuário do Crepúsculo", descricao: "Cria aura protetora." }
      ],
      6: [
        { nome: "Passos da Noite", descricao: "Em penumbra ou escuridão, usa uma ação bônus para receber deslocamento de voo igual ao de caminhada por 1 minuto; usa um número de vezes igual ao bônus de proficiência por descanso longo." }
      ],
      8: [
        { nome: "Ataque Divino", descricao: "Uma vez por turno, quando acerta um ataque com arma, pode causar 1d8 de dano extra do mesmo tipo da arma (2d8 no nv 14)." }
      ],
      17: [
        { nome: "Manto do Crepúsculo", descricao: "Você e seus aliados a até 9 m ganham meia cobertura; a área é levemente obscurecida para inimigos." }
      ]
    }
  },

// ===== DRUIDA =====
  "druida-lua": {
    id: "druida-lua",
    classeBase: "druida",
    nome: "Círculo da Lua",
    fonte: "PHB",
    nivel: 2,
    descricao: "Mestres da Forma Selvagem em combate.",
    features: {
      2: [
        { nome: "Formas do Círculo" },
        { nome: "Forma de Combate" }
      ],
      6: [
        { nome: "Golpe Primal", descricao: "Ataques em Forma Selvagem contam como mágicos para superar resistência e imunidade a ataques e danos não mágicos." }
      ],
      10: [
        { nome: "Forma Elemental" }
      ],
      14: [
        { nome: "Mil Formas" }
      ]
    }
  },
  "druida-terra": {
    id: "druida-terra",
    classeBase: "druida",
    nome: "Círculo da Terra",
    fonte: "PHB",
    nivel: 2,
    descricao: "Conectado aos biomas naturais.",
    features: {
      2: [
        { nome: "Truque Adicional" },
        { nome: "Magias de Círculo" },
        { nome: "Recuperação Natural" }
      ],
      6: [
        { nome: "Passo da Terra" }
      ],
      10: [
        { nome: "Proteção da Natureza" }
      ],
      14: [
        { nome: "Santuário da Natureza" }
      ]
    }
  },
  "druida-estrelas": {
    id: "druida-estrelas",
    classeBase: "druida",
    nome: "Círculo das Estrelas",
    fonte: "TCoE",
    nivel: 2,
    descricao: "Canaliza poder cósmico e constelações.",
    features: {
      2: [
        { nome: "Mapa Estelar" },
        { nome: "Forma Estelar" }
      ],
      6: [
        {
          nome: "Presságio Cósmico"
        }
      ],
      10: [
        { nome: "Constelações Brilhantes" }
      ],
      14: [
        { nome: "Pleno de Estrelas" }
      ]
    }
  },
  "druida-fogo-selvagem": {
    id: "druida-fogo-selvagem",
    classeBase: "druida",
    nome: "Círculo do Fogo Selvagem",
    fonte: "TCoE",
    nivel: 2,
    descricao: "Controla destruição e renovação pelo fogo.",
    features: {
      2: [
        { nome: "Espírito Selvagem" }
      ],
      6: [
        { nome: "Vínculo Aprimorado", descricao: "Enquanto o espírito de fogo estiver invocado, soma 1d8 a uma rolagem de dano de fogo ou cura de suas magias; magias de alcance diferente de pessoal podem se originar em você ou no espírito." }
      ],
      10: [
        { nome: "Chamas Cauterizantes" }
      ],
      14: [
        { nome: "Renascimento Ardente" }
      ]
    }
  },
  "druida-pastor": {
    id: "druida-pastor",
    classeBase: "druida",
    nome: "Círculo do Pastor",
    fonte: "XGtE",
    nivel: 2,
    descricao: "Protege e invoca espíritos animais.",
    features: {
      2: [
        { nome: "Fala da Floresta" },
        { nome: "Totem Espiritual" }
      ],
      6: [
        { nome: "Invocador Poderoso" }
      ],
      10: [
        { nome: "Espírito Guardião" }
      ],
      14: [
        { nome: "Invocação Fiel" }
      ]
    }
  },
  "druida-esporos": {
    id: "druida-esporos",
    classeBase: "druida",
    nome: "Círculo dos Esporos",
    fonte: "GGtR",
    nivel: 2,
    descricao: "Controla fungos e decomposição.",
    features: {
      2: [
        { nome: "Magias de Círculo" },
        { nome: "Halo de Esporos" },
        { nome: "Forma Simbiótica" }
      ],
      6: [
        { nome: "Infestação Fúngica", descricao: "Usa a reação para animar por 1 hora, como zumbi de 1 PV, uma besta ou humanoide Pequeno ou Médio que morra a até 3 metros; usos iguais a Sabedoria por descanso longo." }
      ],
      10: [
        { nome: "Esporos em Expansão" }
      ],
      14: [
        { nome: "Corpo Fúngico" }
      ]
    }
  },
  "druida-sonhos": {
    id: "druida-sonhos",
    classeBase: "druida",
    nome: "Círculo dos Sonhos",
    fonte: "XGtE",
    nivel: 2,
    descricao: "Ligado ao plano feérico e sonhos.",
    features: {
      2: [
        { nome: "Bálsamo da Corte de Verão" }
      ],
      6: [
        { nome: "Refúgio de Luar e Sombra", descricao: "Durante um descanso curto ou longo, cria uma esfera protetora de 9 metros que concede +5 em Furtividade e Percepção e oculta do exterior a luz de chamas abertas." }
      ],
      10: [
        { nome: "Caminhos Ocultos" }
      ],
      14: [
        { nome: "Andarilho dos Sonhos" }
      ]
    }
  },

// ===== FEITICEIRO =====
  "feiticeiro-alma-favorecida": {
    id: "feiticeiro-alma-favorecida",
    classeBase: "feiticeiro",
    nome: "Alma Divina",
    fonte: "XGtE",
    nivel: 1,
    descricao: "Um poder celestial ou divino flui em sua linhagem, expandindo sua magia para além do arcano comum.",
    features: {
      1: [
        { nome: "Magia Divina", descricao: "Aprende uma magia adicional temática e pode escolher magias de clérigo como parte de suas magias de feiticeiro." },
        { nome: "Favorecido pelos Deuses", descricao: "Ao falhar em um ataque ou teste de resistência, pode somar 2d4 ao resultado uma vez por descanso curto ou longo." }
      ],
      6: [
        { nome: "Cura Empoderada", descricao: "Pode gastar pontos de feitiçaria para rerrolar dados baixos quando conjura magias de cura." }
      ],
      14: [
        { nome: "Asas Sobrenaturais", descricao: "Conjura asas espectrais e ganha deslocamento de voo." }
      ],
      18: [
        { nome: "Recuperação Transcendente", descricao: "Como ação bônus, pode recuperar metade de seus pontos de vida uma vez por descanso longo." }
      ]
    }
  },
  "feiticeiro-alma-mecanica": {
    id: "feiticeiro-alma-mecanica",
    classeBase: "feiticeiro",
    nome: "Alma Mecânica",
    fonte: "TCoE",
    nivel: 1,
    descricao: "Conectado à ordem e lógica arcana.",
    features: {
      1: [
        { nome: "Magia Ordenada", descricao: "Ganha magias adicionais." }
      ],
      6: [
        { nome: "Bastião da Lei", descricao: "Gasta de 1 a 5 pontos de feitiçaria para proteger uma criatura com d8s que reduzem o dano recebido." }
      ],
      14: [
        { nome: "Proteção Mecânica", descricao: "Reduz dano." }
      ],
      18: [
        { nome: "Perfeição Arcana", descricao: "Maximiza resultados." }
      ]
    }
  },
  "feiticeiro-tempestade": {
    id: "feiticeiro-tempestade",
    classeBase: "feiticeiro",
    nome: "Feitiçaria da Tempestade",
    fonte: "XGtE",
    nivel: 1,
    descricao: "Domina ventos e relâmpagos.",
    features: {
      1: [
        { nome: "Magia Tempestuosa", descricao: "Move-se após conjurar magia." }
      ],
      6: [
        { nome: "Coração da Tempestade", descricao: "Causa dano elétrico ao redor." }
      ],
      14: [
        { nome: "Alma da Tempestade", descricao: "Ganha voo." }
      ],
      18: [
        { nome: "Tempestade Viva", descricao: "Controle climático total." }
      ]
    }
  },
  "feiticeiro-sombras": {
    id: "feiticeiro-sombras",
    classeBase: "feiticeiro",
    nome: "Feitiçaria das Sombras",
    fonte: "XGtE",
    nivel: 1,
    descricao: "Canaliza energia sombria.",
    features: {
      1: [
        { nome: "Olhos das Trevas", descricao: "Ganha visão no escuro." }
      ],
      6: [
        { nome: "Cão das Sombras", descricao: "Invoca criatura sombria." }
      ],
      14: [
        { nome: "Passo Sombrio", descricao: "Teleporte entre sombras." }
      ],
      18: [
        { nome: "Forma Sombria", descricao: "Evita dano." }
      ]
    }
  },
  "feiticeiro-lunar": {
    id: "feiticeiro-lunar",
    classeBase: "feiticeiro",
    nome: "Feitiçaria Lunar",
    fonte: "SotDQ",
    nivel: 1,
    descricao: "Canaliza poder da lua.",
    features: {
      1: [
        { nome: "Fases Lunares", descricao: "Ganha efeitos diferentes por fase." }
      ],
      6: [
        { nome: "Crescente e Minguante", descricao: "Ao aplicar Metamagia a uma magia da escola ligada à fase lunar atual, reduz o custo em 1 ponto de feitiçaria; pode gastar 1 ponto como ação bônus para trocar de fase." }
      ],
      14: [
        { nome: "Luz Lunar", descricao: "Cura e dano radiante." }
      ],
      18: [
        { nome: "Forma Lunar", descricao: "Transformação poderosa." }
      ]
    }
  },
  "feiticeiro-draconico": {
    id: "feiticeiro-draconico",
    classeBase: "feiticeiro",
    nome: "Linhagem Dracônica",
    fonte: "PHB",
    nivel: 1,
    descricao: "Descendente de dragões.",
    features: {
      1: [
        { nome: "Resiliência Dracônica", descricao: "Aumenta CA e PV." }
      ],
      6: [
        { nome: "Afinidade Elemental", descricao: "Aumenta dano elemental." }
      ],
      14: [
        { nome: "Asas Dracônicas", descricao: "Ganha voo." }
      ],
      18: [
        { nome: "Presença Dracônica", descricao: "Assusta inimigos." }
      ]
    }
  },
  "feiticeiro-magia-selvagem": {
    id: "feiticeiro-magia-selvagem",
    classeBase: "feiticeiro",
    nome: "Magia Selvagem",
    fonte: "PHB",
    nivel: 1,
    descricao: "Magia caótica e imprevisível.",
    features: {
      1: [
        { nome: "Surto Selvagem", descricao: "Efeitos aleatórios ao conjurar magia." }
      ],
      6: [
        { nome: "Manipular Sorte", descricao: "Altera rolagens." }
      ],
      14: [
        { nome: "Controle do Caos", descricao: "Controla efeitos selvagens." }
      ],
      18: [
        { nome: "Surto Supremo", descricao: "Maximiza efeitos mágicos." }
      ]
    }
  },
  "feiticeiro-mente-aberrante": {
    id: "feiticeiro-mente-aberrante",
    classeBase: "feiticeiro",
    nome: "Mente Aberrante",
    fonte: "TCoE",
    nivel: 1,
    descricao: "Poder psíquico alienígena.",
    features: {
      1: [
        { nome: "Magias Psíquicas", descricao: "Ganha magias mentais." }
      ],
      6: [
        { nome: "Defesas Psíquicas", descricao: "Recebe resistência a dano psíquico e vantagem contra Enfeitiçado e Amedrontado." },
        { nome: "Feitiçaria Psiônica", descricao: "Conjura magias da lista de Magias Psíquicas gastando pontos de feitiçaria e sem componentes, salvo materiais consumidos ou com custo." }
      ],
      14: [
        { nome: "Forma Aberrante", descricao: "Ganha resistências." }
      ],
      18: [
        { nome: "Mente Suprema", descricao: "Domina inimigos mentalmente." }
      ]
    }
  },
// ===== GUERREIRO =====
  "guerreiro-arqueiro-arcano": {
    id: "guerreiro-arqueiro-arcano",
    classeBase: "guerreiro",
    nome: "Arqueiro Arcano",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Um arqueiro que imbuí flechas com magia arcana.",
    features: {
      3: [
        { nome: "Tiro Arcano", descricao: "Ao atacar com arco curto ou longo, 1 vez por turno, pode aplicar uma opção de Tiro Arcano (decide após o acerto, salvo indicação contrária). Usos: 2 por descanso curto ou longo. CD do Tiro Arcano = 8 + bônus de proficiência + Int."},
        { nome: "Conhecimento do Arqueiro Arcano", descricao: "Ganha proficiência em Arcanismo ou Natureza e aprende o truque Prestidigitação ou Truque Druídico." },
      ],
      7: [
        { nome: "Flecha Mágica", descricao: "Flechas não mágicas disparadas com arco curto ou longo contam como mágicas para superar resistência e imunidade." },
        { nome: "Tiro Curvo", descricao: "Ao errar um ataque com flecha mágica, usa uma ação bônus para redirecioná-la contra outro alvo a até 18 metros do alvo original." },
      ],
      10: [
        { nome: "Tiro Arcano (4ª opção)", descricao: "Aprende mais uma opção de Tiro Arcano (total 4)." },
      ],
      15: [
        { nome: "Tiro Constante", descricao: "Recupera uso se não tiver nenhum." },
      ],
      18: [
        { nome: "Tiro Arcano Aprimorado", descricao: "Todas as opções de Tiro Arcano são fortalecidas: Flecha Banidora causa +2d6 de dano de energia ao acertar; Flecha Sedutora, Flecha Explosiva, Flecha Debilitante, Flecha Agarradora e Flecha Sombria passam de 2d6 para 4d6; Flecha Perfurante e Flecha Buscadora passam de +1d6 para +2d6. Aprende a 6ª opção (total 6)." }
      ]
    }
  },
  "guerreiro-campeao": {
    id: "guerreiro-campeao",
    classeBase: "guerreiro",
    nome: "Campeão",
    fonte: "PHB",
    nivel: 3,
    descricao: "Um mestre da força física bruta, que aprimora sua capacidade de combate direto ao máximo.",
    features: {
      3: [
        { nome: "Crítico Aprimorado", descricao: "Seus ataques com arma causam acerto crítico com resultado 19 ou 20 no d20." },
      ],
      7: [
        { nome: "Atleta Notável", descricao: "Você adiciona metade do bônus de proficiência (arredondado para cima) em testes de Força, Destreza e Constituição nos quais não é proficiente. A distância de salto em distância com corrida aumenta em metros igual ao modificador de Força."},
      ],
      10: [
        { nome: "Estilo de Luta Adicional", descricao: "Você escolhe um segundo Estilo de Luta." },
      ],
    15: [
      { nome: "Crítico Superior", descricao: "Seus ataques com arma causam acerto crítico com 18 a 20."},
      ],
    18: [
        { nome: "Sobrevivente", descricao: "No início do turno, se tiver menos da metade do PV máximo, recupera 5 + mod. Con PV (não funciona com 0 PV)." }
      ]
    }
  },
  "guerreiro-cavaleiro": {
    id: "guerreiro-cavaleiro",
    classeBase: "guerreiro",
    nome: "Cavaleiro",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Um defensor que protege aliados e controla o campo de batalha.",
    features: {
      3: [
        { nome: "Proficiência Adicional", descricao: "Ganha proficiência em uma perícia: Adestrar Animais, História, Intuição, Atuação ou Persuasão; ou aprende um idioma à escolha." },
        { nome: "Nascido para a Sela",
          descricao: "Vantagem para manter-se montado, cair em pé e montar/desmontar mais rápido."},
        { nome: "Marca Inabalável", descricao: "Ao acertar um ataque corpo a corpo com arma, marca o inimigo até o fim do seu próximo turno; inimigos marcados a até 1,5 m têm desvantagem em ataques contra outros que não você; se um inimigo marcado ferir outra pessoa, você pode (ação bônus, no seu próximo turno) fazer um ataque especial corpo a corpo com vantagem, causando dano extra igual à metade do nível de Guerreiro. Usos = mod. For (mín. 1), recuperados em descanso longo." }
      ],
      7: [
        { nome: "Manobra de Proteção", descricao: "Reação, empunhando arma corpo a corpo ou escudo: quando você ou uma criatura visível a até 1,5 m é atingida por um ataque, soma 1d8 à CA; se ainda acertar, o alvo tem resistência ao dano desse ataque. Usos = mod. Con (mín. 1), recuperados em descanso longo." }
      ],
      10: [
        { nome: "Segurar a Linha", descricao: "Criaturas que se moverem 1,5 m ou mais dentro do seu alcance provocam ataque de oportunidade; se o ataque de oportunidade acertar, a velocidade da criatura cai para 0 até o fim do turno." }
      ],
      15: [
        { nome: "Investida Feroz", descricao: "1 vez por turno, se mover pelo menos 3 m em linha reta antes de atacar e acertar, o alvo faz teste de For (CD 8 + bônus de proficiência + For) ou cai no chão." }
      ],
      18: [
        { nome: "Defensor Vigilante", descricao: "Ganha 1 reação especial por turno de cada outra criatura, usável apenas para ataques de oportunidade (além da reação normal)." }
      ]
    }
  },
  "guerreiro-cavaleiro-arcano": {
    id: "guerreiro-cavaleiro-arcano",
    classeBase: "guerreiro",
    nome: "Cavaleiro Arcano",
    fonte: "PHB",
    nivel: 3,
    descricao: "Um guerreiro que combina combate marcial com magia arcana, focado em abjuração e evocação.",
    features: {
      3: [
        { nome: "Conjuração", descricao: "Você aprende magias de mago (foco em abjuração e evocação)."},
        { nome: "Vínculo com Arma", descricao: "Ritual de 1 hora vincula até 2 armas; a arma vinculada não pode ser desarmada (salvo se ficar incapacitado); com uma ação bônus, pode teletransportá-la de volta à mão se estiver no mesmo plano."}
      ],
      7: [
        { nome: "Magia de Guerra", descricao:"Após conjurar truque, pode fazer um ataque como ação bônus."}
      ],
      10: [
        { nome: "Golpe Arcano", descricao: "Criatura atingida por seu ataque com arma tem desvantagem no próximo teste de resistência contra sua magia, até o fim do seu próximo turno."}
      ],
      15: [
        { nome: "Carga Arcana", descricao: "Ao usar Surto de Ação, pode se teletransportar até 9 m para um espaço visível e desocupado, antes ou depois da ação extra."}
      ],
      18: [
        { nome: "Magia de Guerra Aprimorada", descricao: "Ao usar a ação para conjurar uma magia, pode fazer 1 ataque com arma como ação bônus."}
      ]
    }
  },
  "guerreiro-cavaleiro-do-eco": {
    id: "guerreiro-cavaleiro-do-eco",
    classeBase: "guerreiro",
    nome: "Cavaleiro do Eco",
    fonte: "EGtW",
    nivel: 3,
    descricao: "Manipula ecos temporais de si mesmo para lutar em múltiplos lugares.",
    features: {
      3: [
        { nome: "Manifestar Eco", descricao: "Ação bônus: manifesta um eco (imagem translúcida de você) em espaço desocupado e visível a até 4,5 m. Eco: CA 14 + bônus de proficiência, 1 PV, imune a condições, usa seus bônus de resistência; ocupa espaço; você pode movê-lo até 9 m por turno sem ação; é destruído se ficar a mais de 9 m de você ao fim do turno, ou quando você manifesta outro, o dissipa (ação bônus) ou fica inconsciente." },
        { nome: "Troca de Lugar", descricao: "Como ação bônus, troca de lugar com o eco, gastando 4,5 m de movimento." },
        { nome: "Liberar Encarnação", descricao: "Quando usa a ação de Ataque, pode fazer 1 ataque corpo a corpo extra a partir da posição do eco.", detalhes: ["Usos = mod. Con (mín. 1), recuperados em descanso longo."] },
      ],
      7: [
        { nome: "Avatar do Eco", descricao: "Ação: transfere a consciência para o eco por 10 min (vê e ouve por ele; o corpo fica inconsciente e surdo/cego); pode terminar a qualquer momento; o eco pode ficar a até 300 m sem ser destruído." },
      ],
      10: [
        { nome: "Mártir das Sombras", descricao: "Reação antes da jogada de ataque: teleporta o eco para até 1,5 m de outra criatura visível que seria alvo de um ataque, e o eco sofre o ataque no lugar dela. 1 uso por descanso curto ou longo." },
      ],
      15: [
        { nome: "Recuperar Potencial", descricao: "Quando o eco é destruído por dano, você ganha PV temporário = 1d6 + mod. Con (só se não tiver PV temporário). Usos = mod. Con (mín. 1), recuperados em descanso longo." },
      ],
      18: [
        { nome: "Legião de Um", descricao: "Manifestar Eco cria 2 ecos de uma vez; ao rolar iniciativa sem usos de Liberar Encarnação, recupera 1 uso." }
      ]
    }
  },
  "guerreiro-cavaleiro-runico": {
    id: "guerreiro-cavaleiro-runico",
    classeBase: "guerreiro",
    nome: "Cavaleiro Rúnico",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Um guerreiro que usa runas mágicas antigas para ganhar poderes sobrenaturais e força colossal.",
    features: {
      3: [
        { nome: "Entalhador de Runas", descricao: "Você aprende runas mágicas com efeitos passivos e ativos."},
        { nome: "Poder do Gigante", descricao: "Ação bônus, por 1 minuto: se for menor que Grande, vira Grande; vantagem em testes e resistências de For; 1 vez por turno, ao acertar com arma ou ataque desarmado, causa +1d6 de dano extra. Usos = bônus de proficiência, recuperados em descanso longo."},
      ],
      7: [
        { nome: "Escudo Rúnico", descricao: "Reação quando outra criatura visível a até 18 m é atingida por ataque: força o atacante a rolar novamente e aceitar o novo resultado. Usos = bônus de proficiência, recuperados em descanso longo." },
      ],
      10: [
        { nome: "Grande Estatura", descricao: "Ao ganhar, rola 3d4 e aumenta a altura nesse número de polegadas (permanente); o dano extra do Poder do Gigante sobe para 1d8." },
      ],
      15: [
        { nome: "Mestre das Runas", descricao: "Cada runa conhecida pode ser ativada 2 vezes (antes: 1); recupera os usos em descanso curto ou longo." },
      ],
      18: [
        { nome: "Colosso Rúnico", descricao: "O dano extra do Poder do Gigante sobe para 1d10; ao usar, pode virar Enorme (em vez de Grande) e o alcance aumenta em 1,5 m." },
      ]
    },
    runas: {
      total: {
        3: 2,
        7: 3,
        10: 4,
        15: 5
      },
      lista: {
        3: [
          {
            nome: "Runa de Fogo",
            descricao: "Passivo: dobra o bônus de proficiência em testes com ferramentas nas quais é proficiente. Ativo: causa dano de fogo extra e prende o alvo em correntes flamejantes."
          },
          {
          nome: "Runa de Pedra",
          descricao: "Passivo: vantagem em testes de Insight e visão no escuro. Ativo: encanta uma criatura, deixando-a incapacitada."
          },
          {
          nome: "Runa de Nuvem",
          descricao: "Passivo: vantagem em Enganação e Prestidigitação. Ativo: redireciona um ataque para outro alvo."
          },
          {
          nome: "Runa de Gelo",
          descricao: "Passivo: vantagem em Adestrar Animais e Intimidação. Ativo: concede +2 em testes e salvaguardas de Força e Constituição por 10 minutos."
          }
        ],
        7: [
          {
          nome: "Runa de Colina",
          descricao: "Passivo: vantagem em resistências contra veneno; resistência a dano de veneno. Ativo: resistência a dano físico por 1 minuto."
          },
          {
          nome: "Runa da Tempestade",
          descricao: "Passivo: vantagem em testes de Inteligência (Arcanismo); não pode ser surpreendido enquanto consciente. Ativo: concede vantagem/desvantagem em ataques ou testes próximos."
          }
        ]
      },

      regra: "Você conhece 2 runas no nível 3 e aprende mais uma nos níveis 7, 10 e 15. Cada runa possui um efeito passivo permanente e um efeito ativo que pode ser usado uma vez por descanso curto ou longo."
    }
  },
  "guerreiro-guerreiro-psiquico": {
    id: "guerreiro-guerreiro-psiquico",
    classeBase: "guerreiro",
    nome: "Guerreiro Psíquico",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Utiliza energia psíquica para atacar, defender e manipular objetos.",
    features: {
      3: [
        { nome: "Poder Psiônico", descricao: "Ganha dados de energia psiônica: quantidade = 2 × bônus de proficiência; dado começa em d6, cresce para d8 no nv 5, d10 no nv 11, d12 no nv 17. Recupera todos em descanso longo; com uma ação bônus, recupera 1 dado gasto (1 vez por descanso curto ou longo)." },
        { nome: "Golpe Psiônico", descricao: "1 vez por turno, ao acertar e causar dano com arma a alvo a até 9 m, pode gastar 1 dado psiônico para causar dano de energia extra = dado + mod. Int." },
        { nome: "Campo Protetor", descricao: "Reação quando você ou outra criatura visível a até 9 m sofre dano: gasta 1 dado psiônico e reduz o dano em dado + mod. Int (mín. 1)." },
        { nome: "Movimento Telecinético", descricao: "Ação: move um objeto de tamanho Grande ou menor ou uma criatura voluntária (que não você) a até 9 m, para outro espaço visível a até 9 m. 1 uso por descanso curto ou longo, ou gastando 1 dado psiônico." },
      ],
      7: [
        { nome: "Salto Movido a Psi", descricao: "Ação bônus: ganha velocidade de voo igual ao dobro do deslocamento até o fim do turno. 1 uso por descanso curto ou longo, ou gastando 1 dado psiônico." },
        { nome: "Impulso Telecinético", descricao: "Ao causar dano com Golpe Psiônico, o alvo faz teste de For (CD 8 + prof. + Int) ou cai no chão ou é movido até 3 m horizontalmente." },
      ],
      10: [
        { nome: "Mente Protegida", descricao: "Resistência a dano psíquico; no início do turno, se estiver enfeitiçado ou amedrontado, pode gastar 1 dado psiônico para encerrar esses efeitos em si." },
      ],
      15: [
        { nome: "Baluarte de Força", descricao: "Ação bônus: escolhe um número de criaturas visíveis a até 9 m igual ao mod. Int (mín. 1); cada uma ganha meia cobertura (+2 CA e +2 em testes de Des) por 1 minuto. 1 uso por descanso longo, ou gastando 1 dado psiônico." },
      ],
      18: [
        { nome: "Mestre Telecinético", descricao: "Pode conjurar Telecinesia sem componentes (atributo Int); em cada turno de concentração, pode fazer 1 ataque com arma como ação bônus. 1 uso por descanso longo, ou gastando 1 dado psiônico." }
      ]
    }
  },
  "guerreiro-mestre-de-batalha": {
    id: "guerreiro-mestre-de-batalha",
    classeBase: "guerreiro",
    nome: "Mestre de Batalha",
    fonte: "PHB",
    nivel: 3,
    descricao: "Um estrategista que utiliza manobras táticas e dados de superioridade para controlar o campo de batalha.",
    features: {
      3: [
        { nome: "Superioridade em Combate", descricao: "Aprende 3 manobras; ganha 4 dados de superioridade d8 (5 no nv 7, 6 no nv 15; viram d10 no nv 10 e d12 no nv 18). CD da manobra = 8 + bônus de proficiência + mod. For ou Des (o maior). Recupera os dados gastos em descanso curto ou longo. Só pode usar 1 manobra por ataque.", detalhes: ["Aprende +2 manobras no nv 7 (total 5), +2 no nv 10 (total 7) e +2 no nv 15 (total 9). Pode trocar uma manobra ao aprender novas."] },
        { nome: "Estudante da Guerra", descricao: "Ganha proficiência em uma ferramenta artesanal." }
      ],
      7: [
        { nome: "Conhecer o Inimigo", descricao: "Após observar ou interagir por 1 minuto com uma criatura fora de combate, o Mestre revela 2 comparações (maior/menor/igual): For, Des, Con, CA, PV atual, nível total de classe, nível de Guerreiro." }
      ],
      10: [
        { nome: "Superioridade Aprimorada", descricao: "Seus dados de superioridade tornam-se d10." }
      ],
      15: [
        { nome: "Implacável", descricao: "Recupera um dado de superioridade se iniciar combate sem nenhum." }
      ],
      18: [
        {nome: "Superioridade Suprema", descricao: "Dados de superioridade tornam-se d12." }
      ]
    }
  },
  "guerreiro-porta-estandarte": {
    id: "guerreiro-porta-estandarte",
    classeBase: "guerreiro",
    nome: "Porta-Estandarte",
    fonte: "SCAG",
    nivel: 3,
    descricao: "Líder marcial que mantém aliados firmes em batalha por meio de bravura, comando e presença régia.",
    features: {
      3: [
        { nome: "Grito de Incentivo", descricao: "Ao usar Retomar Fôlego, até 3 aliados a até 18 m que possam ver ou ouvir você recuperam PV igual ao seu nível de Guerreiro." }
      ],
      7: [
        { nome: "Emissário Real", descricao: "Ganha proficiência em Persuasão (ou outra perícia de Carisma se já tiver); dobra o bônus de proficiência em testes de Persuasão." }
      ],
      10: [
        { nome: "Surto Inspirador", descricao: "Ao usar Surto de Ação, permite que um aliado faça um ataque com a própria reação." }
      ],
      15: [
        { nome: "Baluarte", descricao: "Ao usar Indomável para repetir resistência de Int, Sab ou Car, 1 aliado a até 18 m que falhou no mesmo efeito pode repetir também." }
      ],
      18: [
        { nome: "Surto Inspirador Aprimorado", descricao: "Seu Surto Inspirador passa a permitir que dois aliados ataquem em vez de um." }
      ]
    }
  },
  "guerreiro-samurai": {
    id: "guerreiro-samurai",
    classeBase: "guerreiro",
    nome: "Samurai",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Um guerreiro disciplinado que utiliza determinação e foco para superar desafios em combate.",
    features: {
      3: [
        { nome: "Proficiência Adicional", descricao: "Ganha proficiência em História, Intuição, Atuação ou Persuasão; ou aprende um idioma à escolha." },
        { nome: "Espírito de Luta", descricao: "Ação bônus: todos os ataques com arma neste turno têm vantagem; ganha 5 PV temporários (10 no nv 10, 15 no nv 15). 3 usos, recuperados em descanso longo." },
      ],
      7: [
        { nome: "Cortesão Elegante", descricao: "Soma o mod. Sab a testes de Carisma (Persuasão); ganha proficiência em resistência de Sabedoria (ou Int ou Car, se já tiver)." },
      ],
      10: [{ nome: "Espírito Incansável", descricao: "Recupera uso de Espírito de Luta ao rolar iniciativa." },
      ],
      15: [
        { nome: "Golpe Rápido", descricao: "1 vez por turno, ao fazer a ação de Ataque com vantagem em uma jogada contra um alvo, pode abrir mão da vantagem para fazer 1 ataque extra contra o mesmo alvo." },
      ],
      18: [
        { nome: "Força Antes da Morte", descricao: "Reação ao sofrer dano que o reduziria a 0 PV (sem matá-lo instantaneamente): adia a inconsciência e ganha imediatamente 1 turno extra; se sofrer dano com 0 PV nesse turno, conta como falha em teste de morte normalmente; ao fim do turno extra, se ainda tiver 0 PV, cai inconsciente. 1 uso por descanso longo." }
      ]
    }
  },

// ===== LADINO =====
  "ladino-assassino": {
    id: "ladino-assassino",
    classeBase: "ladino",
    nome: "Assassino",
    fonte: "PHB",
    nivel: 3,
    descricao: "Especialista em eliminar alvos rapidamente.",
    features: {
      3: [
        { nome: "Assassinar", descricao: "Vantagem contra inimigos que não agiram e críticos em surpresas." }
      ],
      9: [
        { nome: "Infiltração Especialista", descricao: "Cria identidades falsas." }
      ],
      13: [
        { nome: "Impostor", descricao: "Imita aparência e voz perfeitamente." }
      ],
      17: [
        { nome: "Golpe Mortal", descricao: "Dobra dano contra alvos surpresos." }
      ]
    }
  },
  "ladino-batedor": {
    id: "ladino-batedor",
    classeBase: "ladino",
    nome: "Batedor",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Especialista em mobilidade e exploração.",
    features: {
      3: [
        { nome: "Escaramuçador", descricao: "Move-se como reação ao ser ameaçado." },
        { nome: "Sobrevivente", descricao: "Ganha perícias em natureza e sobrevivência." }
      ],
      9: [
        { nome: "Mobilidade Superior", descricao: "Aumenta deslocamento." }
      ],
      13: [
        { nome: "Emboscador", descricao: "Vantagem no primeiro turno." }
      ],
      17: [
        { nome: "Golpe Súbito", descricao: "Ataque adicional em combate." }
      ]
    }
  },
  "ladino-duelista": {
    id: "ladino-duelista",
    classeBase: "ladino",
    nome: "Espadachim",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Duelista veloz e ousado que usa charme, mobilidade e confiança para dominar o combate singular.",
    features: {
      3: [
        { nome: "Passos Elegantes", descricao: "Criaturas atacadas por você não podem realizar ataques de oportunidade contra você no mesmo turno." },
        { nome: "Audácia Rasteira", descricao: "Recebe bônus de iniciativa e pode aplicar Ataque Furtivo em duelos corpo a corpo mais facilmente." }
      ],
      9: [
        { nome: "Panache", descricao: "Usa seu carisma para provocar um inimigo ou encantar socialmente outras criaturas." }
      ],
      13: [
        { nome: "Manobra Elegante", descricao: "Como ação bônus, recebe vantagem em testes de Acrobacia ou Atletismo no mesmo turno." }
      ],
      17: [
        { nome: "Mestre Duelista", descricao: "Se errar um ataque, pode repetir a rolagem uma vez por descanso curto ou longo." }
      ]
    }
  },
  "ladino-faca-alma": {
    id: "ladino-faca-alma",
    classeBase: "ladino",
    nome: "Faca d'Alma",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Utiliza poder psíquico em combate.",
    features: {
      3: [
        { nome: "Lâminas Psíquicas", descricao: "Cria armas mentais para atacar." }
      ],
      9: [
        { nome: "Energia Psíquica", descricao: "Usa dados psíquicos para bônus." }
      ],
      13: [
        { nome: "Véu Psíquico", descricao: "Fica invisível temporariamente." }
      ],
      17: [
        { nome: "Golpe Mental", descricao: "Causa dano psíquico massivo." }
      ]
    }
  },
  "ladino-fantasma": {
    id: "ladino-fantasma",
    classeBase: "ladino",
    nome: "Fantasma",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Conectado ao mundo dos mortos.",
    features: {
      3: [
        { nome: "Sussurros dos Mortos", descricao: "Ganha proficiências temporárias." },
        { nome: "Lamentos", descricao: "Causa dano extra a outro alvo." }
      ],
      9: [
        { nome: "Alma Errante", descricao: "Interage com espíritos." }
      ],
      13: [
        { nome: "Forma Fantasmagórica", descricao: "Move-se através de objetos." }
      ],
      17: [
        { nome: "Morte Roubada", descricao: "Evita morte ao consumir almas." }
      ]
    }
  },
  "ladino-inquiridor": {
    id: "ladino-inquiridor",
    classeBase: "ladino",
    nome: "Inquiridor",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Especialista em detectar mentiras e fraquezas.",
    features: {
      3: [
        { nome: "Olho para Fraqueza", descricao: "Detecta pontos fracos do inimigo." },
        { nome: "Detector de Mentiras", descricao: "Percebe enganos facilmente." }
      ],
      9: [
        { nome: "Leitura de Movimento", descricao: "Prevê ações inimigas." }
      ],
      13: [
        { nome: "Olho Impecável", descricao: "Detecta invisíveis." }
      ],
      17: [
        { nome: "Mente Superior", descricao: "Domina leitura de combate." }
      ]
    }
  },
  "ladino-ladrao": {
    id: "ladino-ladrao",
    classeBase: "ladino",
    nome: "Ladrão",
    fonte: "PHB",
    nivel: 3,
    descricao: "Especialista em furtividade e roubo.",
    features: {
      3: [
        { nome: "Mãos Rápidas", descricao: "Usa ação bônus para objetos." },
        { nome: "Escalada Ágil", descricao: "Escala mais rápido." }
      ],
      9: [
        { nome: "Furtividade Suprema", descricao: "Melhora furtividade." }
      ],
      13: [
        { nome: "Uso de Dispositivos", descricao: "Usa itens mágicos facilmente." }
      ],
      17: [
        { nome: "Reflexos Rápidos", descricao: "Age duas vezes no primeiro turno." }
      ]
    }
  },
  "ladino-mentor": {
    id: "ladino-mentor",
    classeBase: "ladino",
    nome: "Mestre das Intrigas",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Manipulador, falsário e estrategista que domina disfarces, leitura social e táticas sutis.",
    features: {
      3: [
        { nome: "Mestre da Intriga", descricao: "Recebe proficiências sociais, aprende imitar fala e gestos e cria disfarces convincentes." },
        { nome: "Mestre da Tática", descricao: "Usa a ação Ajudar à distância e com mais eficiência tática." }
      ],
      9: [
        { nome: "Manipulador Perspicaz", descricao: "Observa uma criatura para descobrir como suas capacidades se comparam às suas." }
      ],
      13: [
        { nome: "Desvio", descricao: "Redireciona um ataque para outra criatura quando um inimigo erra você." }
      ],
      17: [
        { nome: "Alma da Enganação", descricao: "Sua mente e intenções se tornam muito mais difíceis de ler magicamente." }
      ]
    }
  },
  "ladino-trapaceiro-arcano": {
    id: "ladino-trapaceiro-arcano",
    classeBase: "ladino",
    nome: "Trapaceiro Arcano",
    fonte: "PHB",
    nivel: 3,
    descricao: "Combina magia com furtividade.",
    features: {
      3: [
        { nome: "Conjuração", descricao: "Aprende magias de mago." },
        { nome: "Mão Mágica Aprimorada", descricao: "Mão invisível mais poderosa." }
      ],
      9: [
        { nome: "Emboscada Mágica", descricao: "Alvos têm desvantagem contra suas magias." }
      ],
      13: [
        { nome: "Enganador Versátil", descricao: "Distrai com ilusões." }
      ],
      17: [
        { nome: "Ladrão de Magia", descricao: "Rouba magias inimigas." }
      ]
    }
  },

// ===== MAGO =====
  "mago-cronurgista": {
    id: "mago-cronurgista",
    classeBase: "mago",
    nome: "Cronurgista",
    fonte: "EGtW",
    nivel: 2,
    descricao: "Manipula o fluxo do tempo e altera probabilidades.",
    features: {
      2: [
        { nome: "Consciência Temporal", descricao: "Adiciona INT na iniciativa." },
        { nome: "Retroceder Momento", descricao: "Reação para forçar rerrolagem (INT usos/descanso longo)." }
      ],
      6: [
        { nome: "Estase Momentânea", descricao: "Incapacita criatura por 1 turno (CON evita)." }
      ],
      10: [
        { nome: "Aceleração Arcana", descricao: "Magia vira ação bônus (1/descanso curto)." }
      ],
      14: [
        { nome: "Fragmentar Linha Temporal", descricao: "Ignora falha ou dano (1/descanso longo)." }
      ]
    }
  },
  "mago-abjuracao": {
    id: "mago-abjuracao",
    classeBase: "mago",
    nome: "Escola da Abjuração",
    fonte: "PHB",
    nivel: 2,
    descricao: "Especialistas em proteção e negação de magia.",
    features: {
      2: [
        { nome: "Proteção Arcana", descricao: "Cria escudo mágico ao conjurar abjuração." }
      ],
      6: [
        { nome: "Proteção Projetada", descricao: "Escudo pode proteger aliados." }
      ],
      10: [
        { nome: "Melhoria na Abjuração", descricao: "Bônus em testes contra magia." }
      ],
      14: [
        { nome: "Resistência à Magia", descricao: "Vantagem contra magias." }
      ]
    }
  },
  "mago-adivinhacao": {
    id: "mago-adivinhacao",
    classeBase: "mago",
    nome: "Escola da Adivinhação",
    fonte: "PHB",
    nivel: 2,
    descricao: "Magos que manipulam o destino e preveem o futuro.",
    features: {
      2: [
        { nome: "Presságio", descricao: "Role 2d20 após descanso longo e substitua resultados." }
      ],
      6: [
          { nome: "Adivinhação Especializada", descricao: "Recupera espaço ao conjurar magia de adivinhação." }
      ],
      10: [
        { nome: "Terceiro Olho", descricao: "Ganha sentidos mágicos temporários." }
      ],
      14: [
        { nome: "Grande Presságio", descricao: "Aumenta uso de Presságio para 3 dados." }
      ]
    }
  },
  "mago-conjuracao": {
    id: "mago-conjuracao",
    classeBase: "mago",
    nome: "Escola da Conjuração",
    fonte: "PHB",
    nivel: 2,
    descricao: "Especialistas em invocar criaturas e objetos.",
    features: {
      2: [
        { nome: "Conjuração Menor", descricao: "Cria objeto não mágico temporário." }
      ],
      6: [
        { nome: "Transporte Benigno", descricao: "Teleporte curto como ação." }
      ],
      10: [
        { nome: "Foco em Conjuração", descricao: "Conjurações não perdem concentração facilmente." }
      ],
      14: [
        { nome: "Conjuração Duradoura", descricao: "Invocações ganham mais PV." }
      ]
    }
  },
  "mago-evocacao": {
    id: "mago-evocacao",
    classeBase: "mago",
    nome: "Escola da Evocação",
    fonte: "PHB",
    nivel: 2,
    descricao: "Especialistas em magia destrutiva.",
    features: {
      2: [
        { nome: "Esculpir Magia", descricao: "Aliados passam automaticamente em salvaguardas." }
      ],
      6: [
        { nome: "Truque Potente", descricao: "Truques causam dano mesmo com sucesso do alvo." }
      ],
      10: [
        { nome: "Evocação Potente", descricao: "Adiciona INT ao dano." }
      ],
      14: [
        { nome: "Sobrecarga", descricao: "Maximiza dano de magia (1/descanso longo)." }
      ]
    }
  },
  "mago-ilusao": {
    id: "mago-ilusao",
    classeBase: "mago",
    nome: "Escola da Ilusão",
    fonte: "PHB",
    nivel: 2,
    descricao: "Manipulam percepção e realidade.",
    features: {
      2: [
        { nome: "Ilusão Aprimorada", descricao: "Ganha truque adicional e melhora ilusões." }
      ],
      6: [
        { nome: "Maleabilidade", descricao: "Altera ilusões ativas." }
      ],
      10: [
        { nome: "Ilusão Ilusória", descricao: "Cria ilusões parcialmente reais." }
      ],
      14: [
        { nome: "Realidade Ilusória", descricao: "Torna parte da ilusão real." }
      ]
    }
  },
  "mago-necromancia": {
    id: "mago-necromancia",
    classeBase: "mago",
    nome: "Escola da Necromancia",
    fonte: "PHB",
    nivel: 2,
    descricao: "Manipulam morte e energia vital.",
    features: {
      2: [
        { nome: "Ceifador", descricao: "Cura ao matar criaturas com magia." }
      ],
      6: [
        { nome: "Servos Mortos-Vivos", descricao: "Fortalece mortos-vivos criados." }
      ],
      10: [
        { nome: "Resistência Necrótica", descricao: "Resistência a dano necrótico." }
      ],
      14: [
        { nome: "Comandar Mortos", descricao: "Controla mortos-vivos inimigos." }
      ]
    }
  },
  "mago-transmutacao": {
    id: "mago-transmutacao",
    classeBase: "mago",
    nome: "Escola da Transmutação",
    fonte: "PHB",
    nivel: 2,
    descricao: "Alteram matéria e forma.",
    features: {
      2: [
        { nome: "Alquimia Menor", descricao: "Transforma materiais simples." }
      ],
      6: [
        { nome: "Pedra do Transmutador", descricao: "Cria pedra com bônus passivos." }
      ],
      10: [
        { nome: "Moldar Forma", descricao: "Transformação corporal limitada." }
      ],
      14: [
        { nome: "Transmutação Suprema", descricao: "Grandes transformações mágicas." }
      ]
    }
  },
  "mago-encantamento": {
    id: "mago-encantamento",
    classeBase: "mago",
    nome: "Escola do Encantamento",
    fonte: "PHB",
    nivel: 2,
    descricao: "Manipulam mentes e emoções.",
    features: {
      2: [
        { nome: "Olhar Hipnótico", descricao: "Encanta criatura com ação." }
      ],
      6: [
        { nome: "Encantamento Instintivo", descricao: "Redireciona ataques." }
      ],
      10: [
        { nome: "Encantamento Dividido", descricao: "Afeta múltiplos alvos." }
      ],
      14: [
        { nome: "Memória Alterada", descricao: "Apaga lembranças." }
      ]
    }
  },
  "mago-graviturgista": {
    id: "mago-graviturgista",
    classeBase: "mago",
    nome: "Graviturgista",
    fonte: "EGtW",
    nivel: 2,
    descricao: "Manipula gravidade e forças físicas.",
    features: {
      2: [
        { nome: "Ajuste de Densidade", descricao: "Altera peso e velocidade." }
      ],
      6: [
        { nome: "Poço Gravitacional", descricao: "Ao atingir uma criatura com magia, quando ela falha contra sua magia ou quando uma criatura aceita sua magia, pode movê-la 1,5 metro para um espaço livre." }
      ],
      10: [
        { nome: "Pressão Intensa", descricao: "Aumenta dano e controle." }
      ],
      14: [
        { nome: "Colapso Gravitacional", descricao: "Área de gravidade esmagadora." }
      ]
    }
  },
  "mago-lamina-cantante": {
    id: "mago-lamina-cantante",
    classeBase: "mago",
    nome: "Lâmina Cantante",
    fonte: "SCAG",
    nivel: 2,
    descricao: "Combina magia e combate corpo a corpo.",
    features: {
      2: [
        { nome: "Treinamento em Guerra e Canção", descricao: "Ganha proficiência com armadura leve e escolhe uma arma corpo a corpo de uma mão para ganhar proficiência." },
        { nome: "Canção da Lâmina", descricao: "Bônus em CA, velocidade e concentração." }
      ],
      6: [
        { nome: "Ataque Extra", descricao: "Ataca duas vezes." }
      ],
      10: [
        { nome: "Defesa Arcana", descricao: "Reduz dano com reação." }
      ],
      14: [
        { nome: "Canção da Vitória", descricao: "Adiciona INT ao dano." }
      ]
    }
  },
  "mago-guerra": {
    id: "mago-guerra",
    classeBase: "mago",
    nome: "Mago de Guerra",
    fonte: "XGtE",
    nivel: 2,
    descricao: "Especialista em combate arcano.",
    features: {
      2: [
        { nome: "Reflexos Arcanos", descricao: "Bônus em iniciativa." },
        { nome: "Deflexão Arcana", descricao: "Reação para ganhar bônus em CA ou salvaguarda." }
      ],
      6: [
        { nome: "Surto de Poder", descricao: "Armazena surtos ao encerrar magias com Contramágica ou Dissipar Magia e pode gastar um para causar dano energético adicional igual à metade do nível de mago." }
      ],
      10: [
        { nome: "Escudo Durável", descricao: "Mantém concentração melhor." }
      ],
      14: [
        { nome: "Sobrecarregar Magia", descricao: "Dano extra massivo." }
      ]
    }
  },
  "mago-escribas": {
    id: "mago-escribas",
    classeBase: "mago",
    nome: "Ordem dos Escribas",
    fonte: "TCoE",
    nivel: 2,
    descricao: "Magos ligados ao conhecimento puro e grimórios vivos.",
    features: {
      2: [
        { nome: "Mente Desperta", descricao: "Conjura através do grimório." }
      ],
      6: [
        { nome: "Manifestar Mente", descricao: "Grimório ganha forma." }
      ],
      10: [
        { nome: "Maestria de Pergaminhos", descricao: "Cria pergaminhos rapidamente." }
      ],
      14: [
        { nome: "Grimório Supremo", descricao: "Evita morte destruindo o livro." }
      ]
    }
  },

// ===== MONGE =====
  "monge-alma-solar": {
    id: "monge-alma-solar",
    classeBase: "monge",
    nome: "Caminho da Alma Solar",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Canaliza ki em rajadas radiantes e explosões de luz solar concentrada.",
    features: {
      3: [
        { nome: "Raio Solar Radiante", descricao: "Novo ataque na ação Atacar: ataque mágico à distância, alcance 9 m, proficiente, soma mod. DES ao ataque e ao dano; dano radiante igual ao dado de Artes Marciais. Ao usar Atacar com esse ataque, pode gastar 1 ki para fazê-lo 2 vezes como ação bônus." }
      ],
      6: [
        { nome: "Golpe do Arco Ardente", descricao: "Logo após a ação Atacar, gaste 2 ki para conjurar Mãos Flamejantes como ação bônus; pode gastar ki extra para elevar a magia (+1 nível por ki), com teto total de ki igual à metade do seu nível de Monge." }
      ],
      11: [
        { nome: "Explosão Solar Ardente", descricao: "Ação: orbe até 45 m, esfera de 6 m de raio; salvaguarda de CON (CD de ki) ou 2d6 de dano radiante (sem metade em sucesso). Pode gastar até +3 ki, cada um soma +2d6 (máx. 8d6). Sem custo base de ki." }
      ],
      17: [
        { nome: "Escudo Solar", descricao: "Emite luz forte em 9 m e luz fraca por mais 9 m (apagar/restaurar com ação bônus). Se uma criatura o acertar com ataque corpo a corpo enquanto a luz brilha, pode usar sua reação para causar dano radiante igual a 5 + mod. SAB." }
      ]
    }
  },
  "monge-forma-astral": {
    id: "monge-forma-astral",
    classeBase: "monge",
    nome: "Caminho da Forma Astral",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Manifesta um corpo astral.",
    features: {
      3: [
        { nome: "Braços do Eu Astral", descricao: "Ação bônus + 1 ki: invoca os braços por 10 minutos. Ao invocar, cada criatura à escolha visível a até 3 m faz salvaguarda de DES (CD de ki) ou sofre dano de energia igual a 2 rolagens do dado de Artes Marciais. Enquanto ativos: pode usar mod. SAB em vez de FOR em testes e salvaguardas de FOR; golpes desarmados com os braços têm alcance +1,5 m, podem usar mod. SAB em ataque e dano e causam dano de energia." }
      ],
      6: [
        { nome: "Semblante do Eu Astral", descricao: "Ação bônus (ou parte da ação bônus dos braços) + 1 ki, por 10 minutos: vê normalmente em escuridão mágica e não mágica até 36 m; vantagem em Intuição e Intimidação; pode falar só para 1 criatura visível a até 18 m." }
      ],
      11: [
        { nome: "Corpo do Eu Astral", descricao: "Com braços e semblante ativos, o corpo aparece: reação ao sofrer dano ácido, frio, fogo, energia, elétrico ou trovejante reduz o dano em 1d10 + mod. SAB (mín. 1); 1 vez por turno, ao acertar com os braços, causa dano extra igual ao dado de Artes Marciais." }
      ],
      17: [
        { nome: "Eu Astral Despertado", descricao: "Ação bônus + 5 ki: invoca braços, semblante e corpo despertos por 10 minutos; +2 na CA; com Ataque Extra, pode fazer 3 ataques em vez de 2 se todos forem com os braços astrais." }
      ]
    }
  },
  "monge-misericordia": {
    id: "monge-misericordia",
    classeBase: "monge",
    nome: "Caminho da Misericórdia",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Equilibra cura e dano.",
    features: {
      3: [
        { nome: "Instrumentos da Misericórdia", descricao: "Ganha proficiência em Intuição e Medicina e em kit de herbalismo; ganha uma máscara especial." },
        { nome: "Mão da Cura", descricao: "Ação + 1 ki: toque uma criatura e restaure PV iguais ao dado de Artes Marciais + mod. SAB. Na Rajada de Golpes, pode substituir 1 golpe desarmado por Mão da Cura sem gastar o ki da cura." },
        { nome: "Mão do Dano", descricao: "1 vez por turno, ao acertar um golpe desarmado, gaste 1 ki para causar dano necrótico extra igual ao dado de Artes Marciais + mod. SAB." }
      ],
      6: [
        { nome: "Toque Médico", descricao: "Mão da Cura também encerra doença, Cegueira, Surdez, Paralisia, Envenenamento ou Atordoamento; Mão do Dano pode impor Envenenado até o fim do próximo turno sem salvaguarda." }
      ],
      11: [
        { nome: "Rajada de Cura e Dano", descricao: "Na Rajada de Golpes, pode substituir cada golpe desarmado por Mão da Cura sem gastar o ki da cura; e pode usar Mão do Dano em um golpe da Rajada sem gastar o ki dela (ainda 1 vez por turno)." }
      ],
      17: [
        { nome: "Mão da Misericórdia Suprema", descricao: "Ação: toque um cadáver morto há até 24 horas e gaste 5 ki; ele volta à vida com PV iguais a 4d10 + mod. SAB, removendo cego, surdo, paralisado, envenenado e atordoado. 1 uso por descanso longo." }
      ]
    }
  },
  "monge-morte-ampla": {
    id: "monge-morte-ampla",
    classeBase: "monge",
    nome: "Caminho da Morte Longa",
    fonte: "SCAG",
    nivel: 3,
    descricao: "Estuda a morte para extrair poder, resistência e terror do instante final.",
    features: {
      3: [
        { nome: "Toque da Morte", descricao: "Ao reduzir uma criatura a até 1,5 m a 0 PV, ganha PV temporários iguais a mod. SAB + nível de Monge (mín. 1)." }
      ],
      6: [
        { nome: "Hora da Ceifa", descricao: "Ação: cada criatura a até 9 m que possa vê-lo faz salvaguarda de SAB (CD de ki) ou fica amedrontada de você até o fim do seu próximo turno. Sem custo de ki." }
      ],
      11: [
        { nome: "Domínio da Morte", descricao: "Ao cair a 0 PV, pode gastar 1 ki (sem ação) para ficar com 1 PV em vez disso." }
      ],
      17: [
        { nome: "Toque da Morte Longa", descricao: "Ação: toque uma criatura a até 1,5 m e gaste de 1 a 10 ki; salvaguarda de CON (CD de ki) ou sofre 2d10 de dano necrótico por ki gasto (máx. 20d10); em sucesso, metade." }
      ]
    }
  },
  "monge-palma-aberta": {
    id: "monge-palma-aberta",
    classeBase: "monge",
    nome: "Caminho da Palma Aberta",
    fonte: "PHB",
    nivel: 3,
    descricao: "Especialista em controle corporal.",
    features: {
      3: [
        { nome: "Técnica da Palma Aberta", descricao: "Ao acertar com um ataque da Rajada de Golpes, pode impor 1 efeito: salvaguarda de DES (CD de ki) ou cai no chão; salvaguarda de FOR (CD de ki) ou é empurrado até 4,5 m; ou não pode usar reações até o fim do seu próximo turno." }
      ],
      6: [
        { nome: "Integridade Corporal", descricao: "Ação: recupera PV igual a 3 × seu nível de Monge. 1 uso por descanso longo." }
      ],
      11: [
        { nome: "Tranquilidade", descricao: "Ao terminar um descanso longo, ganha o efeito de Santuário até o início do próximo descanso longo (pode terminar antes normalmente); CD = 8 + mod. SAB + proficiência." }
      ],
      17: [
        { nome: "Palma Vibrante", descricao: "Ao acertar um golpe desarmado, gaste 3 ki para iniciar vibrações que duram dias iguais ao seu nível de Monge; com uma ação (mesmo plano), encerra: salvaguarda de CON (CD de ki) ou o alvo cai a 0 PV; em sucesso, sofre 10d10 de dano necrótico. Só 1 criatura por vez." }
      ]
    }
  },
  "monge-sombras": {
    id: "monge-sombras",
    classeBase: "monge",
    nome: "Caminho das Sombras",
    fonte: "PHB",
    nivel: 3,
    descricao: "Manipula sombras e furtividade.",
    features: {
      3: [
        { nome: "Artes das Sombras", descricao: "Ação + 2 ki: conjura Escuridão, Visão no Escuro, Passos sem Pegadas ou Silêncio, sem componentes materiais. Também aprende o truque Ilusão Menor." }
      ],
      6: [
        { nome: "Passo Sombrio", descricao: "Em luz fraca ou escuridão, ação bônus: teleporta até 18 m para um espaço desocupado visível também em luz fraca ou escuridão; ganha vantagem no primeiro ataque corpo a corpo antes do fim do turno." }
      ],
      11: [
        { nome: "Manto das Sombras", descricao: "Ação, em luz fraca ou escuridão: fica invisível até atacar, conjurar uma magia ou estar em luz forte." }
      ],
      17: [
        { nome: "Oportunista", descricao: "Quando uma criatura a até 1,5 m é atingida por um ataque de outra criatura, pode usar sua reação para fazer 1 ataque corpo a corpo contra ela." }
      ]
    }
  },
  "monge-dragao": {
    id: "monge-dragao",
    classeBase: "monge",
    nome: "Caminho do Dragão Ascendente",
    fonte: "FTD",
    nivel: 3,
    descricao: "Canaliza poder dracônico.",
    features: {
      3: [
        { nome: "Discípulo Dracônico", descricao: "Ao causar dano com golpe desarmado, pode mudar o tipo para ácido, frio, fogo, elétrico ou veneno. Ao falhar em Intimidação ou Persuasão, pode usar sua reação para rolar de novo (se isso transformar a falha em sucesso, só de novo após descanso longo). Aprende Dracônico ou outro idioma à escolha." },
        { nome: "Sopro do Dragão", descricao: "Ao usar Atacar, pode substituir 1 ataque por uma exalação em cone de 6 m ou linha de 9 × 1,5 m, de ácido, frio, fogo, elétrico ou veneno; salvaguarda de DES (CD de ki) ou dano igual a 2 rolagens do dado de Artes Marciais (3 rolagens a partir do nv 11), metade em sucesso. Usos = bônus de proficiência por descanso longo; sem usos, pode gastar 2 ki por uso extra." }
      ],
      6: [
        { nome: "Asas Desdobradas", descricao: "Ao usar Passo do Vento, pode abrir asas espectrais até o fim do turno, com deslocamento de voo igual ao deslocamento terrestre. Usos = bônus de proficiência por descanso longo." }
      ],
      11: [
        { nome: "Aspecto da Serpe", descricao: "Ação bônus: aura de 3 m por 1 minuto, escolhendo 1 efeito: Presença Amedrontadora (ao criar e como ação bônus nos turnos seguintes, 1 criatura na aura faz salvaguarda de SAB, CD de ki, ou fica amedrontada de você por 1 minuto, repetindo no fim de cada turno dela) ou Resistência (você e aliados na aura têm resistência a 1 tipo escolhido entre ácido, frio, fogo, elétrico e veneno). 1 uso por descanso longo; usos extras custam 3 ki cada." }
      ],
      17: [
        { nome: "Aspecto Ascendente", descricao: "Ao usar Sopro do Dragão, gaste 1 ki para ampliar para cone de 18 m ou linha de 27 × 1,5 m e dano de 4 rolagens do dado de Artes Marciais. Percepção às cegas em 3 m. Ao ativar Aspecto da Serpe, qualquer número de criaturas visíveis na aura faz salvaguarda de DES (CD de ki) ou sofre 3d10 de ácido, frio, fogo, elétrico ou veneno (à escolha)." }
      ]
    }
  },
  "monge-kensei": {
    id: "monge-kensei",
    classeBase: "monge",
    nome: "Caminho do Kensei",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Especialista em armas.",
    features: {
      3: [
        { nome: "Armas do Kensei", descricao: "Registre as armas escolhidas pelo Caminho do Kensei no seletor de proficiências." },
        { nome: "Caminho do Kensei", descricao: "Escolha 2 tipos de arma (1 corpo a corpo e 1 à distância), simples ou marciais sem as propriedades pesada nem especial (arco longo é exceção válida); ganha proficiência e elas contam como armas de monge. +1 tipo nos nv 6, 11 e 17 (total 5)." },
        { nome: "Parada Ágil", descricao: "Se fizer um golpe desarmado como parte da ação Atacar segurando uma arma kensei corpo a corpo, ganha +2 na CA até o início do próximo turno (enquanto segurar a arma e não estiver incapacitado)." },
        { nome: "Tiro do Kensei", descricao: "Ação bônus: até o fim do turno, alvos atingidos por seus ataques à distância com arma kensei sofrem +1d4 de dano do tipo da arma. Sem custo de ki." },
        { nome: "Caminho do Pincel", descricao: "Ganha proficiência em suprimentos de calígrafo ou de pintor." }
      ],
      6: [
        { nome: "Um com a Lâmina", descricao: "Armas do Kensei contam como mágicas e, uma vez por turno, pode gastar 1 Ki para causar dano adicional igual ao dado de Artes Marciais." }
      ],
      11: [
        { nome: "Afiar Lâmina", descricao: "Ação bônus: gaste até 3 ki em uma arma kensei tocada; ela ganha bônus em ataque e dano igual ao ki gasto (+1 a +3) por 1 minuto ou até usar de novo." }
      ],
      17: [
        { nome: "Precisão Infalível", descricao: "Se errar um ataque com arma de monge no seu turno, pode rolar de novo; 1 vez por turno." }
      ]
    }
  },
  "monge-mestre-bebado": {
    id: "monge-mestre-bebado",
    classeBase: "monge",
    nome: "Caminho do Mestre Bêbado",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Luta com movimentos cambaleantes e imprevisíveis que confundem adversários e quebram formações.",
    features: {
      3: [
        { nome: "Proficiências Extras", descricao: "Ganha proficiência em Atuação e com ferramentas relacionadas a bebidas." },
        { nome: "Técnica do Bêbado", descricao: "Ao usar Rajada de Golpes, ganha o benefício de Desengajar e +3 m de deslocamento até o fim do turno." }
      ],
      6: [
        { nome: "Balanço Cambaleante", descricao: "Levantar-se de caído custa só 1,5 m de movimento. Quando uma criatura erra um ataque corpo a corpo contra você, pode gastar 1 ki como reação para fazer o ataque acertar outra criatura à sua escolha (exceto o atacante) visível a até 1,5 m de você." }
      ],
      11: [
        { nome: "Sorte do Bêbado", descricao: "Em teste de atributo, ataque ou salvaguarda com desvantagem, gaste 2 ki para cancelar a desvantagem daquela rolagem." }
      ],
      17: [
        { nome: "Frenesi Intoxicante", descricao: "A Rajada de Golpes pode fazer até 3 ataques adicionais (total 5), desde que cada ataque da Rajada mire uma criatura diferente neste turno." }
      ]
    }
  },
  "monge-quatro-elementos": {
    id: "monge-quatro-elementos",
    classeBase: "monge",
    nome: "Caminho dos Quatro Elementos",
    fonte: "PHB",
    nivel: 3,
    descricao: "Manipula elementos naturais.",
    features: {
      3: [
        { nome: "Discípulo dos Elementos", descricao: "Conhece Sintonia Elemental e 1 disciplina à escolha; aprende +1 disciplina nos nv 6, 11 e 17 (total 5, sendo 4 escolhidas). Ao aprender uma nova, pode substituir 1 disciplina conhecida.", detalhes: ["Disciplinas que conjuram magias não usam componentes materiais. A partir do nv 5, pode gastar ki extra para elevar a magia (+1 nível por ki extra); teto de ki total por magia: 3 (nv 5-8), 4 (nv 9-12), 5 (nv 13-16), 6 (nv 17-20)."] },
        { nome: "Sintonia Elemental", descricao: "Ação, sem custo: efeitos menores a até 9 m — criar faísca, vento, névoa ou rumor; acender ou apagar vela, tocha ou fogueira pequena; esfriar ou esquentar até 0,5 kg de material por 1 hora; moldar até um cubo de 30 cm de terra, fogo, água ou névoa por 1 minuto." }
      ],
      6: [{ nome: "Disciplina Elemental Adicional", descricao: "Aprende mais 1 disciplina (total 3 conhecidas, contando Sintonia Elemental)." }],
      11: [{ nome: "Disciplina Elemental Adicional", descricao: "Aprende mais 1 disciplina (total 4 conhecidas)." }],
      17: [{ nome: "Disciplina Elemental Adicional", descricao: "Aprende mais 1 disciplina (total 5 conhecidas)." }]
    }
  },

// ===== PALADINO =====
  "paladino-conquista": {
    id: "paladino-conquista",
    classeBase: "paladino",
    nome: "Juramento da Conquista",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Paladinos que impõem ordem através do medo e da força.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Canalizar Divindade", descricao: "Pode causar medo intenso ou garantir acerto em ataques." }
      ],
      7: [
        { nome: "Aura de Conquista", descricao: "Inimigos amedrontados têm velocidade reduzida a 0 e sofrem dano." }
      ],
      15: [
        { nome: "Espírito Invencível", descricao: "Resiste a dano enquanto estiver sob efeitos de medo." }
      ],
      20: [
        { nome: "Conquistador Invencível", descricao: "Ganha resistência a dano e ataques adicionais." }
      ]
    }
  },
  "paladino-coroa": {
    id: "paladino-coroa",
    classeBase: "paladino",
    nome: "Juramento da Coroa",
    fonte: "SCAG",
    nivel: 3,
    descricao: "Defensores da lei e da civilização.",
  features: {
    3: [
      { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
      { nome: "Canalizar Divindade", descricao: "Pode forçar inimigos a focarem em você ou curar aliados." }
    ],
    7: [
      { nome: "Lealdade Divina", descricao: "Usa a reação para sofrer no lugar de uma criatura a até 1,5 metro o dano que ela receberia." }
    ],
    15: [
      { nome: "Guarda Inabalável", descricao: "Reduz dano recebido por aliados." }
    ],
    20: [
      { nome: "Defensor Exemplar", descricao: "Protege aliados e intercepta ataques automaticamente." }
    ]
  }
  },
  "paladino-devocao": {
    id: "paladino-devocao",
    classeBase: "paladino",
    nome: "Juramento da Devoção",
    fonte: "PHB",
    nivel: 3,
    descricao: "Paladinos da devoção personificam os ideais de honestidade, coragem, compaixão, honra e dever.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Canalizar Divindade", descricao: "Pode usar armas sagradas ou expulsar criaturas profanas." }
      ],
      7: [
        { nome: "Aura de Devoção", descricao: "Aliados próximos não podem ser enfeitiçados." }
      ],
      15: [
        { nome: "Pureza de Espírito", descricao: "Está sempre sob efeito de Proteção contra o Bem e Mal." }
      ],
      20: [
        { nome: "Auréola Sagrada", descricao: "Emana luz divina, causa dano a inimigos e concede vantagem a aliados." }
      ]
    }
  },
  "paladino-gloria": {
    id: "paladino-gloria",
    classeBase: "paladino",
    nome: "Juramento da Glória",
    fonte: "MOoT",
    nivel: 3,
    descricao: "Busca a perfeição física e heroísmo lendário.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Inspiração Heroica", descricao: "Pode conceder bônus físicos a si ou aliados." }
      ],
      7: [
        { nome: "Aura de Alacridade", descricao: "Aumenta a velocidade de aliados próximos." }
      ],
      15: [
        { nome: "Corpo Perfeito", descricao: "Ganha bônus em testes físicos e resistência." }
      ],
      20: [
        { nome: "Lenda Viva", descricao: "Transformação que melhora combate e concede vantagens." }
      ]
    }
  },
  "paladino-redencao": {
    id: "paladino-redencao",
    classeBase: "paladino",
    nome: "Juramento da Redenção",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Busca resolver conflitos sem violência.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Canalizar Divindade", descricao: "Pode acalmar inimigos ou refletir dano recebido." }
      ],
      7: [
        { nome: "Aura do Guardião", descricao: "Pode sofrer dano no lugar de aliados próximos." }
      ],
      15: [
        { nome: "Espírito Protetor", descricao: "Recupera vida no final do turno se estiver ferido." }
      ],
      20: [
        { nome: "Anjo da Redenção", descricao: "Reflete dano e protege aliados automaticamente." }
      ]
    }
  },
  "paladino-vinganca": {
    id: "paladino-vinganca",
    classeBase: "paladino",
    nome: "Juramento da Vingança",
    fonte: "PHB",
    nivel: 3,
    descricao: "Paladinos da vingança dedicam-se a punir os maiores males, perseguindo inimigos implacavelmente.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Canalizar Divindade", descricao: "Marca inimigo para vantagem ou assusta o alvo." }
      ],
      7: [
        { nome: "Vingador Implacável", descricao: "Pode se mover após ataques de oportunidade." }
      ],
      15: [
        { nome: "Alma da Vingança", descricao: "Pode atacar inimigos marcados quando eles atacam." }
      ],
      20: [
        { nome: "Anjo Vingador", descricao: "Ganha voo, aura de medo e grande mobilidade." }
      ]
    }
  },
  "paladino-ancioes": {
    id: "paladino-ancioes",
    classeBase: "paladino",
    nome: "Juramento dos Anciões",
    fonte: "PHB",
    nivel: 3,
    descricao: "Protege a luz, a vida e a natureza.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Canalizar Divindade", descricao: "Pode prender inimigos ou recuperar vida rapidamente." }
      ],
      7: [
        { nome: "Aura de Proteção", descricao: "Aliados recebem resistência a dano de magia." }
      ],
      15: [
        { nome: "Guardião Imortal", descricao: "Recupera PV no início do turno se estiver ferido." }
      ],
      20: [
        { nome: "Campeão Ancião", descricao: "Transformação que concede cura, resistência e bônus mágicos." }
      ]
    }
  },
  "paladino-vigilantes": {
    id: "paladino-vigilantes",
    classeBase: "paladino",
    nome: "Juramento dos Vigilantes",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Protege contra ameaças extraplanares.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Canalizar Divindade", descricao: "Pode revelar inimigos ocultos ou ganhar vantagem mental." }
      ],
      7: [
        { nome: "Aura do Sentinela", descricao: "Aliados ganham bônus em iniciativa." }
      ],
      15: [
        { nome: "Vigilância Constante", descricao: "Ganha vantagem em testes mentais." }
      ],
      20: [
        { nome: "Sentinela Eterna", descricao: "Ganha bônus contra criaturas extraplanares." }
      ]
    }
  },
  "paladino-quebrador-de-juramento": {
    id: "paladino-quebrador-de-juramento",
    classeBase: "paladino",
    nome: "Quebrador de Juramento",
    fonte: "DMG",
    nivel: 3,
    descricao: "Paladino que abandonou seus ideais e abraçou poderes sombrios.",
    features: {
      3: [
        { nome: "Magias de Juramento", descricao: "Ganha magias adicionais sempre preparadas." },
        { nome: "Canalizar Divindade", descricao: "Pode controlar mortos-vivos ou enfraquecer inimigos com energia sombria." }
      ],
      7: [
        { nome: "Aura de Ódio", descricao: "Você, corruptores e mortos-vivos a até 3 metros somam seu modificador de Carisma ao dano de ataques corpo a corpo com arma, no mínimo +1." }
      ],
      15: [
        { nome: "Resistência Sobrenatural", descricao: "Ganha resistência a dano não mágico." }
      ],
      20: [
        { nome: "Avatar do Terror", descricao: "Assusta inimigos próximos e ganha bônus ofensivos." }
      ]
    }
  },

// ===== PATRULHEIRO =====
  "patrulheiro-andarilho-horizonte": {
    id: "patrulheiro-andarilho-horizonte",
    classeBase: "patrulheiro",
    nome: "Andarilho do Horizonte",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Protege contra ameaças extraplanares.",
    features: {
      3: [
        { nome: "Detector Planar", descricao: "Sente portais e criaturas extraplanares." },
        { nome: "Golpe Planar", descricao: "Converte dano em força e causa dano extra." }
      ],
      7: [
        { nome: "Passo Etéreo", descricao: "Move-se parcialmente para o plano etéreo." }
      ],
      11: [
        { nome: "Golpe Distante", descricao: "Teleporta entre ataques." }
      ],
      15: [
        { nome: "Defesa Espectral", descricao: "Reduz dano recebido." }
      ]
    }
  },
  "patrulheiro-andarilho-feerico": {
    id: "patrulheiro-andarilho-feerico",
    classeBase: "patrulheiro",
    nome: "Andarilho Feérico",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Conectado ao plano das fadas.",
    features: {
      3: [
        { nome: "Golpe Feérico", descricao: "Causa dano psíquico adicional." },
        { nome: "Presença Feérica", descricao: "Pode encantar ou assustar." }
      ],
      7: [
        { nome: "Reviravolta Sedutora", descricao: "Tem vantagem contra Enfeitiçado e Amedrontado e pode redirecionar uma resistência bem-sucedida a essas condições contra outra criatura." }
      ],
      11: [
        { nome: "Ataque Encantado", descricao: "Aumenta dano contra inimigos afetados." }
      ],
      15: [
        { nome: "Forma Feérica", descricao: "Ganha resistência e mobilidade." }
      ]
    }
  },
  "patrulheiro-cacador": {
    id: "patrulheiro-cacador",
    classeBase: "patrulheiro",
    nome: "Caçador",
    fonte: "PHB",
    nivel: 3,
    descricao: "Especialista em eliminar presas.",
    features: {
      3: [
        { nome: "Presa do Caçador", descricao: "Escolhe Colosso, Matador de Gigantes ou Rompedor de Horda." }
      ],
      7: [
        { nome: "Táticas Defensivas", descricao: "Escolhe Escapar da Horda, Defesa contra Ataques Múltiplos ou Vontade de Aço." }
      ],
      11: [
        { nome: "Ataque Múltiplo", descricao: "Escolhe Saraivada ou Ataque Giratório." }
      ],
      15: [
        { nome: "Defesa Superior do Caçador", descricao: "Escolhe Evasão, Resistir à Maré ou Esquiva Sobrenatural." }
      ]
    }
  },
  "patrulheiro-exterminador": {
    id: "patrulheiro-exterminador",
    classeBase: "patrulheiro",
    nome: "Exterminador de Monstros",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Especialista em combater criaturas poderosas.",
    features: {
      3: [
        { nome: "Caça ao Monstro", descricao: "Marca inimigo para bônus ofensivos." },
        { nome: "Conhecimento Sobrenatural", descricao: "Descobre resistências inimigas." }
      ],
      7: [
        { nome: "Defesa Sobrenatural", descricao: "Resiste a efeitos inimigos." }
      ],
      11: [
        { nome: "Contra-Ataque", descricao: "Ataca ao inimigo errar." }
      ],
      15: [
        { nome: "Matador Supremo", descricao: "Maximiza dano contra alvo marcado." }
      ]
    }
  },
  "patrulheiro-enxame": {
    id: "patrulheiro-enxame",
    classeBase: "patrulheiro",
    nome: "Guardião do Enxame",
    fonte: "TCoE",
    nivel: 3,
    descricao: "Controla enxames de criaturas.",
    features: {
      3: [
        { nome: "Enxame", descricao: "Invoca criaturas que auxiliam em combate." }
      ],
      7: [
        { nome: "Maré Inquieta", descricao: "Como ação bônus, recebe deslocamento de voo de 3 metros e pode pairar por 1 minuto." }
      ],
      11: [
        { nome: "Enxame Aprimorado", descricao: "Aumenta dano e controle." }
      ],
      15: [
        { nome: "Forma de Enxame", descricao: "Dispersa corpo em criaturas." }
      ]
    }
  },
  "patrulheiro-dracos": {
    id: "patrulheiro-dracos",
    classeBase: "patrulheiro",
    nome: "Guardião dos Dracos",
    fonte: "FTD",
    nivel: 3,
    descricao: "Ligado ao poder dos dragões.",
    features: {
      3: [
        { nome: "Companheiro Dracônico", descricao: "Invoca aliado dracônico." }
      ],
      7: [
        { nome: "Vínculo de Presas e Escamas", descricao: "O draco cresce, pode servir de montaria, ganha voo e reforça ataques e resistência elemental do guardião." }
      ],
      11: [
        { nome: "Fúria Dracônica", descricao: "Aumenta dano elemental." }
      ],
      15: [
        { nome: "Dragão Supremo", descricao: "Fortalece companheiro dracônico." }
      ]
    }
  },
  "patrulheiro-mestre-feras": {
    id: "patrulheiro-mestre-feras",
    classeBase: "patrulheiro",
    nome: "Mestre das Feras",
    fonte: "PHB",
    nivel: 3,
    descricao: "Luta ao lado de um companheiro animal.",
    features: {
      3: [
        { nome: "Companheiro Animal", descricao: "Ganha aliado animal." }
      ],
      7: [
        { nome: "Treinamento Excepcional", descricao: "Aprimora os comandos da fera companheira e faz os ataques dela contarem como mágicos." }
      ],
      11: [
        { nome: "Fera Aprimorada", descricao: "Companheiro mais forte." }
      ],
      15: [
        { nome: "Vínculo Perfeito", descricao: "Companheiro ganha bônus elevados." }
      ]
    }
  },
  "patrulheiro-perseguidor": {
    id: "patrulheiro-perseguidor",
    classeBase: "patrulheiro",
    nome: "Perseguidor Obscuro",
    fonte: "XGtE",
    nivel: 3,
    descricao: "Caçador das sombras.",
    features: {
      3: [
        { nome: "Emboscador Sombrio", descricao: "Bônus no primeiro turno." },
        { nome: "Visão Sombria", descricao: "Melhora visão no escuro." }
      ],
      7: [
        { nome: "Mente de Ferro", descricao: "Resiste a efeitos mentais." }
      ],
      11: [
        { nome: "Ataque Sombrio", descricao: "Ataque adicional em combate." }
      ],
      15: [
        { nome: "Desaparecimento", descricao: "Fica invisível ao se mover." }
      ]
    }
  },
};
