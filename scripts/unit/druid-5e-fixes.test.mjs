import test from "node:test";
import assert from "node:assert/strict";

import { CLASSES } from "../../src/data/5e/classes.js";
import { SUBCLASSES } from "../../src/data/5e/subclasses.js";
import {
  applyDruidFeatureDetails5e,
  DRUID_CLASS_FEATURE_DETAILS_5E,
  DRUID_SUBCLASS_FEATURE_DETAILS_5E,
  getDruidAlwaysPreparedSpellBadgeLabel,
} from "../../src/data/5e/druid-feature-details.js";
import { DRUID_SUBCLASS_GRANTED_SPELL_IDS_5E } from "../../src/data/granted-spell-sources.js";
import { DRUID_SUBCLASS_GRANTED_SPELL_SOURCE_DEFINITIONS } from "../../src/editors/5e/feature-config.js";
import { createBonusSpellSourceDefinitions5e } from "../../src/editors/5e/bonus-spell-source-definitions.js";

function copyDruidData() {
  return {
    classes: { druida: structuredClone(CLASSES.druida) },
    subclasses: Object.fromEntries(
      Object.entries(SUBCLASSES)
        .filter(([id]) => id.startsWith("druida-"))
        .map(([id, subclass]) => [id, structuredClone(subclass)])
    ),
  };
}

function findFeature(features, level, name) {
  const feature = features?.[level]?.find((item) => item.nome === name);
  assert.ok(feature, `característica ${name} deve existir no nível ${level}`);
  return feature;
}

test("Druida 5e declara Forma Selvagem aprimorada, recursos do nível 18 e Arquidruida", () => {
  const { classes, subclasses } = copyDruidData();
  applyDruidFeatureDetails5e(classes, subclasses);

  assert.equal(findFeature(classes.druida.features, 4, "Aprimoramento de Forma Selvagem").descricao.includes("ND 1/2"), true);
  assert.deepEqual(classes.druida.features[18].map((feature) => feature.nome), ["Corpo Atemporal", "Magias de Besta"]);
  assert.match(findFeature(classes.druida.features, 18, "Corpo Atemporal").descricao, /a cada 10 anos.*1 ano/i);
  assert.match(findFeature(classes.druida.features, 18, "Magias de Besta").detalhes.join(" "), /componentes verbais e somáticos.*não pode fornecer componentes materiais/i);
  assert.match(findFeature(classes.druida.features, 20, "Arquidruida").descricao, /suas magias de druida.*na forma normal e na forma selvagem/i);
});

test("Forma Selvagem registra usos, recuperações, limites, duração e retorno", () => {
  const feature = DRUID_CLASS_FEATURE_DETAILS_5E[2][0];
  const details = feature.detalhes.join(" ");

  assert.match(details, /Usos: 2.*descanso curto ou longo/i);
  assert.match(details, /nv 2: 1\/4.*nv 4: 1\/2.*nv 8: 1/i);
  assert.match(details, /metade do nível de druida.*ação bônus/i);
  assert.match(details, /Dados de Vida da besta.*dano excedente/i);
  assert.match(details, /Mantém.*personalidade.*Inteligência, Sabedoria e Carisma/i);
});

test("Círculo da Terra tem truque extra, magias de círculo e recuperação natural completas", () => {
  const earth = DRUID_SUBCLASS_FEATURE_DETAILS_5E["druida-terra"];
  const cantrip = findFeature(earth, 2, "Truque Adicional");
  const circleSpells = findFeature(earth, 2, "Magias de Círculo");
  const recovery = findFeature(earth, 2, "Recuperação Natural");

  assert.match(cantrip.descricao, /não conta no limite de truques conhecidos/i);
  assert.match(circleSpells.detalhes.join(" "), /Ártico, Costa, Deserto, Floresta.*Subterrâneo/i);
  assert.match(recovery.descricao, /metade do nível.*nenhum deles pode ser de 6º círculo ou maior.*descanso longo/i);
  assert.match(findFeature(earth, 6, "Passo da Terra").descricao, /vantagem em salvaguardas/i);
  assert.match(findFeature(earth, 10, "Proteção da Natureza").descricao, /enfeitiçado.*amedrontado.*veneno e doença/i);
  assert.match(findFeature(earth, 14, "Santuário da Natureza").descricao, /besta ou planta.*24 horas/i);
});

test("Círculo da Lua recebe Formas do Círculo e as regras de combate e elementais", () => {
  const moon = DRUID_SUBCLASS_FEATURE_DETAILS_5E["druida-lua"];

  assert.match(findFeature(moon, 2, "Formas do Círculo").detalhes.join(" "), /nv 2: ND máx\. 1.*nv 4: ND máx\. 1.*nv 6 em diante.*nv 18: ND 6/i);
  assert.match(findFeature(moon, 2, "Forma de Combate").descricao, /ação bônus.*gastar um espaço de magia.*1d8 PV por nível/i);
  assert.match(findFeature(moon, 10, "Forma Elemental").descricao, /dois usos.*ar, da terra, do fogo ou da água/i);
  assert.match(findFeature(moon, 14, "Mil Formas").descricao, /Alterar-se à vontade/i);
});

test("magias sempre preparadas de Terra, Estrelas, Fogo Selvagem e Esporos são concedidas e visíveis", () => {
  assert.deepEqual(DRUID_SUBCLASS_GRANTED_SPELL_IDS_5E["druida-esporos"], {
    2: ["toque-gelido"],
    3: ["cegueira-surdez", "descanso-tranquilo"],
    5: ["animar-mortos", "forma-gasosa"],
    7: ["praga", "confusao"],
    9: ["nevoa-mortal", "contagio"],
  });

  ["druida-estrelas", "druida-fogo-selvagem", "druida-esporos"].forEach((subclassId) => {
    assert.equal(DRUID_SUBCLASS_GRANTED_SPELL_SOURCE_DEFINITIONS[subclassId]?.alwaysPrepared, true);
    assert.equal(DRUID_SUBCLASS_GRANTED_SPELL_SOURCE_DEFINITIONS[subclassId]?.showInPicker, true);
  });

  const druidGrant = {
    entry: { classId: "druida" },
    alwaysPrepared: true,
    grantedSpellIds: ["disparo-guia"],
  };
  assert.equal(getDruidAlwaysPreparedSpellBadgeLabel(druidGrant, { id: "disparo-guia", nivel: 1 }), "Sempre preparada");
  assert.equal(getDruidAlwaysPreparedSpellBadgeLabel(druidGrant, { id: "orientacao", nivel: 0 }), "");
});

test("Círculo da Terra pode escolher um truque druídico sem consumir o limite normal", () => {
  const sampleSpells = [
    { id: "orientacao", nivel: 0, normalizedClasses: ["druida"] },
    { id: "luz", nivel: 0, normalizedClasses: ["clerigo"] },
    { id: "sono", nivel: 1, normalizedClasses: ["druida"] },
  ];
  const definitions = createBonusSpellSourceDefinitions5e({
    getSpellIdsByPredicate: (predicate) => sampleSpells.filter(predicate).map((spell) => spell.id),
  });
  const picker = definitions.SUBCLASS_BONUS_PICKER_SOURCE_DEFINITIONS["druida-terra"][0];

  assert.equal(picker.minClassLevel, 2);
  assert.equal(picker.cantripLimit, 1);
  assert.equal(picker.spellLimit, 0);
  assert.deepEqual(picker.allowedSpellIds(), ["orientacao"]);
});

test("subfeatures do Totem do Pastor e recursos das demais subclasses estão definidos", () => {
  const { classes, subclasses } = copyDruidData();
  applyDruidFeatureDetails5e(classes, subclasses);
  const pastor = subclasses["druida-pastor"].features;
  const spirits = findFeature(pastor, 2, "Totem Espiritual").subfeatures;

  assert.deepEqual(spirits.map((feature) => feature.nome), ["Espírito do Urso", "Espírito do Falcão", "Espírito do Unicórnio"]);
  assert.match(findFeature(pastor, 2, "Fala da Floresta").detalhes.join(" "), /Silvestre.*Bestas entendem/i);
  assert.match(findFeature(DRUID_SUBCLASS_FEATURE_DETAILS_5E["druida-estrelas"], 6, "Presságio Cósmico").descricao, /role um dado \(qualquer dado\)/i);
  assert.match(findFeature(DRUID_SUBCLASS_FEATURE_DETAILS_5E["druida-esporos"], 10, "Esporos em Expansão").descricao, /cubo de 3 m.*1 minuto/i);
  assert.match(findFeature(DRUID_SUBCLASS_FEATURE_DETAILS_5E["druida-sonhos"], 14, "Andarilho dos Sonhos").descricao, /Círculo de Teletransporte/i);
});
