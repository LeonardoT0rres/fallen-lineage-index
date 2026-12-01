/* Super Classes: regras de desbloqueio e árvores de talentos (fonte: Fallen Lineage Compendium / Quick Answers). */
const SUPER_INFO = {
  rules: [
    "Desbloqueia no <b>nível 20</b>, completando a prova no <b>Portal</b> (perto do Ferreiro).",
    "Você escolhe entre as 3 supers do <b>seu lado de alinhamento</b>: Lawful = gap de 20+ Lawful · Chaotic = gap de 20+ Chaotic · Neutral = pelo menos <b>20 Lawful E 20 Chaotic</b>.",
    "A 1ª habilidade da super libera no <b>nível 20</b> e a 2ª no <b>nível 30</b>.",
    "A árvore da super tem <b>3 caminhos × 4 nós</b> e você ganha <b>6 pontos</b> nas provas dos níveis 20, 25 e 30.",
    "Cada super leva a <b>3 Ultras</b> (uma por alinhamento) a partir do nível 40.",
    "Para trocar: o <b>Super Orb</b> define sua super pela do seu alinhamento <b>atual</b>; o <b>Alignment Orb</b> zera o alinhamento. Para mudar de lado: Alignment Orb → farmar o alinhamento → Super Orb.",
    "Dá para ver a árvore de qualquer super pela árvore de passivas do jogo."
  ],
  trees: {
    Berserker: {
      sourceKey: "srcScan",
      current: true,
      paths: ["Fury", "Pain", "Rampage"],
      rows: [
        ["Small", [["Berserker Fury I", "10% increased damage while below (x% HP)"], ["Berserker Pain I", "8% increased max HP"], ["Berserker Rampage I", "10% increased damage while Dual-Wield"]]],
        ["Notable", [["Vampiric Frenzy", "+15% lifesteal while you have Frenzy"], ["Scar Tissue", "A hit that takes 10%+ of your max HP gives Fortify for 1 turn"], ["Onslaught", "When your hit takes down an enemy, you act once more right away. Once a round."]]],
        ["Small", [["Berserker Fury II", "10% increased crit chance"], ["Berserker Pain II", "+10 Armor"], ["Berserker Rampage II", "10% increased damage vs enemies below 50% HP"]]],
        ["Capstone", [["Undying Rage", "Once a fight, while you have Frenzy, lethal damage leaves you at 1 HP. When Frenzy ends you lose 10% max HP."], ["Pain Engine", "Gain 1 Energy for each 15% of max HP you lose, up to 2 a round"], ["Rampage", "Reckless Swing hits every enemy; each takes 70% of the damage"]]]
      ]
    },
    Knight: {
      sourceKey: "srcTrello",
      paths: ["Bulwark", "Oath", "Crusade"],
      rows: [
        ["Small", [["Knight Bulwark 1", "+10% block chance"], ["Knight Oath 1", "Guarded from you lasts 1 turn longer"], ["Knight Crusade 1", "10% increased Holy damage"]]],
        ["Notable", [["Unbroken", "You take 20% less damage while an ally has Guarded from you"], ["Shared Oath", "Vow of Protection also gives the ally Shield = 10% of your max HP"], ["Righteous", "25% increased damage vs enemies with Blind"]]],
        ["Small", [["Knight Bulwark 2", "15% increased Shield received"], ["Knight Oath 2", "10% increased healing received"], ["Knight Crusade 2", "7% increased crit chance"]]],
        ["Capstone", [["Never Yield", "Once a fight, ignore a lethal hit and stay at 1 HP; then Fortify + Steadfast for 2 turns"], ["Oath of All", "Vow of Protection gives every ally Guarded for 1 turn; its cooldown is 1 turn longer"], ["Crusader", "Your Attack deals Holy damage, +4 Attack, and gives Blind for 1 turn"]]]
      ]
    },
    Duelist: {
      sourceKey: "srcTrello",
      paths: ["Code", "Dance", "Precision"],
      rows: [
        ["Small", [["Duelist Code I", "Duel from you lasts 1 turn longer"], ["Duelist Dance I", "10% increased crit chance"], ["Duelist Precision I", "+15% crit damage while Single-Wield"]]],
        ["Notable", [["Satisfaction", "When your Duel opponent goes down: Keen for 2 turns, Challenge cooldown ends"], ["Flourish", "When you dodge, you get Flourish"], ["Find the Gap", "Your hits ignore 50% of your Duel opponent's Armor"]]],
        ["Small", [["Duelist Code II", "10% increased damage vs your Duel opponent"], ["Duelist Dance II", "+2% dodge chance"], ["Duelist Precision II", "+3% dodge chance"]]],
        ["Capstone", [["Single Combat", "Counter also triggers on ranged attacks from your Duel opponent"], ["Unending", "Counter is not used up while you have Duel"], ["Final Lesson", "Hits vs your Duel opponent below 25% HP are critical hits"]]]
      ]
    },
    Assassin: {
      sourceKey: "srcShotsPartial",
      paths: ["Shadows", "Contract", "Venom"],
      rows: [
        ["Notable", [["From the Shadows", "40% increased damage while you have Hidden; your hits while Hidden cannot be dodged"], ["Death Sentence", "Mark for Death also gives the target Vulnerable for 2 turns"], ["Envenom", "Your hits against Marked enemies put 2 Poison on them"]]],
        ["Capstone", [["Vanish", "When your hit takes down an enemy, you get Hidden for 1 turn"], ["No Witnesses", "Execute's bonus damage works below 60% HP instead of 40%"], ["Lethal Dose", "An enemy that reaches 8 Poison from you takes 2 turns of Poison damage at once (30 Nov patch; was 20% max HP), then the Poison ends"]]]
      ]
    },
    Sentinel: {
      sourceKey: "srcShots",
      paths: ["Formation", "Watch", "Discipline"],
      rows: [
        ["Small", [["Sentinel Formation I", "+10 Armor"], ["Sentinel Watch I", "10% increased damage with Vigil strikes"], ["Sentinel Discipline I", "8% increased max HP"]]],
        ["Notable", [["Ranks", "Each time you give Fortify, the ally also gets Braced for 2 turns"], ["Watchful", "Vigil lasts 2 turns"], ["Iron Discipline", "You cannot get Fear or Taunted"]]],
        ["Small", [["Sentinel Formation II", "Fortify from you lasts 1 turn longer"], ["Sentinel Watch II", "10% increased crit chance"], ["Sentinel Discipline II", "10% increased healing received"]]],
        ["Capstone", [["Phalanx", "Shield Wall also gives every ally 1 Counter"], ["Interrupt", "A Vigil strike that is a critical hit stops the enemy's attack"], ["Unmovable", "While above 50% HP, no hit takes more than 20% of your max HP"]]]
      ]
    },
    Dragoon: {
      sourceKey: "srcTrelloMissing",
      paths: ["Sky", "Hunt", "Spearhead"],
      rows: [
        ["Small", [["Sky I", "10% increased damage with Leap"], ["Hunt I", "10% increased damage vs beasts and bosses"], ["Spearhead I", "Leap: the enemy behind takes 70% (was 60%)"]]],
        ["Notable", [["(nome desconhecido)", "Leap gives you Airborne"], ["(nome desconhecido)", "Skewer ignores 50% of the target's Armor"], ["(nome desconhecido)", "Leap: the enemy behind takes 100%"]]],
        ["Small", [["Sky II", "4% increased crit chance"], ["Hunt II", "7% increased crit chance"], ["Spearhead II", "+1 Bleed stack applied"]]],
        ["Capstone", [["(nome desconhecido)", "Whenever an enemy dies, Leap's cooldown ends"], ["(nome desconhecido)", "20% increased damage vs bosses; Skewer also gives Vulnerable for 2 turns"], ["(nome desconhecido)", "Impale also hits the enemy behind your target for 60%"]]]
      ]
    },
    Gladiator: {
      sourceKey: "srcTrello",
      paths: ["Showman", "Brawl", "Bloodsport"],
      rows: [
        ["Small", [["Showman 1", "Max Favor 6"], ["Brawl 1", "+10 Armor"], ["Bloodsport 1", "10% more damage vs bleeding enemies"]]],
        ["Notable", [["Roar of the Crowd", "First time you reach full Favor in a fight: every ally (and you) gets Inspire for 2 turns"], ["Come at Me", "Crowd Pleaser also gives Taunted for 1 turn"], ["Grand Entrance", "After your first hit each fight, get 3 Favor"]]],
        ["Small", [["Showman 2", "10% increased crit chance"], ["Brawl 2", "8% more max HP"], ["Bloodsport 2", "+1 Bleed stack when you apply Bleed"]]],
        ["Capstone", [["Glory", "Spear Throw only uses half your Favor"], ["Bring It", "+1 Favor per hit you take (blocked hits too)"], ["Thumbs Down", "Spear Throw with 5 Favor kills a non-boss target below 30% HP"]]]
      ]
    },
    Skald: {
      sourceKey: "srcFaqPartial",
      paths: ["Caminho 1", "Caminho 2", "Caminho 3"],
      rows: [
        ["Notable", [["Notable", "Verse's Finale applies Haste"], ["Notable", "Reaching 3 Verse stacks gives Fortify"], ["Notable", "Verse also deals damage (scales with Spirit)"]]],
        ["Capstone", [["Capstone", "Verse's Finale does not use up the Verse stacks"], ["Capstone", "Start each fight with 2 Verse stacks"], ["Capstone", "Verse's Finale deals a huge amount of damage (scales with Spirit)"]]]
      ]
    },
    Marksman: {
      sourceKey: "srcTrello",
      paths: ["Drill", "Precision", "Discipline"],
      rows: [
        ["Small", [["Marksman Drill I", "10% increased damage with Volley"], ["Marksman Precision I", "+10% crit damage"], ["Marksman Discipline I", "+1 Energy at the start of each fight"]]],
        ["Notable", [["Covering Fire", "Volley gives every enemy Slow for 1 turn"], ["Bullseye", "Your critical hits ignore Armor"], ["Conserve", "Start a turn at full Energy: get Conserve (skills cost 1 less)"]]],
        ["Small", [["Marksman Drill II", "+10% crit damage"], ["Marksman Precision II", "10% increased crit chance"], ["Marksman Discipline II", "8% increased max HP"]]],
        ["Capstone", [["Barrage", "Volley has no cooldown"], ["Deadeye", "After Steady Aim, Aimed Shot is a crit that deals 200% damage"], ["By the Book", "Each turn you use a different action than last turn: +1 Drilled (up to 3)"]]]
      ]
    },
    Gunner: {
      sourceKey: "srcTrello",
      paths: ["Flame", "Risk", "Rough"],
      rows: [
        ["Small", [["Gunner Flame I", "10% increased fire damage"], ["Gunner Risk I", "10% increased crit chance"], ["Gunner Rough I", "8% increased max HP"]]],
        ["Notable", [["Hot Shot", "Blast and Scattershot also put 2 Burn on each target"], ["Double or Nothing", "+10% Blast misfire chance, 40% increased Blast damage"], ["Out of Sight", "Scattershot gives you Hidden for 1 turn"]]],
        ["Small", [["Gunner Flame II", "Each time you put Burn, +1 extra Burn"], ["Gunner Risk II", "+10% crit damage"], ["Gunner Rough II", "+10 Armor"]]],
        ["Capstone", [["Thunderclap", "+100% Scattershot damage and Stun 1 turn on every enemy; Scattershot cooldown +2"], ["Lucky Shot", "A misfire gives the Energy back and gives you Lucky"], ["Reload", "Once a round, after Blast, use Blast again right away for 1 Energy"]]]
      ]
    }
  }
};
