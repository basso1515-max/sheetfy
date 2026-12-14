const DRUID_CLASS_FEATURE_DETAILS_5E = {
  2: [
    {
      nome: "Forma Selvagem",
      descricao: "Assume formas animais e ganha capacidades físicas temporárias.",
      detalhes: [
        "Você assume as estatísticas da besta, mas mantém seu alinhamento, sua personalidade e seus valores de Inteligência, Sabedoria e Carisma. Mantém também todas as suas proficiências em perícias e salvaguardas, além de ganhar as da criatura (se a criatura tiver a mesma proficiência com bônus maior, usa-se o dela). Não pode usar ações lendárias nem de covil.",
        "Usos: 2. Recupera os usos gastos ao terminar um descanso curto ou longo.",
        "Formas de Besta — ND máx.: nv 2: 1/4, sem voo nem natação (ex.: lobo); nv 4: 1/2, sem voo (ex.: crocodilo); nv 8: 1, sem limitações (ex.: águia gigante).",
        "Duração: um número de horas igual à metade do nível de druida (arredondado para baixo). Pode voltar à forma normal antes, com uma ação bônus; volta automaticamente se cair inconsciente, chegar a 0 PV ou morrer.",
        "Ao se transformar, assume os PV e Dados de Vida da besta; ao voltar, retorna aos PV de antes. Se voltar por chegar a 0 PV, o dano excedente passa para a forma normal.",
        "Você não pode conjurar magias enquanto estiver transformado, mas a transformação não quebra concentração em magia já conjurada."
      ]
    }
  ],
  4: [
    {
      nome: "Aprimoramento de Forma Selvagem",
      descricao: "Forma Selvagem passa a aceitar animais de ND 1/2, ainda sem deslocamento de voo.",
      detalhes: [
        "Tabela Formas de Besta: nv 2 — ND máx. 1/4, sem voo nem natação; nv 4 — ND máx. 1/2, sem voo; nv 8 — ND máx. 1, sem limitações."
      ]
    }
  ],
  18: [
    {
      nome: "Corpo Atemporal",
      descricao: "A magia primal faz você envelhecer mais devagar: a cada 10 anos, seu corpo envelhece só 1 ano.",
      detalhes: []
    },
    {
      nome: "Magias de Besta",
      descricao: "Pode conjurar muitas magias de druida em qualquer forma assumida com Forma Selvagem.",
      detalhes: [
        "Pode executar os componentes verbais e somáticos de magias de druida na forma animal, mas não pode fornecer componentes materiais."
      ]
    }
  ],
  20: [
    {
      nome: "Arquidruida",
      descricao: "Pode usar Forma Selvagem um número ilimitado de vezes. Além disso, pode ignorar os componentes verbais e somáticos de suas magias de druida, bem como componentes materiais que não tenham custo e não sejam consumidos pela magia — na forma normal e na forma selvagem.",
      detalhes: []
    }
  ]
};

const DRUID_SUBCLASS_FEATURE_DETAILS_5E = {
  "druida-lua": {
    2: [
      {
        nome: "Formas do Círculo",
        descricao: "Pode se transformar em bestas mais perigosas: ignora a coluna de ND máx. da tabela Formas de Besta, mas respeita as outras limitações.",
        detalhes: [
          "Nv 2: ND máx. 1, sem voo nem natação.",
          "Nv 4: ND máx. 1, sem voo.",
          "Nv 6 em diante: ND máx. igual ao nível de druida dividido por 3, arredondado para baixo (nv 6: ND 2; nv 9: ND 3; nv 12: ND 4; nv 15: ND 5; nv 18: ND 6), sem limitações de deslocamento a partir do nv 8."
        ]
      },
      {
        nome: "Forma de Combate",
        descricao: "Pode usar Forma Selvagem no seu turno como uma ação bônus, em vez de uma ação. Além disso, enquanto estiver transformado, pode usar uma ação bônus para gastar um espaço de magia e recuperar 1d8 PV por nível do espaço gasto.",
        detalhes: []
      }
    ],
    10: [
      {
        nome: "Forma Elemental",
        descricao: "Pode gastar dois usos de Forma Selvagem ao mesmo tempo para se transformar em um elemental do ar, da terra, do fogo ou da água.",
        detalhes: []
      }
    ],
    14: [
      { nome: "Mil Formas", descricao: "Pode conjurar a magia Alterar-se à vontade.", detalhes: [] }
    ]
  },
  "druida-terra": {
    2: [
      {
        nome: "Truque Adicional",
        descricao: "Aprende um truque adicional de druida, que não conta no limite de truques conhecidos.",
        detalhes: []
      },
      {
        nome: "Magias de Círculo",
        descricao: "Ganha magias de círculo sempre preparadas (não contam no limite de magias preparadas).",
        detalhes: [
          "Escolha o terreno (Ártico, Costa, Deserto, Floresta, Pastagem, Montanha, Pântano ou Subterrâneo): ganha 2 magias no nv 3, 2 no nv 5, 2 no nv 7 e 2 no nv 9."
        ]
      },
      {
        nome: "Recuperação Natural",
        descricao: "Durante um descanso curto, escolhe espaços de magia gastos para recuperar. Os espaços podem ter nível somado igual ou menor que metade do nível de druida (arredondado para cima), e nenhum deles pode ser de 6º círculo ou maior. Não pode usar este recurso de novo até terminar um descanso longo.",
        detalhes: []
      }
    ],
    6: [
      {
        nome: "Passo da Terra",
        descricao: "A partir do nv 6, atravessar terreno difícil não mágico não custa deslocamento extra. Também pode atravessar plantas não mágicas sem ser retardado por elas e sem sofrer dano de espinhos ou perigos similares. Além disso, tem vantagem em salvaguardas contra plantas criadas ou manipuladas por magia para impedir movimento (como as de Constrição).",
        detalhes: []
      }
    ],
    10: [
      {
        nome: "Proteção da Natureza",
        descricao: "Não pode ser enfeitiçado nem amedrontado por elementais ou fadas, e é imune a veneno e doença.",
        detalhes: []
      }
    ],
    14: [
      {
        nome: "Santuário da Natureza",
        descricao: "Quando uma besta ou planta atacar você, ela deve fazer uma salvaguarda de Sabedoria contra sua CD de magia; se falhar, deve escolher outro alvo ou o ataque erra automaticamente. Se passar, fica imune a este efeito por 24 horas. A criatura sabe deste efeito antes de atacar.",
        detalhes: []
      }
    ]
  },
  "druida-estrelas": {
    2: [
      {
        nome: "Mapa Estelar",
        descricao: "Criou um mapa estelar (objeto Mínimo) que serve como foco de conjuração para magias de druida.",
        detalhes: [
          "Enquanto o segurar: conhece o truque Orientação; tem a magia Disparo Guia sempre preparada (não conta no limite); pode conjurar Disparo Guia sem gastar espaço de magia um número de vezes igual ao bônus de proficiência, recuperando os usos em descanso longo.",
          "Se perder o mapa, pode criar outro com uma cerimônia de 1 hora (durante um descanso curto ou longo)."
        ]
      },
      {
        nome: "Forma Estelar",
        descricao: "Como uma ação bônus, gasta 1 uso de Forma Selvagem e assume uma constelação escolhida: Arqueiro, Cálice ou Dragão.",
        detalhes: [
          "Dura 10 minutos. Termina antes se você a desativar (sem ação), ficar incapacitado, morrer ou usar o recurso de novo."
        ],
        subfeatures: [
          {
            nome: "Forma Arqueiro",
            descricao: "Foco em dano.",
            detalhes: [
              "Como ação bônus, dispara uma flecha luminosa contra uma criatura a até 18 m; faça um ataque mágico à distância. Se acertar, causa 1d8 + seu modificador de Sabedoria de dano radiante. O dado aumenta para 2d8 no nv 10."
            ]
          },
          {
            nome: "Forma Cálice",
            descricao: "Foco em suporte.",
            detalhes: [
              "Quando conjura uma magia que restaura PV usando um espaço de magia, você ou uma outra criatura que possa ver a até 9 m recupera 1d8 + seu modificador de Sabedoria. O dado aumenta para 2d8 no nv 10."
            ]
          },
          {
            nome: "Forma Dragão",
            descricao: "Foco em defesa e concentração.",
            detalhes: [
              "Em testes de Inteligência ou Sabedoria e em testes de Constituição para manter concentração, resultados de 9 ou menos no d20 contam como 10."
            ]
          }
        ]
      }
    ],
    6: [
      {
        nome: "Presságio Cósmico",
        descricao: "Ao terminar um descanso longo, pode consultar o Mapa Estelar: role um dado (qualquer dado). Até o próximo descanso longo, ganha uma reação especial: par (Bem-estar) ou ímpar (Aflição).",
        detalhes: [
          "Quando uma criatura que você possa ver a até 9 m for fazer uma jogada de ataque, uma salvaguarda ou um teste de atributo, pode usar sua reação para rolar 1d6 e somar (Bem-estar) ou subtrair (Aflição) o resultado.",
          "Pode usar esta reação um número de vezes igual ao bônus de proficiência, recuperando os usos em descanso longo."
        ]
      }
    ],
    10: [
      {
        nome: "Constelações Brilhantes",
        descricao: "O 1d8 do Arqueiro e do Cálice passa a 2d8; enquanto o Dragão estiver ativo, você ganha deslocamento de voo de 6 m e pode planar.",
        detalhes: [
          "Além disso, no início de cada um dos seus turnos na Forma Estelar, pode trocar a constelação ativa."
        ]
      }
    ],
    14: [
      {
        nome: "Pleno de Estrelas",
        descricao: "Enquanto estiver na Forma Estelar, ganha resistência a dano contundente, perfurante e cortante.",
        detalhes: []
      }
    ]
  },
  "druida-fogo-selvagem": {
    2: [
      {
        nome: "Espírito Selvagem",
        descricao: "Como uma ação, pode gastar 1 uso de Forma Selvagem para invocar seu espírito do fogo selvagem, em vez de assumir uma forma animal.",
        detalhes: [
          "O espírito aparece em um espaço desocupado à sua escolha que você possa ver a até 9 m de você; cada criatura a até 3 m dele (exceto você) faz uma salvaguarda de Destreza contra sua CD de magia ou sofre 2d6 de dano de fogo.",
          "O espírito dura 1 hora, age logo após o seu turno (só a ação Esquiva, salvo comando com sua ação bônus) e usa o bloco de estatísticas do Espírito Selvagem (TCoE), incluindo o Teleporte Flamejante."
        ]
      }
    ],
    10: [
      {
        nome: "Chamas Cauterizantes",
        descricao: "Quando uma criatura Pequena ou maior morre a até 9 m de você ou do seu espírito, uma chama espectral inofensiva surge no espaço dela e fica lá por 1 minuto.",
        detalhes: [
          "Quando uma criatura que você possa ver entra nesse espaço, pode usar sua reação para apagar a chama e curá-la ou causar dano de fogo a ela, igual a 2d10 + seu modificador de Sabedoria.",
          "Pode usar esta reação um número de vezes igual ao bônus de proficiência, recuperando os usos em descanso longo."
        ]
      }
    ],
    14: [
      {
        nome: "Renascimento Ardente",
        descricao: "Se o espírito estiver a até 36 m de você quando você cair a 0 PV e ficar inconsciente, pode fazer o espírito cair a 0 PV.",
        detalhes: [
          "Você então recupera metade dos seus PV e se levanta imediatamente. Não pode usar de novo até terminar um descanso longo."
        ]
      }
    ]
  },
  "druida-pastor": {
    2: [
      {
        nome: "Fala da Floresta",
        descricao: "Pode conversar com bestas e muitas fadas.",
        detalhes: [
          "Aprende a falar, ler e escrever Silvestre.",
          "Bestas entendem sua fala e você consegue decifrar os sons e movimentos delas (isso não concede amizade com as bestas)."
        ]
      },
      {
        nome: "Totem Espiritual",
        descricao: "Como uma ação bônus, pode invocar um espírito incorpóreo em um ponto que possa ver a até 18 m; o espírito cria uma aura de 9 m de raio, dura 1 minuto (ou até você ficar incapacitado) e pode ser movido 18 m com uma ação bônus. Não pode usar de novo até terminar um descanso curto ou longo. Escolha o espírito ao invocar:",
        detalhes: [],
        subfeatures: [
          {
            nome: "Espírito do Urso",
            descricao: "Cada criatura à sua escolha na aura quando o espírito aparece ganha PV temporários iguais a 5 + seu nível de druida; você e seus aliados têm vantagem em testes e salvaguardas de Força enquanto estiverem na aura.",
            detalhes: []
          },
          {
            nome: "Espírito do Falcão",
            descricao: "Quando uma criatura faz uma jogada de ataque contra um alvo na aura, pode usar sua reação para dar vantagem a essa jogada; você e seus aliados têm vantagem em testes de Percepção (Sabedoria) enquanto estiverem na aura.",
            detalhes: []
          },
          {
            nome: "Espírito do Unicórnio",
            descricao: "Quando você conjura uma magia com espaço de magia que restaura PV a uma criatura, cada criatura à sua escolha na aura também recupera PV iguais ao seu nível de druida.",
            detalhes: []
          }
        ]
      }
    ],
    6: [
      {
        nome: "Invocador Poderoso",
        descricao: "Bestas e fadas invocadas ou criadas por magias que você conjura ganham +2 PV por Dado de Vida; o dano de suas armas naturais conta como mágico para superar resistência e imunidade a ataques e danos não mágicos.",
        detalhes: []
      }
    ],
    10: [
      {
        nome: "Espírito Guardião",
        descricao: "Quando uma besta ou fada que você invocou ou criou com uma magia termina o turno na aura do seu Totem Espiritual, ela recupera PV iguais à metade do seu nível de druida.",
        detalhes: []
      }
    ],
    14: [
      {
        nome: "Invocação Fiel",
        descricao: "Se você cair a 0 PV ou ficar incapacitado contra a sua vontade, pode ganhar imediatamente os benefícios de Conjurar Animais como se conjurada com um espaço de 9º círculo: invoca 4 bestas à sua escolha, de ND 2 ou menor, a até 6 m de você.",
        detalhes: [
          "As bestas protegem você e atacam seus inimigos; a magia dura 1 hora e não exige concentração. Não pode usar de novo até terminar um descanso longo."
        ]
      }
    ]
  },
  "druida-esporos": {
    2: [
      {
        nome: "Magias de Círculo",
        descricao: "Ganha magias de círculo sempre preparadas (não contam no limite de magias preparadas): truque Toque Gélido no nv 2; 2 magias no nv 3, 2 no nv 5, 2 no nv 7 e 2 no nv 9.",
        detalhes: []
      },
      {
        nome: "Halo de Esporos",
        descricao: "Quando uma criatura que você possa ver entrar em um espaço a até 3 m de você ou começar o turno lá, pode usar sua reação para causar 1d4 de dano necrótico a ela, salvo se passar numa salvaguarda de Constituição contra sua CD de magia.",
        detalhes: [
          "O dano aumenta para 1d6 no nv 6, 1d8 no nv 10 e 1d10 no nv 14."
        ]
      },
      {
        nome: "Forma Simbiótica",
        descricao: "Como uma ação, pode gastar 1 uso de Forma Selvagem para despertar seus esporos (em vez de se transformar) e ganha 4 PV temporários por nível de druida.",
        detalhes: [
          "Enquanto durar: ao causar o dano do Halo de Esporos, rola o dado de dano uma segunda vez e soma; seus ataques corpo a corpo com arma causam +1d6 de dano necrótico.",
          "Dura 10 minutos, até perder todos os PV temporários ou até usar Forma Selvagem de novo."
        ]
      }
    ],
    10: [
      {
        nome: "Esporos em Expansão",
        descricao: "Como uma ação bônus enquanto sua Forma Simbiótica estiver ativa, pode lançar esporos a até 9 m, onde giram em um cubo de 3 m por 1 minuto.",
        detalhes: [
          "Quando uma criatura entra no cubo ou começa o turno lá, sofre o dano do Halo de Esporos (salvaguarda de Constituição), no máximo 1 vez por turno.",
          "Enquanto o cubo persistir, não pode usar a reação do Halo de Esporos."
        ]
      }
    ],
    14: [
      {
        nome: "Corpo Fúngico",
        descricao: "Você não pode ficar cego, surdo, amedrontado nem envenenado, e qualquer acerto crítico contra você conta como um acerto normal, salvo se você estiver incapacitado.",
        detalhes: []
      }
    ]
  },
  "druida-sonhos": {
    2: [
      {
        nome: "Bálsamo da Corte de Verão",
        descricao: "Você tem uma reserva de energia feérica de d6s igual ao seu nível de druida. Como uma ação bônus, pode escolher uma criatura que possa ver a até 36 m e gastar um número desses dados igual ou menor que metade do seu nível de druida: role os dados e some — o alvo recupera PV iguais ao total e ganha 1 PV temporário por dado gasto.",
        detalhes: ["Recupera todos os dados gastos ao terminar um descanso longo."]
      }
    ],
    10: [
      {
        nome: "Caminhos Ocultos",
        descricao: "Como uma ação bônus no seu turno, pode se teleportar até 18 m para um espaço desocupado que possa ver. Ou, com uma ação, pode teleportar uma criatura voluntária que você tocar até 9 m, para um espaço desocupado que possa ver.",
        detalhes: [
          "Pode usar este recurso um número de vezes igual ao seu modificador de Sabedoria (mínimo de 1), recuperando os usos em descanso longo."
        ]
      }
    ],
    14: [
      {
        nome: "Andarilho dos Sonhos",
        descricao: "Ao terminar um descanso curto, pode conjurar uma destas magias, sem gastar espaço de magia nem exigir componentes materiais: Sonho (com você como mensageiro), Espionagem ou Círculo de Teletransporte.",
        detalhes: [
          "Este uso de Círculo de Teletransporte abre um portal para o último local onde você terminou um descanso longo no seu plano atual (se não fez descanso longo no plano atual, a magia falha, mas não é desperdiçada). Não pode usar de novo até terminar um descanso longo."
        ]
      }
    ]
  }
};

function applyFeatureOverrides(target, overrides) {
  Object.entries(overrides || {}).forEach(([level, replacementFeatures]) => {
    const existingFeatures = Array.isArray(target?.[level]) ? target[level] : [];
    const replacementByName = new Map(replacementFeatures.map((feature) => [feature.nome, feature]));
    const mergedFeatures = existingFeatures.map((feature) => replacementByName.get(feature?.nome) || feature);
    const existingNames = new Set(existingFeatures.map((feature) => feature?.nome));
    replacementFeatures.forEach((feature) => {
      if (!existingNames.has(feature.nome)) mergedFeatures.push(feature);
    });
    target[level] = mergedFeatures;
  });
}

export function applyDruidFeatureDetails5e(classes, subclasses) {
  applyFeatureOverrides(classes?.druida?.features || {}, DRUID_CLASS_FEATURE_DETAILS_5E);
  Object.entries(DRUID_SUBCLASS_FEATURE_DETAILS_5E).forEach(([subclassId, overrides]) => {
    const subclass = subclasses?.[subclassId];
    if (subclass?.features) applyFeatureOverrides(subclass.features, overrides);
  });
}

export function getDruidAlwaysPreparedSpellBadgeLabel(source, spell, sourceMap = new Map()) {
  if (Number(spell?.nivel || 0) <= 0) return "";
  const isGrantedAlwaysPrepared = (candidate) => candidate?.entry?.classId === "druida"
    && candidate?.alwaysPrepared === true
    && candidate.grantedSpellIds?.includes(spell?.id);
  return isGrantedAlwaysPrepared(source) || Array.from(sourceMap.values()).some(isGrantedAlwaysPrepared)
    ? "Sempre preparada"
    : "";
}

export { DRUID_CLASS_FEATURE_DETAILS_5E, DRUID_SUBCLASS_FEATURE_DETAILS_5E };
