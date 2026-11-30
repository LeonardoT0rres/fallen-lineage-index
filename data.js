const FL_DATA = {
  origins: [
    { id: "Exile", name: "Exile", bonus: "+20% Strength, +5% Agility, +5% damage dealt", stats: { strPct: 0.20, agiPct: 0.05, dmgPct: 5 } },
    { id: "Acolyte", name: "Acolyte", bonus: "+15% Magic, +10% Spirit, +10% healing done", stats: { magPct: 0.15, spiPct: 0.10, healPct: 10 } },
    { id: "Hunter", name: "Hunter", bonus: "+15% Agility, +10% Strength, +10% damage dealt with status effects", stats: { agiPct: 0.15, strPct: 0.10, statusDmgPct: 10 } },
    { id: "Scholar", name: "Scholar", bonus: "+20% Magic, +5% Spirit, +1 max Energy", stats: { magPct: 0.20, spiPct: 0.05, maxEn: 1 } }
  ],

  races: [
    {
      id: "Sobekan", name: "Sobekan", rarity: "Common", odds: 30.0,
      statsText: "+5 HP, +5 Strength", stats: { hp: 5, str: 5 },
      ability: "Lie in Wait — You get 1 Counter when you use Focus.",
      lineages: [
        { name: "Tebtun", odds: 60.0, bonus: "+5 HP", stats: { hp: 5 }, effect: "The enemy your counter strikes gets Taunted for 1 turn." },
        { name: "Gebelin", odds: 25.0, bonus: "+5 HP", stats: { hp: 5 }, effect: "Your counter strikes put 2 Bleed on the enemy." },
        { name: "Silsel", odds: 11.0, bonus: "+5 HP", stats: { hp: 5 }, effect: "Your counter strikes give the enemy Vulnerable for 1 turn." },
        { name: "Ombo", odds: 3.5, bonus: "+5 HP", stats: { hp: 5 }, effect: "Gain 1 Energy with each counter strike." },
        { name: "Shedan", odds: 0.5, bonus: "+10 HP", stats: { hp: 10 }, effect: "Your counter strike is the last skill you used on an enemy (if ready & have Energy). Otherwise Attack." }
      ]
    },
    {
      id: "Thothan", name: "Thothan", rarity: "Common", odds: 30.0,
      statsText: "+10 Magic, +5 Spirit", stats: { mag: 10, spi: 5 },
      ability: "Reckoning — Every third skill you use that costs Energy is free.",
      lineages: [
        { name: "Nakus", odds: 60.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "That skill is a critical hit (Note: 30 Nov player report indicates free only)." },
        { name: "Dakkan", odds: 25.0, bonus: "+10 Spirit", stats: { spi: 10 }, effect: "That skill puts each status on twice." },
        { name: "Sakar", odds: 11.0, bonus: "+10 Magic", stats: { mag: 10 }, effect: "That skill does not start a cooldown." },
        { name: "Tunel", odds: 3.5, bonus: "+10 Magic", stats: { mag: 10 }, effect: "A skill on one enemy then hits every enemy; on one ally helps every ally." },
        { name: "Kemen", odds: 0.5, bonus: "+10 Magic, +10 Spirit", stats: { mag: 10, spi: 10 }, effect: "That skill does not end your turn. You act again right away." }
      ]
    },
    {
      id: "Anubar", name: "Anubar", rarity: "Rare", odds: 12.5,
      statsText: "+10 Strength, +5 Agility", stats: { str: 10, agi: 5 },
      ability: "Cull — Hits take down enemies left below 5% HP (Bosses/minibosses take +25% dmg below 15% HP instead).",
      lineages: [
        { name: "Imyut", odds: 60.0, bonus: "+10 Strength", stats: { str: 10 }, effect: "Each enemy you cull heals you for 10% of max HP." },
        { name: "Kynan", odds: 25.0, bonus: "+10 Spirit", stats: { spi: 10 }, effect: "Harmful statuses of each culled enemy transfer to the lowest HP enemy." },
        { name: "Asyar", odds: 11.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "Critical hits cull enemies left below 12% HP." },
        { name: "Tepdu", odds: 3.5, bonus: "+10 Strength", stats: { str: 10 }, effect: "Each time you cull, every other enemy gets Fear for 1 turn." },
        { name: "Kenta", odds: 0.5, bonus: "+10 Strength, +10 Agility", stats: { str: 10, agi: 10 }, effect: "Culled enemy revives on your side at 30% HP until fight ends (max 4 fighters)." }
      ]
    },
    {
      id: "Kepra", name: "Kepra", rarity: "Rare", odds: 12.5,
      statsText: "+5 HP, +5 Spirit", stats: { hp: 5, spi: 5 },
      ability: "Dawn — Your oldest harmful status ends at the start of each of your turns.",
      lineages: [
        { name: "Gorab", odds: 60.0, bonus: "+5 HP", stats: { hp: 5 }, effect: "You also heal for 5% of max HP." },
        { name: "Neken", odds: 25.0, bonus: "+10 Spirit", stats: { spi: 10 }, effect: "That status goes to the enemy that gave it." },
        { name: "Busar", odds: 11.0, bonus: "+10 Magic", stats: { mag: 10 }, effect: "You also gain 1 Energy." },
        { name: "Karnet", odds: 3.5, bonus: "+5 HP", stats: { hp: 5 }, effect: "The oldest harmful status on the ally with the most also ends." },
        { name: "Iunar", odds: 0.5, bonus: "+5 HP, +10 Spirit", stats: { hp: 5, spi: 10 }, effect: "That status turns into its opposite for 2 turns (DoT->Regen, Weak/Curse->Inspire, Control->Steadfast)." }
      ]
    },
    {
      id: "Sekmar", name: "Sekmar", rarity: "Epic", odds: 5.5,
      statsText: "+10 Strength, +2.5 HP", stats: { str: 10, hp: 2.5 },
      ability: "Fire Breath — Your Attack deals fire damage and puts 1 Burn on the target.",
      lineages: [
        { name: "Leonta", odds: 60.0, bonus: "+10 Strength", stats: { str: 10 }, effect: "Melee attackers get 1 Burn." },
        { name: "Sacmis", odds: 25.0, bonus: "+10 Strength", stats: { str: 10 }, effect: "Your damaging skills also put 1 Burn on the target." },
        { name: "Shesmet", odds: 11.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "Your Attack has 75% crit chance against enemies with Burn (28 Nov patch)." },
        { name: "Nesra", odds: 3.5, bonus: "+10 Magic", stats: { mag: 10 }, effect: "When your Burn deals damage, every other enemy gets 1 Burn (up to 1/round)." },
        { name: "Mennef", odds: 0.5, bonus: "+10 Strength, +10 Magic", stats: { str: 10, mag: 10 }, effect: "Burn from you loses no stacks until you go down." }
      ]
    },
    {
      id: "Amuni", name: "Amuni", rarity: "Epic", odds: 5.5,
      statsText: "+10 Agility, +5 Magic", stats: { agi: 10, mag: 5 },
      ability: "Unseen — You start each fight with Hidden for 2 turns.",
      lineages: [
        { name: "Hibin", odds: 60.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "Your hits while you have Hidden are critical hits." },
        { name: "Siwan", odds: 25.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "Taking down an enemy gives you Hidden for 1 turn." },
        { name: "Barkal", odds: 11.0, bonus: "+10 Magic", stats: { mag: 10 }, effect: "Your skills cost 1 less Energy while you have Hidden." },
        { name: "Ipat", odds: 3.5, bonus: "+10 Agility", stats: { agi: 10 }, effect: "You get Haste for 2 turns when Hidden ends." },
        { name: "Wasar", odds: 0.5, bonus: "+10 Agility, +10 Magic", stats: { agi: 10, mag: 10 }, effect: "Attacks, skills and damage do not end your Hidden. Takedowns while Hidden add +1 turn (up to 3)." }
      ]
    },
    {
      id: "Osiran", name: "Osiran", rarity: "Legendary", odds: 1.75,
      statsText: "+5 HP, +5 Spirit", stats: { hp: 5, spi: 5 },
      ability: "Return — Once a fight, when you would go down, come back next round with 40% HP (+fight-start effects on 30 Nov).",
      lineages: [
        { name: "Gaab", odds: 60.0, bonus: "+5 HP", stats: { hp: 5 }, effect: "You also get Shield equal to 20% of your max HP." },
        { name: "Bigga", odds: 25.0, bonus: "+10 Spirit", stats: { spi: 10 }, effect: "Every enemy then gets Fear for 2 turns." },
        { name: "Jedu", odds: 11.0, bonus: "+10 Magic", stats: { mag: 10 }, effect: "Come back with full Energy and all cooldowns ended." },
        { name: "Oseron", odds: 3.5, bonus: "+10 Strength", stats: { str: 10 }, effect: "From then on, your hits heal you for 20% of their damage." },
        { name: "Abdu", odds: 0.5, bonus: "+5 HP, +10 Spirit", stats: { hp: 5, spi: 10 }, effect: "Keep fighting as a Wraith for 1 turn instead of going down, then have 50% HP." }
      ]
    },
    {
      id: "Neftis", name: "Neftis", rarity: "Legendary", odds: 1.75,
      statsText: "+10 Spirit, +2.5 HP", stats: { spi: 10, hp: 2.5 },
      ability: "Lifeline — Once a fight, first time you or an ally would go down, left at 10% max HP and DoTs end.",
      lineages: [
        { name: "Deshan", odds: 60.0, bonus: "+5 HP", stats: { hp: 5 }, effect: "That fighter gets Fortify for 2 turns." },
        { name: "Seperu", odds: 25.0, bonus: "+10 Spirit", stats: { spi: 10 }, effect: "The enemy that struck gets Marked for 2 turns." },
        { name: "Diosa", odds: 11.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "You get 2 Counter." },
        { name: "Memphet", odds: 3.5, bonus: "+10 Strength", stats: { str: 10 }, effect: "You strike that enemy right away with a guaranteed crit Attack." },
        { name: "Nebhet", odds: 0.5, bonus: "+10 Spirit, +10 Strength", stats: { spi: 10, str: 10 }, effect: "Works once per fight EACH for you and every ally; each save gives Inspire 2 & Haste 1." }
      ]
    },
    {
      id: "Setari", name: "Setari", rarity: "Mythic", odds: 0.25,
      statsText: "+10 Agility, +5 Strength", stats: { agi: 10, str: 5 },
      ability: "Storm — Your critical hits give the target 5 Daze (once per enemy/fight; Bosses get Vulnerable 2).",
      lineages: [
        { name: "Kelis", odds: 60.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "Another enemy takes 30% of the damage." },
        { name: "Dakhel", odds: 25.0, bonus: "+10 Spirit", stats: { spi: 10 }, effect: "Your critical hits give you 1 Energy, once a turn." },
        { name: "Nakad", odds: 11.0, bonus: "+10 Strength", stats: { str: 10 }, effect: "An enemy given Daze this way also gets Vulnerable for 1 turn." },
        { name: "Avar", odds: 3.5, bonus: "+10 Agility", stats: { agi: 10 }, effect: "No once-per-enemy limit on Storm's 5 Daze (only Steadfast stops it)." },
        { name: "Nubet", odds: 0.5, bonus: "+10 Agility, +10 Strength", stats: { agi: 10, str: 10 }, effect: "Your critical hits also strike every other enemy once." }
      ]
    },
    {
      id: "Atenor", name: "Atenor", rarity: "Mythic", odds: 0.25,
      statsText: "+10 Magic, +5 Spirit", stats: { mag: 10, spi: 5 },
      ability: "Sunlight — Your hits cannot be dodged.",
      lineages: [
        { name: "Jaru", odds: 60.0, bonus: "+10 Magic", stats: { mag: 10 }, effect: "Your damage is holy damage." },
        { name: "Kawan", odds: 25.0, bonus: "+10 Spirit", stats: { spi: 10 }, effect: "Your hits give the target Blind for 1 turn." },
        { name: "Sesbi", odds: 11.0, bonus: "+10 Agility", stats: { agi: 10 }, effect: "Your hits give the target Marked for 1 turn." },
        { name: "Gempa", odds: 3.5, bonus: "+10 Magic", stats: { mag: 10 }, effect: "This round, your allies' hits on an enemy you hit cannot be dodged either." },
        { name: "Akhet", odds: 0.5, bonus: "+10 Magic, +10 Spirit", stats: { mag: 10, spi: 10 }, effect: "Your critical hits deal true damage." }
      ]
    }
  ],

  baseClasses: [
    {
      id: "Warrior", name: "Warrior", weapon: "Sword", stat: "Strength", attack: 8, threat: 150,
      skills: [
        { name: "Lunge", lv: 1, en: 2, cd: 0, target: "Single enemy", tags: ["Hit"], desc: "Deals 12 physical damage (Strength). Cannot be dodged. Target gets Vulnerable for 2 turns." },
        { name: "Pommel Strike", lv: 10, en: 1, cd: 1, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 6 physical damage (Strength). Vulnerable target loses Vulnerable and gets 3 Daze; else Vulnerable 1t." }
      ],
      supers: [
        {
          id: "Knight", name: "Knight", alignment: "Lawful", role: "Support tank", paths: ["Bulwark", "Oath", "Crusade"],
          skills: [
            { name: "Vow of Protection", lv: 20, en: 2, cd: 2, target: "One ally", tags: ["Buff"], desc: "An ally gets Guarded by you for 2 turns. You get Fortify for 1 turn." },
            { name: "Judgement", lv: 30, en: 3, cd: 2, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 16 holy damage (Strength). +30% dmg vs Oathbroken. Target gets Blind for 1 turn." }
          ]
        },
        {
          id: "Sellsword", name: "Sellsword", alignment: "Neutral", role: "Balanced: DPS or tank", paths: ["Bounty", "Forms", "Survivor"],
          skills: [
            { name: "Contract", lv: 20, en: 1, cd: 3, target: "Single enemy", tags: ["Debuff"], desc: "Target gets Contract for 3 turns (+30% dmg from you, +15% from allies). Does not end your turn." },
            { name: "Stance Shift", lv: 30, en: 0, cd: 1, target: "Self", tags: ["Stance"], desc: "Takes Striking Stance or swaps Striking/Guarding. Gain 1 Energy. First one doesn't end turn." }
          ]
        },
        {
          id: "Berserker", name: "Berserker", alignment: "Chaotic", role: "DPS, self-buffs, lifesteal", paths: ["Fury", "Pain", "Rampage"],
          skills: [
            { name: "Blood Frenzy", lv: 20, en: 0, cd: 3, target: "Self", tags: ["Buff"], desc: "Costs 15% of your max HP. You get Frenzy for 3 turns (+20% MORE dmg, Attack hits all)." },
            { name: "Reckless Swing", lv: 30, en: 2, cd: 1, target: "Single enemy", tags: ["Hit"], desc: "Deals 18 physical damage (Strength). +1% dmg per 2% missing HP. You get Overextended 1t." }
          ]
        }
      ]
    },
    {
      id: "Rogue", name: "Rogue", weapon: "Daggers", stat: "Agility", attack: 8, threat: 100,
      skills: [
        { name: "Twin Cut", lv: 1, en: 2, cd: 0, target: "Single enemy", tags: ["Hit", "Combo"], desc: "Hits twice for 6 physical damage each (Agility). 50% chance per hit to apply 1 Bleed." },
        { name: "Deep Cut", lv: 10, en: 1, cd: 1, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 5 physical damage (Agility). Doubles the target's Bleed, up to 10." }
      ],
      supers: [
        {
          id: "Duelist", name: "Duelist", alignment: "Lawful", role: "Single-target DPS with counters", paths: ["Code", "Dance", "Precision"],
          skills: [
            { name: "Challenge", lv: 20, en: 1, cd: 3, target: "Single enemy", tags: ["Debuff"], desc: "You and target get Duel for 3 turns. Target can only attack you. Act again right away." },
            { name: "Riposte", lv: 30, en: 2, cd: 2, target: "Self", tags: ["Buff"], desc: "You get 2 Counter and Riposte for 1 turn (+30% dodge, dodges trigger +50% dmg Counter)." }
          ]
        },
        {
          id: "Assassin", name: "Assassin", alignment: "Neutral", role: "Single-target DPS, debuffs, poison", paths: ["Shadows", "Contract", "Venom"],
          skills: [
            { name: "Mark for Death", lv: 20, en: 1, cd: 2, target: "Single enemy", tags: ["Debuff"], desc: "Target gets Marked 3t and Curse 3t. You get Hidden for 1 turn." },
            { name: "Execute", lv: 30, en: 3, cd: 3, target: "Single enemy", tags: ["Hit"], desc: "Deals 20 physical damage (Agility). +50% dmg vs Marked below 40% HP. Takedown: Hidden 2t & +2 Energy." }
          ]
        },
        {
          id: "Outlaw", name: "Outlaw", alignment: "Chaotic", role: "Anti-buff DPS, steals buffs", paths: ["Dirty", "Thief", "Getaway"],
          skills: [
            { name: "Pocket Sand", lv: 20, en: 1, cd: 2, target: "Single enemy", tags: ["Debuff", "Control"], desc: "Target gets Blind for 2 turns. 50% chance to inflict Silence for 1 turn." },
            { name: "Rob", lv: 30, en: 2, cd: 2, target: "Single enemy", tags: ["Hit", "Combo"], desc: "Hits twice for 10 physical damage (Agility). Steals 1 buff (or Haste 1t if none)." }
          ]
        }
      ]
    },
    {
      id: "Mage", name: "Mage", weapon: "Staff", stat: "Magic", attack: 8, threat: 90,
      skills: [
        { name: "Firebolt", lv: 1, en: 2, cd: 0, target: "Single enemy", tags: ["Hit", "Projectile", "Debuff"], desc: "Deals 12 fire damage (Magic). Puts 2 Burn on the target." },
        { name: "Fire Wall", lv: 10, en: 2, cd: 3, target: "All enemies", tags: ["Area", "Debuff"], desc: "Every enemy gets Fire Wall for 3 turns (5 Burn on melee attack)." }
      ],
      supers: [
        {
          id: "Priest", name: "Priest", alignment: "Lawful", role: "DPS with healing", paths: ["Devotion", "Doctrine", "Sanctuary"],
          skills: [
            { name: "Mend", lv: 20, en: 2, cd: 1, target: "One ally", tags: ["Heal"], desc: "Heals an ally for 18 (Magic). Ends one harmful status on the ally." },
            { name: "Smite", lv: 30, en: 3, cd: 2, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 30 holy damage (Magic). Blind 2t. Lowest % HP ally heals 30% of damage." }
          ]
        },
        {
          id: "Druid", name: "Druid", alignment: "Neutral", role: "Poison / regen", paths: ["Decay", "Growth", "Balance"],
          skills: [
            { name: "Thornroot", lv: 20, en: 2, cd: 2, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 12 nature damage (Magic). Puts 3 Poison and Slow for 2 turns." },
            { name: "Wild Growth", lv: 30, en: 2, cd: 3, target: "All allies", tags: ["Area", "Buff"], desc: "You and every ally get Regen for 3 turns." }
          ]
        },
        {
          id: "Pyromancer", name: "Pyromancer", alignment: "Chaotic", role: "Fire, Burn stacking", paths: ["Inferno", "Overheat", "Volatile"],
          skills: [
            { name: "Ignite", lv: 20, en: 2, cd: 1, target: "All enemies", tags: ["Area", "Debuff"], desc: "Puts 2 Burn on every enemy. You get 1 Heat." },
            { name: "Detonate", lv: 30, en: 3, cd: 3, target: "Single enemy", tags: ["Hit"], desc: "Consumes target's Burn. Deals 18 + 3/Burn fire damage (Magic). Half Burn spreads to others." }
          ]
        }
      ]
    },
    {
      id: "Lancer", name: "Lancer", weapon: "Spear", stat: "Strength", attack: 8, threat: 120,
      skills: [
        { name: "Impale", lv: 1, en: 2, cd: 0, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 11 physical damage (Strength). Target gets Sunder for 2 turns." },
        { name: "Hold the Line", lv: 10, en: 2, cd: 3, target: "Self", tags: ["Buff", "Control"], desc: "Every enemy gets Taunted 1t and Fear 1t. You get Fortify for 2 turns." }
      ],
      supers: [
        {
          id: "Sentinel", name: "Sentinel", alignment: "Lawful", role: "Tank", paths: ["Formation", "Watch", "Discipline"],
          skills: [
            { name: "Shield Wall", lv: 20, en: 2, cd: 3, target: "All allies", tags: ["Area", "Buff"], desc: "You and every ally get Fortify 2t. You get Rallying 2t." },
            { name: "Vigil", lv: 30, en: 2, cd: 2, target: "Self", tags: ["Buff"], desc: "You get Vigil for 1 turn (strikes enemies attacking allies for 10 physical damage)." }
          ]
        },
        {
          id: "Dragoon", name: "Dragoon", alignment: "Neutral", role: "DPS", paths: ["Sky", "Hunt", "Spearhead"],
          skills: [
            { name: "Leap", lv: 20, en: 2, cd: 2, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 14 physical damage (Strength), hits enemy behind for 60%. Both get Sunder 1t." },
            { name: "Skewer", lv: 30, en: 3, cd: 3, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 20 physical damage (Strength). +30% vs beasts/bosses. Puts 3 Bleed." }
          ]
        },
        {
          id: "Gladiator", name: "Gladiator", alignment: "Chaotic", role: "Favor-stacking DPS", paths: ["Showman", "Brawl", "Bloodsport"],
          skills: [
            { name: "Crowd Pleaser", lv: 20, en: 2, cd: 2, target: "Single enemy", tags: ["Hit"], desc: "Deals 12 physical damage (Strength). Gain 1 Favor (2 on crit)." },
            { name: "Spear Throw", lv: 30, en: 2, cd: 1, target: "Single enemy", tags: ["Hit", "Projectile"], desc: "Deals 15 physical damage (Strength). Consumes Favor (+10%/stack; 5 Daze at 5 Favor)." }
          ]
        }
      ]
    },
    {
      id: "Bard", name: "Bard", weapon: "Lute", stat: "Spirit", attack: 12, threat: 90,
      skills: [
        { name: "Rousing Chord", lv: 1, en: 1, cd: 0, target: "All allies", tags: ["Area", "Buff"], desc: "Party gets Inspire for 2 turns. Once a round, an ally song does not end your turn." },
        { name: "Lullaby", lv: 10, en: 2, cd: 3, target: "Single enemy", tags: ["Control"], desc: "The target gets Asleep for 3 turns." }
      ],
      supers: [
        {
          id: "Herald", name: "Herald", alignment: "Lawful", role: "Support / control", paths: ["Authority", "Law", "Banner"],
          skills: [
            { name: "Command", lv: 20, en: 3, cd: 3, target: "One ally", tags: ["Once"], desc: "An ally or you acts once more right away (gives no Energy; self-cast doesn't end turn)." },
            { name: "Decree", lv: 30, en: 2, cd: 2, target: "Single enemy", tags: ["Hit", "Debuff"], desc: "Deals 20 holy damage (Spirit). Target gets Sentenced 2t. Party gets Decree 2t & cleanses 1 control." }
          ]
        },
        {
          id: "Skald", name: "Skald", alignment: "Neutral", role: "Heals, Verse damage", paths: ["Epic", "Lore", "Chant"],
          skills: [
            { name: "Verse", lv: 20, en: 1, cd: 0, target: "All allies", tags: ["Area", "Heal"], desc: "Party heals 4 (Spirit), random enemy takes Spirit shadow dmg, +1 Verse (at 3: Finale Inspire & Regen 2t)." },
            { name: "Saga", lv: 30, en: 1, cd: 3, target: "Single enemy", tags: ["Hit"], desc: "Deals 20 shadow damage (Spirit), +20%/Verse. +1 Verse. Party gets Saga & Keen 2t." }
          ]
        },
        {
          id: "Jester", name: "Jester", alignment: "Chaotic", role: "Random tricks, Taunt, Mocked", paths: ["Luck", "Ridicule", "Mayhem"],
          skills: [
            { name: "Mockery", lv: 20, en: 1, cd: 2, target: "Single enemy", tags: ["Hit", "Control"], desc: "Deals 14 shadow damage (Spirit). Target gets Taunted 1t and Mocked 1t." },
            { name: "Bag of Tricks", lv: 30, en: 1, cd: 1, target: "Single enemy", tags: ["Hit"], desc: "Deals 16 shadow damage (Spirit) + 1 of 5 random effects (3 Daze, party Haste, AoE Blind, 2x dmg, party 10% heal)." }
          ]
        }
      ]
    },
    {
      id: "Archer", name: "Archer", weapon: "Bow", stat: "Agility", attack: 8, threat: 100,
      skills: [
        { name: "Aimed Shot", lv: 1, en: 2, cd: 0, target: "Single enemy", tags: ["Hit", "Projectile"], desc: "Deals 14 physical damage (Agility). +75% more crit chance." },
        { name: "Pinning Shot", lv: 10, en: 1, cd: 0, target: "Single enemy", tags: ["Hit", "Projectile", "Debuff"], desc: "Deals 6 physical damage (Agility). Slowed target loses Slow and gets 3 Daze; else Slow 2t." }
      ],
      supers: [
        {
          id: "Marksman", name: "Marksman", alignment: "Lawful", role: "Strong AoE + single target", paths: ["Drill", "Precision", "Discipline"],
          skills: [
            { name: "Volley", lv: 20, en: 3, cd: 2, target: "All enemies", tags: ["Hit", "Area"], desc: "Deals 11 physical damage to every enemy (Agility)." },
            { name: "Steady Aim", lv: 30, en: 1, cd: 3, target: "Self", tags: ["Once", "Buff"], desc: "You get Keen for 2 turns and Steady (next hit undodgeable/unblockable)." }
          ]
        },
        {
          id: "Ranger", name: "Ranger", alignment: "Neutral", role: "DPS with debuffs and crowd control", paths: ["Falconry", "Traps", "Wilds"],
          skills: [
            { name: "Call Hawk", lv: 20, en: 2, cd: 4, target: "Self", tags: ["Once", "Buff"], desc: "Hawk acts after each turn for 4 physical damage (Agility) with 50% chance for 1 Bleed." },
            { name: "Snare Trap", lv: 30, en: 2, cd: 3, target: "Single enemy", tags: ["Control"], desc: "The target gets Snared (5 Daze at start of next turn)." }
          ]
        },
        {
          id: "Gunner", name: "Gunner", alignment: "Chaotic", role: "AoE DPS", paths: ["Flame", "Risk", "Rough"],
          skills: [
            { name: "Blast", lv: 20, en: 2, cd: 1, target: "Single enemy", tags: ["Hit", "Projectile"], desc: "Deals 20 physical damage (Agility). +50% crit dmg. 15% misfire (0 dmg, lose 5% max HP)." },
            { name: "Scattershot", lv: 30, en: 3, cd: 3, target: "All enemies", tags: ["Hit", "Area", "Debuff"], desc: "Deals 14 fire damage to every enemy (Agility) + 1 Burn. Lose 5% max HP." }
          ]
        }
      ]
    }
  ],

  ultras: [
    // WARRIOR -> KNIGHT
    { id: "Paladin", name: "Paladin", base: "Warrior", super: "Knight", alignment: "Lawful", stat: "Strength",
      passive: "AEGIS — Each time you give Guarded, the ally also gets a Shield of 45.",
      skills: [
        { name: "Last Oath", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 holy dmg AoE (Str), Blind 2t, party 60 Shield." },
        { name: "Sanctify", lv: 40, en: 2, cd: 2, tags: ["Buff"], desc: "Ally gets 54 Shield and Regen 2t." },
        { name: "Radiant Strike", lv: 50, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "17 holy dmg (Str), Blind 1t, lowest % HP ally heals 30% of dmg." }
      ],
      branches: [
        { name: "First Light", nodes: [
          { type: "Small", name: "Bright Blade", desc: "Radiant Strike deals 20% increased damage." },
          { type: "Notable", name: "Dawn Blade", desc: "Radiant Strike heals 20% more of the damage: 50%." },
          { type: "Small", name: "Blinding Light", desc: "Blind from you lasts 1 turn longer." },
          { type: "Capstone", name: "Shining Oath", desc: "Radiant Strike also gives every enemy Blind for 1 turn." }
        ]},
        { name: "Faith", nodes: [
          { type: "Small", name: "Strong Vow", desc: "Aegis gives a Shield of 15 more: 60." },
          { type: "Notable", name: "Holy Bastion", desc: "Sanctify also puts the ally under Guarded for 2 turns." },
          { type: "Small", name: "Quick Sanctify", desc: "Sanctify's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Sanctuary of All", desc: "Sanctify gives its Shield and Regen to every ally." }
        ]},
        { name: "Zeal", nodes: [
          { type: "Small", name: "Oathkeeper", desc: "Last Oath deals 20% increased damage." },
          { type: "Notable", name: "Zealous", desc: "15% increased damage against enemies with Blind." },
          { type: "Small", name: "Long Dawn", desc: "Last Oath's Blind lasts 1 turn longer." },
          { type: "Capstone", name: "Unbroken Oath", desc: "Last Oath also puts every ally under Guarded for 1 turn." }
        ]}
      ]
    },
    { id: "Rune Knight", name: "Rune Knight", base: "Warrior", super: "Knight", alignment: "Neutral", stat: "Strength",
      passive: "RUNECARVER — Each time you block a hit, you get 1 Runeglow.",
      skills: [
        { name: "Runebreak", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 physical dmg AoE (Str), Weak 2t, party Fortify 2t." },
        { name: "Rune of Warding", lv: 40, en: 2, cd: 3, tags: ["Buff"], desc: "Fortify 2t, 54 Shield, +1 Runeglow." },
        { name: "Runic Strike", lv: 50, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "16 physical dmg (Str), Sunder 2t, +1 Runeglow." }
      ],
      branches: [
        { name: "Carving", nodes: [
          { type: "Small", name: "Deep Strike", desc: "Runic Strike deals 20% increased damage." },
          { type: "Notable", name: "Deep Runes", desc: "Runeglow can go up to 4 instead of 3." },
          { type: "Small", name: "Carved Edge", desc: "Runic Strike gives 1 more Runeglow." },
          { type: "Capstone", name: "Shattering Runes", desc: "Runebreak also gives every enemy Sunder for 2 turns." }
        ]},
        { name: "Wardcraft", nodes: [
          { type: "Small", name: "Quick Rune", desc: "Rune of Warding's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Warding Glyph", desc: "Rune of Warding gives a Shield of 30 more." },
          { type: "Small", name: "Ward Stone", desc: "Rune of Warding gives 1 more Runeglow." },
          { type: "Capstone", name: "Rune Bulwark", desc: "Runebreak also gives you and every ally a Shield of 45." }
        ]},
        { name: "Runic Blows", nodes: [
          { type: "Small", name: "Runebreaker", desc: "Runebreak deals 20% increased damage." },
          { type: "Notable", name: "Rune Shield", desc: "+10% block chance while you have Runeglow." },
          { type: "Small", name: "Runed Guard", desc: "Each block gives 1 more Runeglow: 2." },
          { type: "Capstone", name: "Living Runes", desc: "While you have Runeglow, you take 10% less damage." }
        ]}
      ]
    },
    { id: "Death Knight", name: "Death Knight", base: "Warrior", super: "Knight", alignment: "Chaotic", stat: "Strength",
      passive: "DEATH'S SHADOW — Melee attackers get Fear 2t. Each enemy that goes down heals you for 8% of max HP.",
      skills: [
        { name: "Soul Harvest", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 26 shadow dmg AoE (Str), Oathbroken 2t, Fear 1t." },
        { name: "Soul Rend", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "17 shadow dmg (Str), Oathbroken 2t, heal 30% of dmg." },
        { name: "Grave Grasp", lv: 50, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "6 shadow dmg AoE (Str), Slow 2t." }
      ],
      branches: [
        { name: "Reaping", nodes: [
          { type: "Small", name: "Hungry Blade", desc: "Soul Rend deals 20% increased damage." },
          { type: "Notable", name: "Broken Vow", desc: "20% increased shadow damage against enemies with Oathbroken." },
          { type: "Small", name: "Lasting Vow", desc: "Oathbroken from you lasts 1 turn longer." },
          { type: "Capstone", name: "Reaper's Toll", desc: "Death's Shadow heals 4% more max HP on takedown: 12%." }
        ]},
        { name: "Graves", nodes: [
          { type: "Small", name: "Cold Earth", desc: "Grave Grasp deals 25% increased damage." },
          { type: "Notable", name: "Cold Grip", desc: "Slow from you lasts 1 turn longer." },
          { type: "Small", name: "Quick Grasp", desc: "Grave Grasp's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Grave Chill", desc: "Grave Grasp also gives every enemy 2 Chill." }
        ]},
        { name: "Haunting", nodes: [
          { type: "Small", name: "Dread Harvest", desc: "Soul Harvest deals 20% increased damage." },
          { type: "Notable", name: "Dread Presence", desc: "Fear from you lasts 1 turn longer." },
          { type: "Small", name: "Long Shadow", desc: "Death's Shadow's Fear lasts 1 turn longer: 3 turns." },
          { type: "Capstone", name: "Harrowing", desc: "20% increased damage against enemies with Fear." }
        ]}
      ]
    },
    // WARRIOR -> SELLSWORD
    { id: "Spellblade", name: "Spellblade", base: "Warrior", super: "Sellsword", alignment: "Lawful", stat: "Strength",
      passive: "SPELLSTRIKE — Each skill you use makes your next hit a critical hit.",
      skills: [
        { name: "Sword Storm", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 9 physical dmg (Str), Vulnerable 2t." },
        { name: "Blink Strike", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "14 physical dmg (Str), Vulnerable 2t." },
        { name: "Arcane Guard", lv: 50, en: 2, cd: 3, tags: ["Buff"], desc: "54 Shield, Keen 2t." }
      ],
      branches: [
        { name: "Bladework", nodes: [
          { type: "Small", name: "Sharp Blink", desc: "Blink Strike deals 20% increased damage." },
          { type: "Notable", name: "Arcane Momentum", desc: "Once a round, a crit with Attack gives 1 Energy." },
          { type: "Small", name: "Lasting Mark", desc: "Vulnerable from you lasts 1 turn longer." },
          { type: "Capstone", name: "Mage Knight", desc: "Each skill makes your next hit deal 20% more damage." }
        ]},
        { name: "Wards", nodes: [
          { type: "Small", name: "Swift Ward", desc: "Arcane Guard's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Mana Shield", desc: "Arcane Guard gives a Shield of 30 more." },
          { type: "Small", name: "Long Focus", desc: "Arcane Guard's Keen lasts 1 turn longer." },
          { type: "Capstone", name: "Spell Guard", desc: "Arcane Guard also gives you Steadfast for 2 turns." }
        ]},
        { name: "Clarity", nodes: [
          { type: "Small", name: "Storm Blades", desc: "Sword Storm deals 20% increased damage." },
          { type: "Notable", name: "Keen Mind", desc: "Keen from you lasts 1 turn longer." },
          { type: "Small", name: "Arcane Surge", desc: "Arcane Guard also gives you Haste for 1 turn." },
          { type: "Capstone", name: "Spell Keen", desc: "Each skill you use also gives you Keen for 1 turn." }
        ]}
      ]
    },
    { id: "Echo Knight", name: "Echo Knight", base: "Warrior", super: "Sellsword", alignment: "Neutral", stat: "Strength",
      passive: "SECOND SELF — Your echo repeats each Attack you make for 50% of the damage.",
      skills: [
        { name: "Echo Legion", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 10 physical dmg (Str)." },
        { name: "Echo Strike", lv: 40, en: 2, cd: 1, tags: ["Hit", "Combo"], desc: "Hits twice for 10 physical dmg (Str)." },
        { name: "Echo Shift", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Hidden 1t, Haste 1t." }
      ],
      branches: [
        { name: "Echoes", nodes: [
          { type: "Small", name: "Sharp Echo", desc: "Echo Strike deals 20% increased damage." },
          { type: "Notable", name: "Deep Echo", desc: "Echo repeats Attacks for 15% more damage." },
          { type: "Small", name: "Third Cut", desc: "Echo Strike also strikes a second enemy for half damage." },
          { type: "Capstone", name: "Echo of Echoes", desc: "Echo repeats Attacks for 25% more damage." }
        ]},
        { name: "Shifting", nodes: [
          { type: "Small", name: "Quick Shift", desc: "Echo Shift's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Sharp Shift", desc: "Echo Shift also gives you Keen for 2 turns." },
          { type: "Small", name: "Mirror Guard", desc: "Echo Shift also gives you a Shield of 45." },
          { type: "Capstone", name: "Displace", desc: "When you dodge, you get Hidden for 1 turn." }
        ]},
        { name: "The Legion", nodes: [
          { type: "Small", name: "Legion Blades", desc: "Echo Legion deals 20% increased damage." },
          { type: "Notable", name: "Echo Wound", desc: "Echo Legion also gives every enemy Vulnerable 2t." },
          { type: "Small", name: "Lasting Shift", desc: "Echo Shift's Haste lasts 1 turn longer." },
          { type: "Capstone", name: "Twin Selves", desc: "While you have Haste, echo repeats Attacks for +50% dmg." }
        ]}
      ]
    },
    { id: "Wanderblade", name: "Wanderblade", base: "Warrior", super: "Sellsword", alignment: "Chaotic", stat: "Strength",
      passive: "IAIDO — When you Focus, your next hit is a critical hit and deals 20% more damage.",
      skills: [
        { name: "One Cut", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 28 physical dmg AoE (Str), 3 Bleed." },
        { name: "Quickdraw", lv: 40, en: 2, cd: 1, tags: ["Hit"], desc: "18 physical dmg (Str), +30% crit dmg." },
        { name: "Wind Cut", lv: 50, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "8 physical dmg AoE (Str), 2 Bleed." }
      ],
      branches: [
        { name: "Drawing", nodes: [
          { type: "Small", name: "Quick Blade", desc: "Quickdraw deals 20% increased damage." },
          { type: "Notable", name: "Patient Blade", desc: "Focus also gives you Keen for 1 turn." },
          { type: "Small", name: "Deep Draw", desc: "Quickdraw also gives 2 Bleed." },
          { type: "Capstone", name: "Swift Breath", desc: "Focus also gives you Haste for 1 turn." }
        ]},
        { name: "Wind", nodes: [
          { type: "Small", name: "Sharp Wind", desc: "Wind Cut deals 25% increased damage." },
          { type: "Notable", name: "Cutting Wind", desc: "Each time you give Bleed, 1 more." },
          { type: "Small", name: "Quick Wind", desc: "Wind Cut's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Petal Storm", desc: "Wind Cut also gives every enemy Vulnerable 1t." }
        ]},
        { name: "The Way", nodes: [
          { type: "Small", name: "Last Draw", desc: "One Cut deals 20% increased damage." },
          { type: "Notable", name: "Calm Mind", desc: "Wind Cut also gives you Keen for 2 turns." },
          { type: "Small", name: "Long Cut", desc: "One Cut gives every enemy 1 more Bleed." },
          { type: "Capstone", name: "Masterless", desc: "Each enemy you down gives you 1 Energy." }
        ]}
      ]
    },
    // WARRIOR -> BERSERKER
    { id: "Ancestor Guard", name: "Ancestor Guard", base: "Warrior", super: "Berserker", alignment: "Lawful", stat: "Strength",
      passive: "ANCESTRAL CALL — Each time you get Frenzy, every ally gets Inspire for as many turns.",
      skills: [
        { name: "Host of Ancestors", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 31 physical dmg AoE (Str), Fear 1t, party Fortify 2t." },
        { name: "Spirit Shield", lv: 40, en: 2, cd: 2, tags: ["Buff"], desc: "Ally gets 60 Shield and Fortify 2t." },
        { name: "Ancestor's Blow", lv: 50, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "24 physical dmg (Str), Weak 2t, Frenzy 1t." }
      ],
      branches: [
        { name: "Spirits", nodes: [
          { type: "Small", name: "Quick Spirit", desc: "Spirit Shield's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Elder Ward", desc: "Spirit Shield gives a Shield of 30 more." },
          { type: "Small", name: "Spirit Song", desc: "Spirit Shield also gives Inspire for 1 turn." },
          { type: "Capstone", name: "Ancestors' Answer", desc: "Spirit Shield gives Shield and Fortify to every ally." }
        ]},
        { name: "Blood Kin", nodes: [
          { type: "Small", name: "Elder's Strike", desc: "Ancestor's Blow deals 20% increased damage." },
          { type: "Notable", name: "Ghost Blow", desc: "Ancestor's Blow also hits a second enemy for half dmg." },
          { type: "Small", name: "Long Rage", desc: "Ancestor's Blow's Frenzy lasts 1 turn longer." },
          { type: "Capstone", name: "Elders' Wrath", desc: "15% increased damage against enemies with Weak." }
        ]},
        { name: "Rage", nodes: [
          { type: "Small", name: "Host's Might", desc: "Host of Ancestors deals 20% increased damage." },
          { type: "Notable", name: "Blood of Elders", desc: "+10% lifesteal while you have Frenzy." },
          { type: "Small", name: "War Host", desc: "Host of Ancestors also gives you Frenzy 2t." },
          { type: "Capstone", name: "Battle Kin", desc: "Inspire from you lasts 1 turn longer." }
        ]}
      ]
    },
    { id: "Giantblood", name: "Giantblood", base: "Warrior", super: "Berserker", alignment: "Neutral", stat: "Strength",
      passive: "GIANT'S ENDURANCE — Take 4% less damage per 10% missing max HP, up to 40% less.",
      skills: [
        { name: "Earthshaker", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 31 physical dmg AoE (Str), Slow 2t, Weak 2t." },
        { name: "Boulder Throw", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "24 physical dmg (Str), Slow 2t." },
        { name: "Stone Skin", lv: 50, en: 2, cd: 3, tags: ["Buff"], desc: "Fortify 2t, 60 Shield." }
      ],
      branches: [
        { name: "Stoneblood", nodes: [
          { type: "Small", name: "Quick Skin", desc: "Stone Skin's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Granite", desc: "Stone Skin gives a Shield of 30 more." },
          { type: "Small", name: "Bedrock", desc: "A hit taking >=10% max HP gives Fortify 1t." },
          { type: "Capstone", name: "Mountain Heart", desc: "Giant's Endurance scales up to 60% less damage." }
        ]},
        { name: "Quakes", nodes: [
          { type: "Small", name: "Big Rock", desc: "Boulder Throw deals 20% increased damage." },
          { type: "Notable", name: "Aftershock", desc: "Earthshaker also gives every enemy Sunder 2t." },
          { type: "Small", name: "Deep Quake", desc: "Earthshaker deals 20% increased damage." },
          { type: "Capstone", name: "Rockslide", desc: "Boulder Throw hits a second enemy for half damage." }
        ]},
        { name: "Bulk", nodes: [
          { type: "Small", name: "Rock Spikes", desc: "Stone Skin also gives Thorns 2t." },
          { type: "Notable", name: "Titan's Stand", desc: "Stone Skin also gives Steadfast 2t." },
          { type: "Small", name: "Heavy Rock", desc: "Boulder Throw's Slow lasts 1 turn longer." },
          { type: "Capstone", name: "Last Giant", desc: "While under half HP, 25% increased damage." }
        ]}
      ]
    },
    { id: "Storm Herald", name: "Storm Herald", base: "Warrior", super: "Berserker", alignment: "Chaotic", stat: "Strength",
      passive: "THUNDERBORN — While you have Frenzy, each of your hits gives 1 Shock.",
      skills: [
        { name: "Stormrage", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 10 physical dmg (Str), 1 Shock/hit, Frenzy 2t." },
        { name: "Thunder Roar", lv: 40, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "17 physical dmg AoE (Str), 2 Shock." },
        { name: "Lightning Rend", lv: 50, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "20 physical dmg (Str), 2 Shock, Frenzy 1t." }
      ],
      branches: [
        { name: "Thunder", nodes: [
          { type: "Small", name: "Loud Roar", desc: "Thunder Roar deals 25% increased damage." },
          { type: "Notable", name: "Rolling Thunder", desc: "Each time you give Shock, 1 more." },
          { type: "Small", name: "Quick Roar", desc: "Thunder Roar's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Thunder Call", desc: "Thunder Roar also gives you Frenzy 1t." }
        ]},
        { name: "Storm Fury", nodes: [
          { type: "Small", name: "Bright Rend", desc: "Lightning Rend deals 20% increased damage." },
          { type: "Notable", name: "Raging Storm", desc: "Frenzy from you lasts 1 turn longer." },
          { type: "Small", name: "Forked Rend", desc: "Lightning Rend hits a second enemy for half damage." },
          { type: "Capstone", name: "Standing Storm", desc: "While you have Frenzy, Shock does not fade." }
        ]},
        { name: "Lightning", nodes: [
          { type: "Small", name: "Great Storm", desc: "Stormrage deals 20% increased damage." },
          { type: "Notable", name: "Long Storm", desc: "Stormrage's Frenzy lasts 1 turn longer." },
          { type: "Small", name: "Charged Rend", desc: "Lightning Rend gives 1 more Shock." },
          { type: "Capstone", name: "Lightning Rod", desc: "While you have Frenzy, hits give 2 Shock." }
        ]}
      ]
    },
    // ROGUE -> DUELIST
    { id: "Blade Dancer", name: "Blade Dancer", base: "Rogue", super: "Duelist", alignment: "Lawful", stat: "Agility",
      passive: "VEILED STEPS — Each time you dodge, you get 1 Counter.",
      skills: [
        { name: "The Dance of Veils", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 9 physical dmg (Agi), 2 Bleed/hit." },
        { name: "Veil Cut", lv: 40, en: 2, cd: 1, tags: ["Hit", "Combo"], desc: "Hits twice for 7 physical dmg (Agi), 1 Bleed/hit." },
        { name: "Whirling Veils", lv: 50, en: 2, cd: 3, tags: ["Buff"], desc: "Counter 2t, 48 Shield." }
      ],
      branches: [
        { name: "Veils", nodes: [
          { type: "Small", name: "Sharp Silk", desc: "Veil Cut deals 20% increased damage." },
          { type: "Notable", name: "Red Ribbons", desc: "Your Counters give 2 Bleed." },
          { type: "Small", name: "Third Veil", desc: "Veil Cut cuts a second enemy for half damage." },
          { type: "Capstone", name: "Ribbon Dance", desc: "Each dodge gives 2 Counter." }
        ]},
        { name: "The Dance", nodes: [
          { type: "Small", name: "Quick Veils", desc: "Whirling Veils' cooldown is 1 turn shorter." },
          { type: "Notable", name: "Soft Step", desc: "Whirling Veils also gives Keen 2t." },
          { type: "Small", name: "More Veils", desc: "Whirling Veils gives 1 more Counter." },
          { type: "Capstone", name: "Veil Dance", desc: "+10% dodge chance." }
        ]},
        { name: "Silk", nodes: [
          { type: "Small", name: "Silk Ward", desc: "Whirling Veils gives 24 more Shield." },
          { type: "Notable", name: "Woven Guard", desc: "Whirling Veils also gives Fortify 2t." },
          { type: "Small", name: "Grand Dance", desc: "The Dance of Veils deals 20% increased damage." },
          { type: "Capstone", name: "Last Veil", desc: "The Dance of Veils also gives 3 Counter." }
        ]}
      ]
    },
    { id: "Soulknife", name: "Soulknife", base: "Rogue", super: "Duelist", alignment: "Neutral", stat: "Agility",
      passive: "PSYCHIC BLADES — Each of your hits gives 1 Daze.",
      skills: [
        { name: "Thought Storm", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 physical dmg AoE (Agi), Vulnerable 2t." },
        { name: "Mind Blade", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "17 physical dmg (Agi), 1 Daze." },
        { name: "Telekinesis", lv: 50, en: 2, cd: 3, tags: ["Hit", "Debuff"], desc: "11 physical dmg (Agi), 3 Daze." }
      ],
      branches: [
        { name: "The Blade", nodes: [
          { type: "Small", name: "Keen Thought", desc: "Mind Blade deals 20% increased damage." },
          { type: "Notable", name: "Twin Blades", desc: "Mind Blade hits a second enemy for half damage." },
          { type: "Small", name: "Dizzying Thought", desc: "Mind Blade gives 1 more Daze." },
          { type: "Capstone", name: "Overwhelm", desc: "Each of your hits gives 2 Daze." }
        ]},
        { name: "The Mind", nodes: [
          { type: "Small", name: "Quick Mind", desc: "Telekinesis' cooldown is 1 turn shorter." },
          { type: "Notable", name: "Shattered Mind", desc: "An enemy you Stun also gets Vulnerable 2t." },
          { type: "Small", name: "Heavy Thought", desc: "Telekinesis deals 25% increased damage." },
          { type: "Capstone", name: "Mind Crush", desc: "20% increased damage against enemies with Daze." }
        ]},
        { name: "Focus", nodes: [
          { type: "Small", name: "Storm of Thought", desc: "Thought Storm deals 20% increased damage." },
          { type: "Notable", name: "Psychic Barrier", desc: "Telekinesis also gives 36 Shield." },
          { type: "Small", name: "Dazing Storm", desc: "Thought Storm also gives every enemy 2 Daze." },
          { type: "Capstone", name: "Thoughtform", desc: "Telekinesis also gives every enemy 1 Daze." }
        ]}
      ]
    },
    { id: "Nightblade", name: "Nightblade", base: "Rogue", super: "Duelist", alignment: "Chaotic", stat: "Agility",
      passive: "SANGUINE EDGE — You heal for 50% of the damage your Bleed deals.",
      skills: [
        { name: "The Crimson Night", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 shadow dmg AoE (Agi), 3 Bleed, heal 20% of dmg." },
        { name: "Draining Lunge", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "14 physical dmg (Agi), 2 Bleed, heal 20% of dmg." },
        { name: "Cloak of Night", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Hidden 1t, Keen 2t." }
      ],
      branches: [
        { name: "Blood", nodes: [
          { type: "Small", name: "Deep Lunge", desc: "Draining Lunge deals 20% increased damage." },
          { type: "Notable", name: "Thirsty Edge", desc: "Draining Lunge gives 2 more Bleed." },
          { type: "Small", name: "Red Thirst", desc: "Sanguine Edge heals 15% more of Bleed damage." },
          { type: "Capstone", name: "Crimson Feast", desc: "Sanguine Edge heals 25% more of Bleed damage." }
        ]},
        { name: "The Shroud", nodes: [
          { type: "Small", name: "Quick Cloak", desc: "Cloak of Night's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Dusk Step", desc: "Cloak of Night also gives Haste 1t." },
          { type: "Small", name: "Long Cloak", desc: "Cloak of Night's Keen lasts 1 turn longer." },
          { type: "Capstone", name: "Shadow Feast", desc: "Blows from Hidden heal for 30% of damage dealt." }
        ]},
        { name: "The Night", nodes: [
          { type: "Small", name: "Red Night", desc: "The Crimson Night deals 20% increased damage." },
          { type: "Notable", name: "Bleeding Night", desc: "The Crimson Night gives every enemy 2 more Bleed." },
          { type: "Small", name: "Lingering Night", desc: "The Crimson Night also gives every enemy Fear 1t." },
          { type: "Capstone", name: "Endless Night", desc: "The Crimson Night also gives you Hidden 1t." }
        ]}
      ]
    },
    // ROGUE -> ASSASSIN
    { id: "Mistblade", name: "Mistblade", base: "Rogue", super: "Assassin", alignment: "Lawful", stat: "Agility",
      passive: "SWIFTNESS — Every third turn you take, you act once more.",
      skills: [
        { name: "Thousand Cuts", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 10 physical dmg (Agi), Marked 2t." },
        { name: "Chain Dart", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "14 physical dmg (Agi), Slow 2t." },
        { name: "Substitution", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Hidden 1t, Haste 1t." }
      ],
      branches: [
        { name: "The Chain", nodes: [
          { type: "Small", name: "Weighted Chain", desc: "Chain Dart deals 20% increased damage." },
          { type: "Notable", name: "Shadow Bind", desc: "Chain Dart also gives Marked 2t." },
          { type: "Small", name: "Long Chain", desc: "Chain Dart strikes a second enemy for half damage." },
          { type: "Capstone", name: "Swift Hand", desc: "Swiftness triggers every second turn." }
        ]},
        { name: "The Log", nodes: [
          { type: "Small", name: "Quick Log", desc: "Substitution's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Quick Hands", desc: "Substitution also gives Keen 2t." },
          { type: "Small", name: "Quick Feet", desc: "Substitution's Haste lasts 1 turn longer." },
          { type: "Capstone", name: "Shadow Clone", desc: "Substitution also gives 2 Counter." }
        ]},
        { name: "The Clan", nodes: [
          { type: "Small", name: "Clan Steel", desc: "Thousand Cuts deals 20% increased damage." },
          { type: "Notable", name: "Clan Bind", desc: "Thousand Cuts also gives every enemy Slow 2t." },
          { type: "Small", name: "Heavy Chain", desc: "Chain Dart's Slow lasts 1 turn longer." },
          { type: "Capstone", name: "Silent Death", desc: "20% increased damage against enemies with Marked." }
        ]}
      ]
    },
    { id: "Alchemist", name: "Alchemist", base: "Rogue", super: "Assassin", alignment: "Neutral", stat: "Agility",
      passive: "WASTING TOXIN — Enemies deal 3% less damage for each Poison from you on them.",
      skills: [
        { name: "Last Breath", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 nature dmg AoE (Agi), 4 Poison, Weak 2t." },
        { name: "Coated Blade", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "12 nature dmg (Agi), 3 Poison." },
        { name: "Antidote", lv: 50, en: 2, cd: 3, tags: ["Buff"], desc: "Cleanse Poison/Bleed/Burn, 48 Shield, Regen 2t." }
      ],
      branches: [
        { name: "Coating", nodes: [
          { type: "Small", name: "Thick Coat", desc: "Coated Blade deals 20% increased damage." },
          { type: "Notable", name: "Spatter", desc: "Coated Blade hits a second enemy for half damage." },
          { type: "Small", name: "Deep Coat", desc: "Coated Blade gives 1 more Poison." },
          { type: "Capstone", name: "Deep Toxin", desc: "Wasting Toxin reduces damage by 4% per Poison." }
        ]},
        { name: "Elixirs", nodes: [
          { type: "Small", name: "Quick Antidote", desc: "Antidote's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Iron Tonic", desc: "Antidote also gives Fortify 2t." },
          { type: "Small", name: "Thick Tonic", desc: "Antidote gives 24 more Shield." },
          { type: "Capstone", name: "Mithridate", desc: "Poison, Bleed and Burn deal 50% less damage to you." }
        ]},
        { name: "The Cloud", nodes: [
          { type: "Small", name: "Thick Cloud", desc: "Last Breath deals 20% increased damage." },
          { type: "Notable", name: "Strong Mixture", desc: "Each time you give Poison, 1 more." },
          { type: "Small", name: "Heavy Cloud", desc: "Last Breath gives every enemy 2 more Poison." },
          { type: "Capstone", name: "Tainted Blood", desc: "20% increased damage against enemies with Poison." }
        ]}
      ]
    },
    { id: "Voidwalker", name: "Voidwalker", base: "Rogue", super: "Assassin", alignment: "Chaotic", stat: "Agility",
      passive: "HUNGRY VOID — After you use a skill on an enemy, you get Hidden for 1 turn.",
      skills: [
        { name: "The Collapse", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 26 shadow dmg AoE (Agi), Fear 1t, Vulnerable 2t." },
        { name: "Rift Step", lv: 40, en: 2, cd: 1, tags: ["Hit"], desc: "16 shadow dmg (Agi), cannot be dodged." },
        { name: "Void Shell", lv: 50, en: 2, cd: 3, tags: ["Buff"], desc: "48 Shield, Fortify 2t." }
      ],
      branches: [
        { name: "The Rift", nodes: [
          { type: "Small", name: "Deep Rift", desc: "Rift Step deals 20% increased damage." },
          { type: "Notable", name: "Twin Rift", desc: "Rift Step hits a second enemy for half damage." },
          { type: "Small", name: "Torn Rift", desc: "Rift Step also gives Vulnerable 1t." },
          { type: "Capstone", name: "Blade from the Void", desc: "30% increased damage while you have Hidden." }
        ]},
        { name: "The Shell", nodes: [
          { type: "Small", name: "Quick Shell", desc: "Void Shell's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Dark Shell", desc: "Void Shell also gives Thorns 2t." },
          { type: "Small", name: "Thick Shell", desc: "Void Shell gives 24 more Shield." },
          { type: "Capstone", name: "Shell of Night", desc: "Void Shell also gives Hidden 1t." }
        ]},
        { name: "The Collapse", nodes: [
          { type: "Small", name: "Heavy Collapse", desc: "The Collapse deals 20% increased damage." },
          { type: "Notable", name: "Abyss", desc: "The Collapse's Fear lasts 1 turn longer." },
          { type: "Small", name: "Deeper Void", desc: "Hungry Void's Hidden lasts 1 turn longer." },
          { type: "Capstone", name: "Void Strike", desc: "While Hidden, 50% increased crit chance." }
        ]}
      ]
    },
    // ROGUE -> OUTLAW
    { id: "Phantom Thief", name: "Phantom Thief", base: "Rogue", super: "Outlaw", alignment: "Lawful", stat: "Agility",
      passive: "GENTLEMAN THIEF — Each skill that takes a buff gives 1 Energy, whether it found one or not.",
      skills: [
        { name: "The Grand Heist", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area"], desc: "Ultra: 36 physical dmg AoE (Agi), steal 1 buff/enemy, party 36 Shield." },
        { name: "Calling Card", lv: 40, en: 2, cd: 1, tags: ["Hit"], desc: "22 physical dmg (Agi), steal 1 buff (Haste 1t if none)." },
        { name: "Grappling Hook", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Haste 2t, Lucky." }
      ],
      branches: [
        { name: "Cards", nodes: [
          { type: "Small", name: "Sharp Card", desc: "Calling Card deals 20% increased damage." },
          { type: "Notable", name: "Marked Card", desc: "Calling Card also gives Vulnerable 2t." },
          { type: "Small", name: "Card Trick", desc: "Calling Card takes 1 more buff." },
          { type: "Capstone", name: "Take It All", desc: "Stolen buffs also go to every ally." }
        ]},
        { name: "The Hook", nodes: [
          { type: "Small", name: "Quick Hook", desc: "Grappling Hook's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Swift Exit", desc: "Grappling Hook also gives Keen 2t." },
          { type: "Small", name: "Gone in a Blink", desc: "Grappling Hook also gives Hidden 1t." },
          { type: "Capstone", name: "Lucky Escape", desc: "When you dodge, you get Lucky 1t." }
        ]},
        { name: "The Heist", nodes: [
          { type: "Small", name: "Big Haul", desc: "The Grand Heist deals 20% increased damage." },
          { type: "Notable", name: "Shared Spoils", desc: "The Grand Heist gives party Lucky 2t." },
          { type: "Small", name: "Gilded Guard", desc: "The Grand Heist gives party 24 more Shield." },
          { type: "Capstone", name: "Master Thief", desc: "Gentleman Thief gives 2 Energy." }
        ]}
      ]
    },
    { id: "Chronomancer", name: "Chronomancer", base: "Rogue", super: "Outlaw", alignment: "Neutral", stat: "Agility",
      passive: "BORROWED TIME — Start of turn: +1 Moment (max 5). Next non-Ultra skill consumes all for +15% dmg each.",
      skills: [
        { name: "Time Stop", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 40 physical dmg AoE (Agi), Stilled 1t, +5 Moments." },
        { name: "Stolen Second", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "24 physical dmg (Agi), 2 Daze, +1 Moment." },
        { name: "Turn Back", lv: 50, en: 2, cd: 3, tags: ["Heal"], desc: "Heal 50% of HP lost since last turn, +2 Moments." }
      ],
      branches: [
        { name: "Seconds", nodes: [
          { type: "Small", name: "Sharp Second", desc: "Stolen Second deals 20% increased damage." },
          { type: "Notable", name: "Split Second", desc: "Stolen Second hits a second enemy for half damage." },
          { type: "Small", name: "Kept Second", desc: "Stolen Second gives 1 more Moment." },
          { type: "Capstone", name: "Stolen Hour", desc: "Each Moment gives 20% more damage." }
        ]},
        { name: "Turning Back", nodes: [
          { type: "Small", name: "Quick Return", desc: "Turn Back's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Held Moment", desc: "Turn Back also gives 45 Shield." },
          { type: "Small", name: "Long Return", desc: "Turn Back heals 75% of HP lost." },
          { type: "Capstone", name: "Ahead of Time", desc: "Turn Back also gives Haste 1t." }
        ]},
        { name: "The Still World", nodes: [
          { type: "Small", name: "Long Stop", desc: "Time Stop deals 20% increased damage." },
          { type: "Notable", name: "Stolen Breath", desc: "Stolen Second gives 1 more Daze." },
          { type: "Small", name: "Time to Spare", desc: "Moments cap raised to 7." },
          { type: "Capstone", name: "Stopped Clock", desc: "Gain 2 Moments at start of turn." }
        ]}
      ]
    },
    { id: "Nine Tails", name: "Nine Tails", base: "Rogue", super: "Outlaw", alignment: "Chaotic", stat: "Agility",
      passive: "FOX TAILS — Start with 9 Tails. Hits put out 1 Tail & give attacker 2 Burn. Each skill lights 1 Tail.",
      skills: [
        { name: "The Nine-Tailed Fox", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 9 fire dmg (Agi), 2 Burn/hit, relights 9 Tails." },
        { name: "Foxfire", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "11 fire dmg (Agi), 2 Burn." },
        { name: "Fox Decoy", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Hidden 1t, lights 3 Tails." }
      ],
      branches: [
        { name: "Fox Flames", nodes: [
          { type: "Small", name: "Bright Fire", desc: "Foxfire deals 20% increased damage." },
          { type: "Notable", name: "Bewitching Flame", desc: "Each time you give Burn, enemy gets Blind 1t." },
          { type: "Small", name: "Clinging Fire", desc: "Foxfire gives 1 more Burn." },
          { type: "Capstone", name: "Fox Fever", desc: "20% increased damage against enemies with Burn." }
        ]},
        { name: "Tricks", nodes: [
          { type: "Small", name: "Quick Decoy", desc: "Fox Decoy's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Fox's Guile", desc: "Fox Decoy also gives Keen 2t." },
          { type: "Small", name: "Second Tail", desc: "Fox Decoy lights 1 more Tail." },
          { type: "Capstone", name: "Dancing Decoy", desc: "Fox Decoy's Hidden lasts 1 turn longer." }
        ]},
        { name: "The Tails", nodes: [
          { type: "Small", name: "Hot Tails", desc: "Each Tail put out gives attacker 1 more Burn." },
          { type: "Notable", name: "Blinding Tails", desc: "The Nine-Tailed Fox also gives AoE Blind 1t." },
          { type: "Small", name: "Nine Fires", desc: "The Nine-Tailed Fox deals 20% increased damage." },
          { type: "Capstone", name: "Fox Spirit", desc: "A Tail put out burns every enemy." }
        ]}
      ]
    },
    // MAGE -> PRIEST
    { id: "Hierophant", name: "Hierophant", base: "Mage", super: "Priest", alignment: "Lawful", stat: "Magic",
      passive: "THE ANGEL — End of turn: angel raises lowest % HP ally's Shield to 6% of your max HP. Judged enemies take +20% holy dmg.",
      skills: [
        { name: "Descent", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area"], desc: "Ultra: Angel deals 41 holy dmg AoE (Mag), party Fortify 2t." },
        { name: "Intercede", lv: 40, en: 2, cd: 2, tags: ["Heal", "Buff"], desc: "Heal ally 10 (Mag), Interceded 2t (attackers take 8 holy dmg)." },
        { name: "Sword of Heaven", lv: 50, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "Angel deals 29 holy dmg (Mag), Judged 2t." }
      ],
      branches: [
        { name: "Heaven", nodes: [
          { type: "Small", name: "Heavy Blade", desc: "Sword of Heaven deals 20% increased damage." },
          { type: "Notable", name: "Two Swords", desc: "Sword of Heaven hits a second enemy for half damage." },
          { type: "Small", name: "Long Judgement", desc: "Judged lasts 1 turn longer." },
          { type: "Capstone", name: "Choir", desc: "Angel shields the two lowest % HP allies." }
        ]},
        { name: "Covenant", nodes: [
          { type: "Small", name: "Swift Wings", desc: "Intercede's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Shield of Wings", desc: "Angel's Shield is 3% of your max HP larger." },
          { type: "Small", name: "Long Watch", desc: "Interceded lasts 1 turn longer." },
          { type: "Capstone", name: "Unbroken Guard", desc: "Once a fight, lethal blow on Interceded ally leaves them at 1 HP." }
        ]},
        { name: "Liturgy", nodes: [
          { type: "Small", name: "Psalm of Rest", desc: "Intercede also gives Regen 2t." },
          { type: "Notable", name: "Answered Prayer", desc: "Mend also gives the ally your angel's Shield." },
          { type: "Small", name: "Wings Over All", desc: "Descent also gives party Regen 2t." },
          { type: "Capstone", name: "Raise the Fallen", desc: "Descent revives every downed ally with 30% max HP." }
        ]}
      ]
    },
    { id: "Exorcist", name: "Exorcist", base: "Mage", super: "Priest", alignment: "Neutral", stat: "Magic",
      passive: "RITE OF BINDING — Enemies take +8% holy dmg per Sigil. At 3 Sigils: 5 Daze and Sigils clear.",
      skills: [
        { name: "Great Exorcism", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area"], desc: "Ultra: Strip enemy buffs, 40 holy dmg AoE + 4 per buff/Sigil (Mag), apply 3 Sigils, cleanse allies." },
        { name: "Binding Seal", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "29 holy dmg (Mag), 1 Sigil, strip newest buff." },
        { name: "Cast Out", lv: 50, en: 2, cd: 2, tags: ["Heal"], desc: "Cleanse all harmful statuses on ally, heal 8 per status (Mag), Sigil on casters." }
      ],
      branches: [
        { name: "Binding", nodes: [
          { type: "Small", name: "Heavy Seal", desc: "Binding Seal deals 20% increased damage." },
          { type: "Notable", name: "Heavy Chains", desc: "Sigil 5-Daze trigger also deals 20 holy damage (Mag)." },
          { type: "Small", name: "Double Seal", desc: "Binding Seal gives 2 Sigils to an enemy that has none." },
          { type: "Capstone", name: "Iron Seal", desc: "When Sigils burn out, 1 Sigil stays." }
        ]},
        { name: "Purging", nodes: [
          { type: "Small", name: "Quick Rite", desc: "Cast Out's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Tear Out", desc: "Binding Seal ends 2 buffs." },
          { type: "Small", name: "Burning Rite", desc: "Each buff ended deals 6 holy damage (Mag)." },
          { type: "Capstone", name: "Severance", desc: "Each buff ended heals lowest % HP ally for 5% max HP." }
        ]},
        { name: "Warding", nodes: [
          { type: "Small", name: "Deep Sigils", desc: "Each Sigil gives +10% holy dmg instead of 8%." },
          { type: "Notable", name: "Clean Ground", desc: "Cast Out also gives Regen 2t." },
          { type: "Small", name: "Wide Exorcism", desc: "Great Exorcism deals 20% increased damage." },
          { type: "Capstone", name: "Hallowed", desc: "Each ally ignores the first harmful status in a fight." }
        ]}
      ]
    },
    { id: "Heretic", name: "Heretic", base: "Mage", super: "Priest", alignment: "Chaotic", stat: "Magic",
      passive: "TITHE — Start of turn: Cursed enemies take 5 shadow dmg (Mag); lowest % HP ally heals for HP lost.",
      skills: [
        { name: "Stolen Light", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 26 shadow dmg AoE (Mag), Curse 3t, allies heal 40% shared." },
        { name: "Anathema", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "13 shadow dmg (Mag), Curse 2t." },
        { name: "Heresy", lv: 50, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "5 shadow dmg AoE (Mag), Curse 2t." }
      ],
      branches: [
        { name: "Corruption", nodes: [
          { type: "Small", name: "Black Word", desc: "Anathema deals 20% increased damage." },
          { type: "Notable", name: "Deep Curse", desc: "15% increased shadow damage against Cursed enemies." },
          { type: "Small", name: "Lasting Curse", desc: "Curse from you lasts 1 turn longer." },
          { type: "Capstone", name: "Spread the Word", desc: "When a Cursed enemy falls, every other enemy gets Curse 2t." }
        ]},
        { name: "Tithe", nodes: [
          { type: "Small", name: "Loud Sermon", desc: "Heresy deals 25% increased damage." },
          { type: "Notable", name: "Heavy Tithe", desc: "Tithe deals 8 shadow damage (Mag)." },
          { type: "Small", name: "Quick Sermon", desc: "Heresy's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Shared Tithe", desc: "Tithe also heals every other ally for half the HP lost." }
        ]},
        { name: "Halo", nodes: [
          { type: "Small", name: "Burning Halo", desc: "Stolen Light deals 20% increased damage." },
          { type: "Notable", name: "Turned Light", desc: "Smite on a Cursed enemy keeps the Curse." },
          { type: "Small", name: "Black Smite", desc: "Smite deals 20% increased damage." },
          { type: "Capstone", name: "Lightless", desc: "Stolen Light deals 30% more damage to Cursed enemies." }
        ]}
      ]
    },
    // MAGE -> DRUID
    { id: "Beastcaller", name: "Beastcaller", base: "Mage", super: "Druid", alignment: "Lawful", stat: "Magic",
      passive: "PACK BOND — Once a round, first hit of you and each ally with your Regen triggers pack bite for 4 nature dmg (Mag).",
      skills: [
        { name: "Stampede", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 37 nature dmg AoE (Mag), Slow 2t, party heal 16." },
        { name: "Stag Spirit", lv: 40, en: 2, cd: 1, tags: ["Heal", "Buff"], desc: "Heal ally 16 (Mag), Regen 2t." },
        { name: "Hawk Spirit", lv: 50, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "29 nature dmg (Mag), Marked 2t." }
      ],
      branches: [
        { name: "Herd", nodes: [
          { type: "Small", name: "Herd Song", desc: "Regen from you lasts 1 turn longer." },
          { type: "Notable", name: "Swift Stag", desc: "Stag Spirit also gives Haste 1t." },
          { type: "Small", name: "Elk's Strength", desc: "Stag Spirit also gives Fortify 1t." },
          { type: "Capstone", name: "Great Herd", desc: "Stampede also gives party Regen 3t." }
        ]},
        { name: "Prey", nodes: [
          { type: "Small", name: "Diving Hawk", desc: "Hawk Spirit deals 20% increased damage." },
          { type: "Notable", name: "Pack Tactics", desc: "Pack bite deals 50% more damage to Marked enemies." },
          { type: "Small", name: "Hawk's Eye", desc: "Marked from you lasts 1 turn longer." },
          { type: "Capstone", name: "Hunting Pack", desc: "Pack joins the first two hits of each fighter per round." }
        ]},
        { name: "Wilds", nodes: [
          { type: "Small", name: "Sharper Fangs", desc: "Pack bite deals 6 nature damage (Mag)." },
          { type: "Notable", name: "Thick Pelt", desc: "Stag Spirit also gives 36 Shield." },
          { type: "Small", name: "Thundering Hooves", desc: "Stampede deals 20% increased damage." },
          { type: "Capstone", name: "Whole Herd", desc: "Stag Spirit heals every ally and gives Regen." }
        ]}
      ]
    },
    { id: "Shapeshifter", name: "Shapeshifter", base: "Mage", super: "Druid", alignment: "Neutral", stat: "Magic",
      passive: "WILD BLOOD — Each hit you take gives you 1 Wildform (+8% damage/stack).",
      skills: [
        { name: "Great Bear", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 36 nature dmg AoE (Mag), Weak 2t, +3 Wildform." },
        { name: "Bear Claw", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "26 nature dmg (Mag), 2 Bleed, +1 Wildform." },
        { name: "Bear Hide", lv: 50, en: 2, cd: 3, tags: ["Buff"], desc: "Fortify 2t, 54 Shield, +1 Wildform." }
      ],
      branches: [
        { name: "Claws", nodes: [
          { type: "Small", name: "Long Claws", desc: "Bear Claw deals 20% increased damage." },
          { type: "Notable", name: "Wide Swipe", desc: "Bear Claw rakes a second enemy for half damage." },
          { type: "Small", name: "Blood in the Fur", desc: "Bear Claw gives 1 more Wildform." },
          { type: "Capstone", name: "Beast Within", desc: "Each enemy you down gives 2 Wildform." }
        ]},
        { name: "Pelt", nodes: [
          { type: "Small", name: "Thick Hide", desc: "Bear Hide's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Heavy Pelt", desc: "Bear Hide gives 30 more Shield." },
          { type: "Small", name: "Scarred Hide", desc: "Bear Hide gives 1 more Wildform." },
          { type: "Capstone", name: "Den Guard", desc: "Great Bear also gives Fortify 2t." }
        ]},
        { name: "Wildness", nodes: [
          { type: "Small", name: "Great Roar", desc: "Great Bear deals 20% increased damage." },
          { type: "Notable", name: "Deeper Wild", desc: "Wildform cap raised to 4." },
          { type: "Small", name: "Raking Slam", desc: "Great Bear also gives every enemy 2 Bleed." },
          { type: "Capstone", name: "Mauling Beast", desc: "While you have Wildform, +8% lifesteal." }
        ]}
      ]
    },
    { id: "Nightshade", name: "Nightshade", base: "Mage", super: "Druid", alignment: "Chaotic", stat: "Magic",
      passive: "NIGHT VENOM — Giving Poison also inflicts Curse 1t. +20% shadow dmg vs Poisoned.",
      skills: [
        { name: "Moonless Night", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 22 shadow dmg AoE (Mag), 4 Poison, Curse 2t, party Regen 2t." },
        { name: "Shadow Thorn", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "18 shadow dmg (Mag), 2 Poison." },
        { name: "Night Bloom", lv: 50, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "13 shadow dmg AoE (Mag), Curse 2t, lowest % HP ally heals 30%." }
      ],
      branches: [
        { name: "Toxins", nodes: [
          { type: "Small", name: "Deep Thorn", desc: "Shadow Thorn deals 20% increased damage." },
          { type: "Notable", name: "Black Venom", desc: "Each time you give Poison, 1 more." },
          { type: "Small", name: "Nightsap", desc: "Night Venom gives +30% shadow dmg vs Poisoned." },
          { type: "Capstone", name: "Night Harvest", desc: "Each Wither also deals the enemy's Poison damage at once." }
        ]},
        { name: "Dusk", nodes: [
          { type: "Small", name: "Night Air", desc: "Night Bloom's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Dusk Drain", desc: "Night Bloom heals 50% of damage instead of 30%." },
          { type: "Small", name: "Dark Bloom", desc: "Night Bloom deals 25% increased damage." },
          { type: "Capstone", name: "Long Night", desc: "Night Bloom also gives every enemy 2 Poison." }
        ]},
        { name: "Briars", nodes: [
          { type: "Small", name: "Moonless", desc: "Moonless Night deals 20% increased damage." },
          { type: "Notable", name: "Twin Thorns", desc: "Shadow Thorn hits a second enemy for half damage." },
          { type: "Small", name: "Pinning Thorn", desc: "Shadow Thorn also gives Slow 1t." },
          { type: "Capstone", name: "Nightsbane", desc: "Moonless Night heals party 1.5% max HP per Poison on highest target." }
        ]}
      ]
    },
    // MAGE -> PYROMANCER
    { id: "Ashborn", name: "Ashborn", base: "Mage", super: "Pyromancer", alignment: "Lawful", stat: "Magic",
      passive: "REBIRTH — Once a fight, first of your side to fall rises with 30% max HP.",
      skills: [
        { name: "Rebirth Blaze", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 fire dmg AoE (Mag), 3 Burn, party heal 16." },
        { name: "Cinder Wing", lv: 40, en: 2, cd: 1, tags: ["Heal"], desc: "Heal ally 14 (Mag), 2x if below 40% HP." },
        { name: "Phoenix Dive", lv: 50, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "12 fire dmg (Mag), 2 Burn." }
      ],
      branches: [
        { name: "Flames", nodes: [
          { type: "Small", name: "Hot Dive", desc: "Phoenix Dive deals 20% increased damage." },
          { type: "Notable", name: "Twin Dive", desc: "Phoenix Dive hits a second enemy for half damage." },
          { type: "Small", name: "Cinders", desc: "Phoenix Dive gives 1 more Burn." },
          { type: "Capstone", name: "Sun Dive", desc: "Phoenix Dive also gives every enemy 1 Burn." }
        ]},
        { name: "Rising", nodes: [
          { type: "Small", name: "Warm Ash", desc: "Cinder Wing also gives Regen 2t." },
          { type: "Notable", name: "Warm Wing", desc: "Cinder Wing also gives Fortify 2t." },
          { type: "Small", name: "Rising Flame", desc: "Rebirth revives with 40% max HP." },
          { type: "Capstone", name: "Endless Rebirth", desc: "Rebirth can happen twice in a fight." }
        ]},
        { name: "Plumage", nodes: [
          { type: "Small", name: "Phoenix Light", desc: "Rebirth Blaze deals 20% increased damage." },
          { type: "Notable", name: "Swift Plume", desc: "Cinder Wing also gives Haste 1t." },
          { type: "Small", name: "Ember Plumes", desc: "Rebirth Blaze gives every enemy 1 more Burn." },
          { type: "Capstone", name: "Phoenix Song", desc: "Rebirth Blaze also gives party Haste 1t." }
        ]}
      ]
    },
    { id: "Elementalist", name: "Elementalist", base: "Mage", super: "Pyromancer", alignment: "Neutral", stat: "Magic",
      passive: "THERMAL EDGE — +25% fire dmg vs Chill; +25% fire dmg vs Freeze.",
      skills: [
        { name: "Glacier Pyre", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 26 fire dmg AoE (Mag), 3 Chill, 2 Burn." },
        { name: "Rime Bolt", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "30 physical dmg (Mag), 2 Chill." },
        { name: "Thermal Shock", lv: 50, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "6 fire dmg AoE (Mag), 1 Chill, 2 Burn." }
      ],
      branches: [
        { name: "Hoarfrost", nodes: [
          { type: "Small", name: "Sharp Rime", desc: "Rime Bolt deals 20% increased damage." },
          { type: "Notable", name: "Deep Chill", desc: "Each time you give Chill, 1 more." },
          { type: "Small", name: "Brittle Ice", desc: "Chill turns into Freeze 1 stack sooner." },
          { type: "Capstone", name: "Thermal Peak", desc: "Thermal Edge gives +50% fire dmg vs Freeze." }
        ]},
        { name: "Blaze", nodes: [
          { type: "Small", name: "Hot Shock", desc: "Thermal Shock deals 25% increased damage." },
          { type: "Notable", name: "Frostburn", desc: "Each time you give Burn, 1 more." },
          { type: "Small", name: "Quick Shock", desc: "Thermal Shock's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Thermal Rise", desc: "Thermal Edge gives +50% fire dmg vs Chill." }
        ]},
        { name: "Balance", nodes: [
          { type: "Small", name: "Glacier Heart", desc: "Glacier Pyre deals 20% increased damage." },
          { type: "Notable", name: "Deep Glacier", desc: "Glacier Pyre gives every enemy 2 more Chill." },
          { type: "Small", name: "Cold Shock", desc: "Thermal Shock gives every enemy 1 more Chill." },
          { type: "Capstone", name: "Pyre Heart", desc: "Glacier Pyre gives every enemy 2 more Burn." }
        ]}
      ]
    },
    { id: "Infernalist", name: "Infernalist", base: "Mage", super: "Pyromancer", alignment: "Chaotic", stat: "Magic",
      passive: "PACT OF ASH — Each skill puts 1 Burn on you. +4% more damage for each Burn on you.",
      skills: [
        { name: "Hellgate", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 shadow dmg AoE (Mag), 3 Burn, Curse 2t." },
        { name: "Hellbrand", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "12 shadow dmg (Mag), 2 Burn, Curse 2t." },
        { name: "Soul Pyre", lv: 50, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "6 shadow dmg AoE (Mag), 2 Burn." }
      ],
      branches: [
        { name: "Brands", nodes: [
          { type: "Small", name: "Deep Brand", desc: "Hellbrand deals 20% increased damage." },
          { type: "Notable", name: "Ash Skin", desc: "Burn deals 30% less damage to you." },
          { type: "Small", name: "Black Brand", desc: "Hellbrand gives 1 more Burn." },
          { type: "Capstone", name: "Hellborn", desc: "Pact of Ash gives +6% more damage per Burn on you." }
        ]},
        { name: "Pacts", nodes: [
          { type: "Small", name: "Hot Pyre", desc: "Soul Pyre deals 25% increased damage." },
          { type: "Notable", name: "Dark Pact", desc: "Soul Pyre heals lowest % HP ally for 20% of damage." },
          { type: "Small", name: "Quick Pyre", desc: "Soul Pyre's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Burning Blood", desc: "While you have Burn, +10% lifesteal." }
        ]},
        { name: "The Pit", nodes: [
          { type: "Small", name: "Wide Gate", desc: "Hellgate deals 20% increased damage." },
          { type: "Notable", name: "Willing Pyre", desc: "Each skill puts 2 Burn on you instead of 1." },
          { type: "Small", name: "Black Embers", desc: "Soul Pyre also gives every enemy Weak 1t." },
          { type: "Capstone", name: "Open Gate", desc: "Hellgate also gives every enemy Fear 1t." }
        ]}
      ]
    },
    // LANCER -> SENTINEL
    { id: "Vanguard", name: "Vanguard", base: "Lancer", super: "Sentinel", alignment: "Lawful", stat: "Strength",
      passive: "SHIELD BROTHERS — Allies gain half your block chance while you stand (or full to you if alone).",
      skills: [
        { name: "Hold the Pass", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area"], desc: "Ultra: 24 physical dmg AoE (Str), party Fortify 2t & 36 Shield." },
        { name: "Breaching Kick", lv: 40, en: 2, cd: 2, tags: ["Hit", "Debuff"], desc: "13 physical dmg (Str), 3 Daze." },
        { name: "Bronze Wall", lv: 50, en: 2, cd: 3, tags: ["Once", "Area", "Buff"], desc: "Party Guarding 1t & Fortify 2t." }
      ],
      branches: [
        { name: "The Spear", nodes: [
          { type: "Small", name: "Hard Kick", desc: "Breaching Kick deals 25% increased damage." },
          { type: "Notable", name: "Kicked Down", desc: "Breaching Kick also gives Weak 2t." },
          { type: "Small", name: "Quick Kick", desc: "Breaching Kick's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Breaching Blow", desc: "Breaching Kick gives 2 more Daze." }
        ]},
        { name: "The Shield", nodes: [
          { type: "Small", name: "Shield Arm", desc: "+5% block chance." },
          { type: "Notable", name: "Overlapping Shields", desc: "Bronze Wall gives party 30 Shield." },
          { type: "Small", name: "Quick Wall", desc: "Bronze Wall's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Wall of Bronze", desc: "Shield Brothers grants 75% of your block chance." }
        ]},
        { name: "The Pass", nodes: [
          { type: "Small", name: "Spear Line", desc: "Hold the Pass deals 20% increased damage." },
          { type: "Notable", name: "Narrow Pass", desc: "Hold the Pass also gives AoE Slow 2t." },
          { type: "Small", name: "Bronze Line", desc: "Hold the Pass gives party 24 more Shield." },
          { type: "Capstone", name: "Unbroken Line", desc: "When you block, you get Counter 1t." }
        ]}
      ]
    },
    { id: "Sea Knight", name: "Sea Knight", base: "Lancer", super: "Sentinel", alignment: "Neutral", stat: "Strength",
      passive: "EBB AND FLOW — Turns alternate Flow/Ebb (Flow first). Each turn in Ebb heals 4% max HP.",
      skills: [
        { name: "The Deluge", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: Tide turns to Flow, 26 physical dmg AoE (Str), Slow 2t." },
        { name: "Riptide Thrust", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "14 physical dmg (Str), Slow 2t." },
        { name: "Coral Bulwark", lv: 50, en: 2, cd: 2, tags: ["Buff"], desc: "Ally gets 54 Shield, Thorns 2t." }
      ],
      branches: [
        { name: "The Tide", nodes: [
          { type: "Small", name: "Riptide", desc: "Riptide Thrust deals 20% increased damage." },
          { type: "Notable", name: "Drag Under", desc: "Giving Slow also inflicts Weak 1t." },
          { type: "Small", name: "Long Pull", desc: "Riptide Thrust's Slow lasts 1 turn longer." },
          { type: "Capstone", name: "High Tide", desc: "Ebb heals 8% max HP per turn." }
        ]},
        { name: "Coral", nodes: [
          { type: "Small", name: "Quick Coral", desc: "Coral Bulwark's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Coral Reef", desc: "Coral Bulwark also gives Fortify 2t." },
          { type: "Small", name: "Thick Coral", desc: "Coral Bulwark gives 18 more Shield." },
          { type: "Capstone", name: "Great Reef", desc: "Coral Bulwark gives Shield & Thorns to every ally." }
        ]},
        { name: "The Deep", nodes: [
          { type: "Small", name: "Great Wave", desc: "The Deluge deals 20% increased damage." },
          { type: "Notable", name: "Crushing Sea", desc: "The Deluge also gives AoE Weak 2t." },
          { type: "Small", name: "Twin Current", desc: "Riptide Thrust hits a second enemy for half damage." },
          { type: "Capstone", name: "Drowning Pull", desc: "20% increased damage against Slowed enemies." }
        ]}
      ]
    },
    { id: "Ironclad", name: "Ironclad", base: "Lancer", super: "Sentinel", alignment: "Chaotic", stat: "Strength",
      passive: "SPIKED HIDE — When you block a melee hit, attacker takes the damage blocked.",
      skills: [
        { name: "Unstoppable", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 physical dmg AoE (Str), Sunder 2t, self Guarding 1t." },
        { name: "Ram Charge", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "14 physical dmg (Str), Sunder 2t." },
        { name: "Iron Hide", lv: 50, en: 2, cd: 3, tags: ["Buff"], desc: "60 Shield, Thorns 2t." }
      ],
      branches: [
        { name: "The Ram", nodes: [
          { type: "Small", name: "Hard Charge", desc: "Ram Charge deals 20% increased damage." },
          { type: "Notable", name: "Bulwark Charge", desc: "15% increased damage while you have a Shield." },
          { type: "Small", name: "Jagged Iron", desc: "Ram Charge also gives 2 Bleed." },
          { type: "Capstone", name: "Iron Ram", desc: "Ram Charge hits a second enemy for half damage." }
        ]},
        { name: "The Hide", nodes: [
          { type: "Small", name: "Quick Hide", desc: "Iron Hide's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Riveted Plates", desc: "Iron Hide also gives Fortify 2t." },
          { type: "Small", name: "Plated Arm", desc: "+5% block chance." },
          { type: "Capstone", name: "Iron Wall", desc: "When you block, you get 30 Shield." }
        ]},
        { name: "Momentum", nodes: [
          { type: "Small", name: "Full Charge", desc: "Unstoppable deals 20% increased damage." },
          { type: "Notable", name: "Spiked Plates", desc: "Spiked Hide reflects 150% of blocked damage." },
          { type: "Small", name: "Long Spikes", desc: "Iron Hide's Thorns lasts 1 turn longer." },
          { type: "Capstone", name: "Split Plate", desc: "20% increased damage against Sundered enemies." }
        ]}
      ]
    },
    // LANCER -> DRAGOON
    { id: "Dragon Knight", name: "Dragon Knight", base: "Lancer", super: "Dragoon", alignment: "Lawful", stat: "Strength",
      passive: "WYRM'S WINGS — When you get Airborne, next hit deals +20% more dmg and cannot be dodged/blocked.",
      skills: [
        { name: "Wyrm's Breath", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 27 physical dmg AoE (Str), 3 Chill." },
        { name: "Wyrm Dive", lv: 40, en: 2, cd: 1, tags: ["Hit"], desc: "20 physical dmg (Str), Airborne 1t." },
        { name: "Scale Guard", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Fortify 2t, 48 Shield." }
      ],
      branches: [
        { name: "The Wyrm", nodes: [
          { type: "Small", name: "Deep Dive", desc: "Wyrm Dive deals 20% increased damage." },
          { type: "Notable", name: "Frost Talons", desc: "Wyrm Dive also gives 2 Chill." },
          { type: "Small", name: "Cold Breath", desc: "Wyrm's Breath gives 1 more Chill." },
          { type: "Capstone", name: "Frost Wyrm", desc: "20% increased damage against Chilled enemies." }
        ]},
        { name: "Scales", nodes: [
          { type: "Small", name: "Quick Scales", desc: "Scale Guard's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Hardened Scales", desc: "Scale Guard also gives Thorns 2t." },
          { type: "Small", name: "Thick Scales", desc: "Scale Guard gives 24 more Shield." },
          { type: "Capstone", name: "Wyrm Coil", desc: "Scale Guard also gives Airborne 1t." }
        ]},
        { name: "The Sky", nodes: [
          { type: "Small", name: "Great Breath", desc: "Wyrm's Breath deals 20% increased damage." },
          { type: "Notable", name: "Wind Under Wings", desc: "Wyrm Dive also gives Haste 1t." },
          { type: "Small", name: "Rising Wyrm", desc: "Wyrm's Breath also gives Airborne 1t." },
          { type: "Capstone", name: "Sky Lance", desc: "While Airborne, 20% increased damage." }
        ]}
      ]
    },
    { id: "Dawnspear", name: "Dawnspear", base: "Lancer", super: "Dragoon", alignment: "Neutral", stat: "Strength",
      passive: "CHOOSER OF THE SLAIN — Feather marks enemies hit by skills; next turn start deals 6 holy dmg (Str).",
      skills: [
        { name: "Hall of the Chosen", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 28 holy dmg AoE (Str), Marked 2t." },
        { name: "Chosen Mark", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "18 holy dmg (Str), Marked 2t." },
        { name: "Take Wing", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Airborne 1t, Keen 2t." }
      ],
      branches: [
        { name: "The Chosen", nodes: [
          { type: "Small", name: "Bright Mark", desc: "Chosen Mark deals 20% increased damage." },
          { type: "Notable", name: "Two Chosen", desc: "Chosen Mark hits a second enemy for half damage." },
          { type: "Small", name: "Long Mark", desc: "Chosen Mark's Marked lasts 1 turn longer." },
          { type: "Capstone", name: "Bright Spears", desc: "Spears of light deal 10 holy damage (Str)." }
        ]},
        { name: "Wings", nodes: [
          { type: "Small", name: "Quick Wings", desc: "Take Wing's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Updraft", desc: "Take Wing also gives Haste 1t." },
          { type: "Small", name: "Feather Ward", desc: "Take Wing also gives 42 Shield." },
          { type: "Capstone", name: "Feather Storm", desc: "Take Wing also gives every enemy Marked 2t." }
        ]},
        { name: "The Hall", nodes: [
          { type: "Small", name: "Great Hall", desc: "Hall of the Chosen deals 20% increased damage." },
          { type: "Notable", name: "Struck Down", desc: "Hall of the Chosen also gives AoE Fear 1t." },
          { type: "Small", name: "Long Hall", desc: "Hall of the Chosen's Marked lasts 1 turn longer." },
          { type: "Capstone", name: "Hall of Heroes", desc: "Hall of the Chosen gives party Inspire 2t." }
        ]}
      ]
    },
    { id: "Graviturge", name: "Graviturge", base: "Lancer", super: "Dragoon", alignment: "Chaotic", stat: "Strength",
      passive: "CRUSHING WEIGHT — Sunder removes ALL enemy Armor instead of half, and inflicts Slow 1t.",
      skills: [
        { name: "Gravity Well", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 27 physical dmg AoE (Str), Sunder 2t, Slow 2t." },
        { name: "Crushing Slam", lv: 40, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "9 physical dmg AoE (Str), Sunder 2t." },
        { name: "Weightless", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Haste 2t, 42 Shield." }
      ],
      branches: [
        { name: "Weight", nodes: [
          { type: "Small", name: "Heavy Slam", desc: "Crushing Slam deals 25% increased damage." },
          { type: "Notable", name: "Heavy Blow", desc: "Crushing Slam also gives AoE Weak 2t." },
          { type: "Small", name: "Quick Slam", desc: "Crushing Slam's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Crushing Gravity", desc: "Sunder from you lasts 1 turn longer." }
        ]},
        { name: "Floating", nodes: [
          { type: "Small", name: "Quick Float", desc: "Weightless' cooldown is 1 turn shorter." },
          { type: "Notable", name: "Feather Fall", desc: "Weightless also gives Regen 2t." },
          { type: "Small", name: "Floating Stones", desc: "Weightless gives 24 more Shield." },
          { type: "Capstone", name: "Zero Weight", desc: "Weightless also gives Airborne 1t." }
        ]},
        { name: "The Well", nodes: [
          { type: "Small", name: "Deep Well", desc: "Gravity Well deals 20% increased damage." },
          { type: "Notable", name: "Crushing Well", desc: "Gravity Well also gives AoE 2 Daze." },
          { type: "Small", name: "Long Well", desc: "Gravity Well's Sunder lasts 1 turn longer." },
          { type: "Capstone", name: "Singularity", desc: "Gravity Well also gives AoE Snared 2t." }
        ]}
      ]
    },
    // LANCER -> GLADIATOR
    { id: "Arena Champion", name: "Arena Champion", base: "Lancer", super: "Gladiator", alignment: "Lawful", stat: "Strength",
      passive: "CROWD'S FAVOURITE — Every ally deals +3% more damage per Favor you have.",
      skills: [
        { name: "Ring Out", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area"], desc: "Ultra: 24 physical dmg AoE (Str), +5 Favor, party Inspire 2t." },
        { name: "Laurel Strike", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "12 physical dmg (Str), Vulnerable 2t, +1 Favor." },
        { name: "Crowd's Roar", lv: 50, en: 2, cd: 3, tags: ["Once", "Area", "Buff"], desc: "+2 Favor, party Inspire 1t." }
      ],
      branches: [
        { name: "The Laurel", nodes: [
          { type: "Small", name: "Laurel Thrust", desc: "Laurel Strike deals 20% increased damage." },
          { type: "Notable", name: "Laurels", desc: "Giving Inspire also gives Regen 1t." },
          { type: "Small", name: "Crowd Favourite", desc: "Laurel Strike gives 1 more Favor." },
          { type: "Capstone", name: "Roaring Crowd", desc: "Favor cap raised to 7." }
        ]},
        { name: "The Crowd", nodes: [
          { type: "Small", name: "Quick Cheer", desc: "Crowd's Roar's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Crowd's Cheer", desc: "Crowd's Roar also gives party Fortify 2t." },
          { type: "Small", name: "Louder Roar", desc: "Crowd's Roar gives 1 more Favor." },
          { type: "Capstone", name: "Standing Ovation", desc: "Each Favor gives allies +4% more damage." }
        ]},
        { name: "The Arena", nodes: [
          { type: "Small", name: "Ring Master", desc: "Ring Out deals 20% increased damage." },
          { type: "Notable", name: "Golden Shield", desc: "Crowd's Roar also gives 42 Shield." },
          { type: "Small", name: "Long Cheer", desc: "Ring Out's Inspire lasts 1 turn longer." },
          { type: "Capstone", name: "Hero of the Arena", desc: "Each enemy downed gives 2 Favor." }
        ]}
      ]
    },
    { id: "Snarecaster", name: "Snarecaster", base: "Lancer", super: "Gladiator", alignment: "Neutral", stat: "Strength",
      passive: "CAUGHT IN THE NET — Hits on enemies with Snared, Daze or Stun give 1 Favor.",
      skills: [
        { name: "Dragnet", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 24 physical dmg AoE (Str), Snared 2t, Slow 2t." },
        { name: "Net Throw", lv: 40, en: 2, cd: 2, tags: ["Hit", "Projectile", "Control"], desc: "13 physical dmg (Str), Snared 2t." },
        { name: "Whirling Net", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Counter 2t, 42 Shield." }
      ],
      branches: [
        { name: "The Net", nodes: [
          { type: "Small", name: "Heavy Net", desc: "Net Throw deals 25% increased damage." },
          { type: "Notable", name: "Barbed Net", desc: "Net Throw also gives 2 Bleed." },
          { type: "Small", name: "Quick Net", desc: "Net Throw's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Tangled", desc: "Snared lasts 1 turn longer (up to 3t)." }
        ]},
        { name: "The Haul", nodes: [
          { type: "Small", name: "Great Net", desc: "Dragnet deals 20% increased damage." },
          { type: "Notable", name: "Wide Cast", desc: "Net Throw hits a second enemy for half damage." },
          { type: "Small", name: "Dragged Down", desc: "Dragnet also gives AoE 1 Daze." },
          { type: "Capstone", name: "Held Fast", desc: "Caught in the Net gives 2 Favor." }
        ]},
        { name: "The Weights", nodes: [
          { type: "Small", name: "Quick Whirl", desc: "Whirling Net's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Lead Weights", desc: "Whirling Net also gives Fortify 2t." },
          { type: "Small", name: "Wide Whirl", desc: "Whirling Net gives 1 more Counter." },
          { type: "Capstone", name: "Spinning Net", desc: "Whirling Net also gives AoE Snared 1t." }
        ]}
      ]
    },
    { id: "Bloodspear", name: "Bloodspear", base: "Lancer", super: "Gladiator", alignment: "Chaotic", stat: "Strength",
      passive: "BLOOD ON THE SAND — +2% increased dmg per Bleed on enemy. Rupture deals +55% more damage.",
      skills: [
        { name: "Red Rain", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 7 physical dmg (Str), 1 Bleed/hit, Vulnerable 2t." },
        { name: "Thirsting Spear", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "16 physical dmg (Str), 3 Bleed." },
        { name: "Blood Rush", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Hidden 1t, Haste 1t." }
      ],
      branches: [
        { name: "The Barbs", nodes: [
          { type: "Small", name: "Thirsting Point", desc: "Thirsting Spear deals 20% increased damage." },
          { type: "Notable", name: "Open Veins", desc: "Bleed cap raised to 15." },
          { type: "Small", name: "Barbed Point", desc: "Thirsting Spear gives 1 more Bleed." },
          { type: "Capstone", name: "Final Rupture", desc: "Rupture deals +80% more damage." }
        ]},
        { name: "The Rush", nodes: [
          { type: "Small", name: "Quick Rush", desc: "Blood Rush's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Scent of Blood", desc: "Blood Rush also gives Keen 2t." },
          { type: "Small", name: "Blood Ward", desc: "Blood Rush also gives 36 Shield." },
          { type: "Capstone", name: "Red Charge", desc: "Blood Rush makes next hit deal +20% more damage." }
        ]},
        { name: "The Hunger", nodes: [
          { type: "Small", name: "Heavy Rain", desc: "Red Rain deals 20% increased damage." },
          { type: "Notable", name: "Blood Sand", desc: "+3% increased dmg per Bleed." },
          { type: "Small", name: "Red Downpour", desc: "Red Rain gives 1 more Bleed." },
          { type: "Capstone", name: "Hungry Spear", desc: "Thirsting Spear hits a second enemy for half damage." }
        ]}
      ]
    },
    // BARD -> HERALD
    { id: "Battle Bard", name: "Battle Bard", base: "Bard", super: "Herald", alignment: "Lawful", stat: "Spirit",
      passive: "SONG OF THE HERO — Start of round: ally who dealt most damage last round gets Haste 1t.",
      skills: [
        { name: "Song of Heroes", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area"], desc: "Ultra: 28 physical dmg AoE (Spi), party Inspire 2t & Haste 1t." },
        { name: "Lute Bash", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "19 physical dmg (Spi), 2 Daze." },
        { name: "War Hymn", lv: 50, en: 2, cd: 3, tags: ["Once", "Area", "Buff"], desc: "Party 36 Shield & Inspire 2t." }
      ],
      branches: [
        { name: "The Lute", nodes: [
          { type: "Small", name: "Hard Bash", desc: "Lute Bash deals 20% increased damage." },
          { type: "Notable", name: "Hero's Welcome", desc: "Song of the Hero also gives Keen 1t." },
          { type: "Small", name: "Ringing Bash", desc: "Lute Bash gives 1 more Daze." },
          { type: "Capstone", name: "Hero's March", desc: "Song of Heroes' Haste lasts 1 turn longer." }
        ]},
        { name: "The Hymn", nodes: [
          { type: "Small", name: "Quick Hymn", desc: "War Hymn's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Second Verse", desc: "War Hymn also gives party Keen 2t." },
          { type: "Small", name: "Strong Hymn", desc: "War Hymn gives party 18 more Shield." },
          { type: "Capstone", name: "Marching Hymn", desc: "War Hymn also gives party Haste 1t." }
        ]},
        { name: "The Banners", nodes: [
          { type: "Small", name: "Loud Song", desc: "Song of Heroes deals 20% increased damage." },
          { type: "Notable", name: "Under the Banner", desc: "War Hymn also gives party Fortify 2t." },
          { type: "Small", name: "Long Song", desc: "Song of Heroes' Inspire lasts 1 turn longer." },
          { type: "Capstone", name: "Banner of Heroes", desc: "Song of the Hero also buffs 2nd highest dmg ally." }
        ]}
      ]
    },
    { id: "Soundbreaker", name: "Soundbreaker", base: "Bard", super: "Herald", alignment: "Neutral", stat: "Spirit",
      passive: "DISSONANCE — Each time an enemy uses a skill, it takes 8 physical damage (Spi).",
      skills: [
        { name: "Wall of Sound", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 28 physical dmg AoE (Spi), Silence 1t, party Fortify 2t." },
        { name: "Power Chord", lv: 40, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "8 physical dmg AoE (Spi), Weak 2t." },
        { name: "Resonance Shell", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "48 Shield, Counter 2t." }
      ],
      branches: [
        { name: "The Chord", nodes: [
          { type: "Small", name: "Loud Chord", desc: "Power Chord deals 25% increased damage." },
          { type: "Notable", name: "Feedback", desc: "Power Chord also gives AoE Vulnerable 2t." },
          { type: "Small", name: "Quick Chord", desc: "Power Chord's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Shattering Note", desc: "Dissonance deals 12 physical damage (Spi)." }
        ]},
        { name: "Resonance", nodes: [
          { type: "Small", name: "Quick Hum", desc: "Resonance Shell's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Humming Shell", desc: "Resonance Shell also gives Fortify 2t." },
          { type: "Small", name: "Ringing Shell", desc: "Resonance Shell gives 1 more Counter." },
          { type: "Capstone", name: "Echo Back", desc: "Resonance Shell also gives Thorns 2t." }
        ]},
        { name: "The Wall", nodes: [
          { type: "Small", name: "Great Wall", desc: "Wall of Sound deals 20% increased damage." },
          { type: "Notable", name: "Ringing Ears", desc: "Enemy paying Dissonance also gets 1 Daze." },
          { type: "Small", name: "Long Silence", desc: "Wall of Sound's Silence lasts 1 turn longer." },
          { type: "Capstone", name: "Sound Barrier", desc: "Wall of Sound gives party 48 Shield." }
        ]}
      ]
    },
    { id: "Spellpiper", name: "Spellpiper", base: "Bard", super: "Herald", alignment: "Chaotic", stat: "Spirit",
      passive: "DANCING FEET — Taunted enemies attack your highest max HP ally instead of you, and get Slow 1t.",
      skills: [
        { name: "The March", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 27 shadow dmg AoE (Spi), Taunted 1t, Weak 2t." },
        { name: "Piper's Lure", lv: 40, en: 2, cd: 1, tags: ["Hit", "Control"], desc: "18 shadow dmg (Spi), Taunted 1t." },
        { name: "Dance Step", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Haste 2t, Lucky." }
      ],
      branches: [
        { name: "The Tune", nodes: [
          { type: "Small", name: "Shrill Note", desc: "Piper's Lure deals 20% increased damage." },
          { type: "Notable", name: "Twin Lure", desc: "Piper's Lure hits a second enemy for half damage." },
          { type: "Small", name: "Sour Note", desc: "Piper's Lure also gives Weak 1t." },
          { type: "Capstone", name: "Pied Tune", desc: "Dancing Feet's Slow lasts 2 turns." }
        ]},
        { name: "The Dance", nodes: [
          { type: "Small", name: "Quick Step", desc: "Dance Step's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Light Feet", desc: "Dance Step also gives 36 Shield." },
          { type: "Small", name: "Long Dance", desc: "Dance Step's Haste lasts 1 turn longer." },
          { type: "Capstone", name: "Lucky Jig", desc: "Dance Step also gives 2 Counter." }
        ]},
        { name: "The March", nodes: [
          { type: "Small", name: "Long March", desc: "The March deals 20% increased damage." },
          { type: "Notable", name: "Weary Feet", desc: "The March also gives AoE Slow 2t." },
          { type: "Small", name: "Heavy Feet", desc: "The March's Weak lasts 1 turn longer." },
          { type: "Capstone", name: "Spellbound", desc: "Taunted from you lasts 1 turn longer." }
        ]}
      ]
    },
    // BARD -> SKALD
    { id: "Saga Weaver", name: "Saga Weaver", base: "Bard", super: "Skald", alignment: "Lawful", stat: "Spirit",
      passive: "THE TALE GROWS — Each Finale writes 1 Chapter (max 3). Party deals +5% more dmg per Chapter.",
      skills: [
        { name: "The Last Chapter", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 28 physical dmg AoE (Spi), +10%/Chapter, Fear 1t, Curse 2t, +1 Chapter." },
        { name: "Page Cut", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "22 physical dmg (Spi), 1 Bleed." },
        { name: "Legend's Shield", lv: 50, en: 2, cd: 2, tags: ["Buff"], desc: "Ally gets 48 Shield and Regen 2t." }
      ],
      branches: [
        { name: "Pages", nodes: [
          { type: "Small", name: "Sharp Page", desc: "Page Cut deals 20% increased damage." },
          { type: "Notable", name: "Paper Cuts", desc: "Page Cut hits a second enemy for half damage." },
          { type: "Small", name: "Ink Wound", desc: "Page Cut gives 1 more Bleed." },
          { type: "Capstone", name: "Epilogue", desc: "Each Chapter gives +7% more damage." }
        ]},
        { name: "The Legend", nodes: [
          { type: "Small", name: "Quick Legend", desc: "Legend's Shield's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Legend's Armour", desc: "Legend's Shield also gives Fortify 2t." },
          { type: "Small", name: "Thick Legend", desc: "Legend's Shield gives 18 more Shield." },
          { type: "Capstone", name: "Shared Legend", desc: "Legend's Shield gives Shield & Regen to every ally." }
        ]},
        { name: "The Book", nodes: [
          { type: "Small", name: "Last Words", desc: "The Last Chapter deals 20% increased damage." },
          { type: "Notable", name: "Cutting Words", desc: "Page Cut also gives Vulnerable 2t." },
          { type: "Small", name: "Two Chapters", desc: "The Last Chapter writes 1 more Chapter." },
          { type: "Capstone", name: "Closed Book", desc: "20% increased damage against Cursed enemies." }
        ]}
      ]
    },
    { id: "Dreamweaver", name: "Dreamweaver", base: "Bard", super: "Skald", alignment: "Neutral", stat: "Spirit",
      passive: "NIGHT TERRORS — Asleep enemy takes 8 shadow dmg (Spi) at start of turn without waking.",
      skills: [
        { name: "The Nightmare", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 22 shadow dmg AoE (Spi), Asleep 1t, party heal 16." },
        { name: "Slumber Song", lv: 40, en: 2, cd: 2, tags: ["Hit", "Control"], desc: "13 shadow dmg (Spi), Asleep 1t." },
        { name: "Dream Veil", lv: 50, en: 2, cd: 2, tags: ["Heal", "Buff"], desc: "Heal ally 16 (Spi), Haste 1t." }
      ],
      branches: [
        { name: "Slumber", nodes: [
          { type: "Small", name: "Soft Song", desc: "Slumber Song deals 20% increased damage." },
          { type: "Notable", name: "Heavy Sleep", desc: "Giving Asleep also gives Vulnerable 2t." },
          { type: "Small", name: "Terrors", desc: "Night Terrors deals 12 shadow damage (Spi)." },
          { type: "Capstone", name: "Deeper Sleep", desc: "Asleep from you lasts 1 turn longer." }
        ]},
        { name: "Dreams", nodes: [
          { type: "Small", name: "Quick Dream", desc: "Dream Veil's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Sweet Dreams", desc: "Dream Veil also gives Regen 2t." },
          { type: "Small", name: "Swift Dream", desc: "Dream Veil's Haste lasts 1 turn longer." },
          { type: "Capstone", name: "Shared Dream", desc: "Dream Veil heals every ally and gives Haste." }
        ]},
        { name: "Nightmares", nodes: [
          { type: "Small", name: "Dark Dream", desc: "The Nightmare deals 20% increased damage." },
          { type: "Notable", name: "Dream Ward", desc: "Dream Veil also gives 36 Shield." },
          { type: "Small", name: "Dread Dream", desc: "The Nightmare also gives AoE Curse 2t." },
          { type: "Capstone", name: "Endless Nightmare", desc: "The Nightmare's Asleep lasts 1 turn longer." }
        ]}
      ]
    },
    { id: "Harbinger", name: "Harbinger", base: "Bard", super: "Skald", alignment: "Chaotic", stat: "Spirit",
      passive: "FORETELLING — Once a round, using a skill gives lowest Energy ally +1 Energy.",
      skills: [
        { name: "Something Comes", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 10 physical dmg (Spi), Curse 2t, party +2 Energy." },
        { name: "Dire Omen", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "22 physical dmg (Spi), Curse 2t." },
        { name: "Dark Tidings", lv: 50, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "8 physical dmg AoE (Spi), Slow 2t." }
      ],
      branches: [
        { name: "Omens", nodes: [
          { type: "Small", name: "Dark Omen", desc: "Dire Omen deals 20% increased damage." },
          { type: "Notable", name: "Shared Vision", desc: "Foretelling gives Energy to 1 more ally." },
          { type: "Small", name: "Dread Omen", desc: "Dire Omen also gives Fear 1t." },
          { type: "Capstone", name: "All Foretold", desc: "Foretelling gives 2 Energy to lowest Energy ally." }
        ]},
        { name: "Tidings", nodes: [
          { type: "Small", name: "Quick Tidings", desc: "Dark Tidings' cooldown is 1 turn shorter." },
          { type: "Notable", name: "Grim Tidings", desc: "Dark Tidings also gives AoE Weak 2t." },
          { type: "Small", name: "Loud Tidings", desc: "Dark Tidings deals 25% increased damage." },
          { type: "Capstone", name: "Black Flock", desc: "Dark Tidings also gives AoE Curse 2t." }
        ]},
        { name: "Doom", nodes: [
          { type: "Small", name: "It Draws Near", desc: "Something Comes deals 20% increased damage." },
          { type: "Notable", name: "Forewarned", desc: "Dark Tidings also gives 36 Shield." },
          { type: "Small", name: "Fearful Sight", desc: "Something Comes also gives AoE Fear 1t." },
          { type: "Capstone", name: "Footprint", desc: "Something Comes also gives AoE Sunder 2t." }
        ]}
      ]
    },
    // BARD -> JESTER
    { id: "Ringmaster", name: "Ringmaster", base: "Bard", super: "Jester", alignment: "Lawful", stat: "Spirit",
      passive: "CENTER RING — Enemy Mocked by you takes 100% of the hit it loses (instead of 30%).",
      skills: [
        { name: "The Grand Finale", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 24 physical dmg AoE (Spi), Taunted 1t, Mocked 2t." },
        { name: "Knife Juggle", lv: 40, en: 2, cd: 1, tags: ["Hit", "Combo", "Debuff"], desc: "Hits 3x for 6 physical dmg (Spi), Mocked 2t." },
        { name: "Trapeze Swing", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Airborne 1t, Keen 2t." }
      ],
      branches: [
        { name: "Knives", nodes: [
          { type: "Small", name: "Sharp Knives", desc: "Knife Juggle deals 20% increased damage." },
          { type: "Notable", name: "Fourth Knife", desc: "Knife Juggle hits a second enemy for half damage." },
          { type: "Small", name: "Spotlit", desc: "Mocked from you lasts 1 turn longer." },
          { type: "Capstone", name: "Spotlight Act", desc: "Knife Juggle throws 1 more knife at Mocked enemies." }
        ]},
        { name: "The Trapeze", nodes: [
          { type: "Small", name: "Quick Swing", desc: "Trapeze Swing's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Safety Net", desc: "Trapeze Swing also gives Fortify 2t." },
          { type: "Small", name: "Big Swing", desc: "Trapeze Swing's Keen lasts 1 turn longer." },
          { type: "Capstone", name: "High Wire", desc: "Trapeze Swing also gives 60 Shield." }
        ]},
        { name: "The Ring", nodes: [
          { type: "Small", name: "Grand Show", desc: "The Grand Finale deals 20% increased damage." },
          { type: "Notable", name: "Laughing Crowd", desc: "The Grand Finale's Mocked lasts 1 turn longer." },
          { type: "Small", name: "Encore Act", desc: "The Grand Finale also gives AoE 2 Daze." },
          { type: "Capstone", name: "Ringmaster's Whip", desc: "20% increased damage against Mocked enemies." }
        ]}
      ]
    },
    { id: "Puppeteer", name: "Puppeteer", base: "Bard", super: "Jester", alignment: "Neutral", stat: "Spirit",
      passive: "TANGLED STRINGS — Each enemy you Taunt strikes another enemy with its Attack (or itself for 50% if alone).",
      skills: [
        { name: "The Puppet Knight", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 24 shadow dmg AoE (Spi), Taunted 1t, 2 Daze." },
        { name: "Pull Strings", lv: 40, en: 2, cd: 2, tags: ["Hit", "Control"], desc: "12 shadow dmg (Spi), Taunted 1t." },
        { name: "Wooden Double", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Counter 2t, 42 Shield." }
      ],
      branches: [
        { name: "Strings", nodes: [
          { type: "Small", name: "Taut Strings", desc: "Pull Strings deals 20% increased damage." },
          { type: "Notable", name: "Tangle", desc: "Giving Taunted also inflicts Weak 1t." },
          { type: "Small", name: "Quick Strings", desc: "Pull Strings' cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Marionette", desc: "Pull Strings pulls a second enemy for half damage." }
        ]},
        { name: "The Double", nodes: [
          { type: "Small", name: "Quick Double", desc: "Wooden Double's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Puppet Guard", desc: "Wooden Double also gives Fortify 2t." },
          { type: "Small", name: "Sharp Double", desc: "Wooden Double gives 1 more Counter." },
          { type: "Capstone", name: "Wooden Army", desc: "Wooden Double also gives AoE Taunted 1t." }
        ]},
        { name: "The Knight", nodes: [
          { type: "Small", name: "Puppet Blade", desc: "The Puppet Knight deals 20% increased damage." },
          { type: "Notable", name: "Wooden Skin", desc: "Wooden Double also gives Thorns 2t." },
          { type: "Small", name: "Heavy Puppet", desc: "The Puppet Knight gives 1 more Daze." },
          { type: "Capstone", name: "Long Strings", desc: "The Puppet Knight's Taunted lasts 1 turn longer." }
        ]}
      ]
    },
    { id: "Mad Jester", name: "Mad Jester", base: "Bard", super: "Jester", alignment: "Chaotic", stat: "Spirit",
      passive: "MAYHEM — Each hit cycles pranks for 1t: Weak -> Blind -> Vulnerable -> Slow -> Fear.",
      skills: [
        { name: "The Grand Prank", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 9 physical dmg (Spi), 1 Daze, Mocked 2t." },
        { name: "Giant Mallet", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "15 physical dmg (Spi), 2 Daze." },
        { name: "Jack-in-the-Box", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Hidden 1t, Lucky." }
      ],
      branches: [
        { name: "The Mallet", nodes: [
          { type: "Small", name: "Big Mallet", desc: "Giant Mallet deals 20% increased damage." },
          { type: "Notable", name: "Second Swing", desc: "Giant Mallet hits a second enemy for half damage." },
          { type: "Small", name: "Seeing Stars", desc: "Giant Mallet gives 1 more Daze." },
          { type: "Capstone", name: "Slapstick", desc: "Your pranks last 1 turn longer." }
        ]},
        { name: "The Box", nodes: [
          { type: "Small", name: "Quick Box", desc: "Jack-in-the-Box's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Padded Box", desc: "Jack-in-the-Box also gives 36 Shield." },
          { type: "Small", name: "Spring Coil", desc: "Jack-in-the-Box also gives 1 Counter." },
          { type: "Capstone", name: "Surprise", desc: "Jack-in-the-Box also gives AoE 2 Daze." }
        ]},
        { name: "Pranks", nodes: [
          { type: "Small", name: "Bigger Anvils", desc: "The Grand Prank deals 20% increased damage." },
          { type: "Notable", name: "Sleight of Hand", desc: "Jack-in-the-Box also gives Keen 2t." },
          { type: "Small", name: "Long Joke", desc: "The Grand Prank's Mocked lasts 1 turn longer." },
          { type: "Capstone", name: "Last Laugh", desc: "The Grand Prank gives 2 more Daze." }
        ]}
      ]
    },
    // ARCHER -> MARKSMAN
    { id: "Sharpshooter", name: "Sharpshooter", base: "Archer", super: "Marksman", alignment: "Lawful", stat: "Agility",
      passive: "CALLED TARGET — Hits against Called enemy have at least 75% crit chance.",
      skills: [
        { name: "One Shot", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 26 physical dmg AoE (Agi), +50% vs Called, Sunder 2t." },
        { name: "Called Shot", lv: 40, en: 2, cd: 2, tags: ["Hit", "Projectile", "Debuff"], desc: "12 physical dmg (Agi), Called 3t." },
        { name: "Overwatch", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Steady, Fortify 2t." }
      ],
      branches: [
        { name: "The Aim", nodes: [
          { type: "Small", name: "Steady Draw", desc: "Called Shot deals 20% increased damage." },
          { type: "Notable", name: "Deep Breath", desc: "Called lasts 1 turn longer." },
          { type: "Small", name: "Quick Call", desc: "Called Shot's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Clean Kill", desc: "+30% crit damage." }
        ]},
        { name: "The Perch", nodes: [
          { type: "Small", name: "Quick Watch", desc: "Overwatch's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Steady Breath", desc: "Overwatch also gives Keen 2t." },
          { type: "Small", name: "Ghillie Suit", desc: "Overwatch also gives 36 Shield." },
          { type: "Capstone", name: "Overwatch Fire", desc: "Overwatch also gives 2 Counter." }
        ]},
        { name: "Cover", nodes: [
          { type: "Small", name: "Long Shot", desc: "One Shot deals 20% increased damage." },
          { type: "Notable", name: "Through and Through", desc: "One Shot also gives AoE Vulnerable 2t." },
          { type: "Small", name: "Armour Shot", desc: "Called Shot also gives Sunder 2t." },
          { type: "Capstone", name: "Next Target", desc: "Called Shot's cooldown ends on takedown." }
        ]}
      ]
    },
    { id: "Arcane Archer", name: "Arcane Archer", base: "Archer", super: "Marksman", alignment: "Neutral", stat: "Agility",
      passive: "RUNE QUIVER — Attack cycles runes: 2 Burn -> 1 Chill -> 2 Shock.",
      skills: [
        { name: "Arcane Barrage", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 physical dmg AoE (Agi), 2 Burn, 1 Chill, 2 Shock." },
        { name: "Binding Arrow", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "14 physical dmg (Agi), Slow 2t." },
        { name: "Ward Arrow", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "48 Shield, Steady." }
      ],
      branches: [
        { name: "The Glyph", nodes: [
          { type: "Small", name: "Sharp Glyph", desc: "Binding Arrow deals 20% increased damage." },
          { type: "Notable", name: "Bright Runes", desc: "Each rune on Attack gives 1 more stack." },
          { type: "Small", name: "Bright Barrage", desc: "Arcane Barrage deals 20% increased damage." },
          { type: "Capstone", name: "Prism", desc: "+10% dmg each vs Burn, Chill, and Shock." }
        ]},
        { name: "The Ward", nodes: [
          { type: "Small", name: "Quick Glyph", desc: "Ward Arrow's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Layered Ward", desc: "Ward Arrow also gives Fortify 2t." },
          { type: "Small", name: "Thick Ward", desc: "Ward Arrow gives 24 more Shield." },
          { type: "Capstone", name: "True Binding", desc: "Binding Arrow also gives Snared 1t." }
        ]},
        { name: "The Gate", nodes: [
          { type: "Small", name: "Twin Arrows", desc: "Binding Arrow hits a second enemy for half damage." },
          { type: "Notable", name: "Sapping Chain", desc: "Binding Arrow also gives Weak 1t." },
          { type: "Small", name: "Storm Rune", desc: "Arcane Barrage gives 1 more Shock." },
          { type: "Capstone", name: "Spell Arrows", desc: "Your skills on enemies carry the next rune too." }
        ]}
      ]
    },
    { id: "Tempest Archer", name: "Tempest Archer", base: "Archer", super: "Marksman", alignment: "Chaotic", stat: "Agility",
      passive: "RICOCHET WIND — Single-target Attack/skills bounce to 2nd enemy for 50% dmg (or same target for 25% if alone).",
      skills: [
        { name: "Cyclone", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 9 physical dmg (Agi), 2 Bleed." },
        { name: "Gale Arrow", lv: 40, en: 2, cd: 2, tags: ["Hit", "Area", "Debuff"], desc: "7 physical dmg AoE (Agi), Marked 1t." },
        { name: "Gust Leap", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Keen 2t, Haste 1t." }
      ],
      branches: [
        { name: "The Gale", nodes: [
          { type: "Small", name: "Strong Gale", desc: "Gale Arrow deals 25% increased damage." },
          { type: "Notable", name: "Cutting Gale", desc: "Gale Arrow also gives AoE 1 Bleed." },
          { type: "Small", name: "Quick Gale", desc: "Gale Arrow's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Wild Ricochet", desc: "Ricochet Wind hits 2nd enemy for 75% dmg." }
        ]},
        { name: "The Gust", nodes: [
          { type: "Small", name: "Quick Leap", desc: "Gust Leap's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Following Wind", desc: "Gust Leap also gives Steady." },
          { type: "Small", name: "Long Leap", desc: "Gust Leap's Haste lasts 1 turn longer." },
          { type: "Capstone", name: "Riding Wind", desc: "While Haste active, Ricochet deals +25% more." }
        ]},
        { name: "The Hail", nodes: [
          { type: "Small", name: "Heavy Hail", desc: "Cyclone deals 20% increased damage." },
          { type: "Notable", name: "Eye Wall", desc: "Cyclone also gives AoE Marked 2t." },
          { type: "Small", name: "Sharp Hail", desc: "Cyclone gives 1 more Bleed." },
          { type: "Capstone", name: "Eye of the Storm", desc: "Cyclone also gives Haste 2t." }
        ]}
      ]
    },
    // ARCHER -> RANGER
    { id: "Monster Hunter", name: "Monster Hunter", base: "Archer", super: "Ranger", alignment: "Lawful", stat: "Agility",
      passive: "HUNTER'S STUDY — Hits apply 1 Studied (max 5). +5% increased dmg per Studied.",
      skills: [
        { name: "Trophy Hunt", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Control"], desc: "Ultra: 24 physical dmg AoE (Agi), Snared 2t, 2 Bleed." },
        { name: "Harpoon Arrow", lv: 40, en: 2, cd: 2, tags: ["Hit", "Projectile", "Control"], desc: "18 physical dmg (Agi), Snared 2t." },
        { name: "Field Dressing", lv: 50, en: 2, cd: 2, tags: ["Heal", "Buff"], desc: "Heal ally 12 (Agi), Regen 2t." }
      ],
      branches: [
        { name: "The Harpoon", nodes: [
          { type: "Small", name: "Barbed Harpoon", desc: "Harpoon Arrow deals 20% increased damage." },
          { type: "Notable", name: "Know Your Prey", desc: "Studied cap raised to 7." },
          { type: "Small", name: "Quick Harpoon", desc: "Harpoon Arrow's cooldown is 1 turn shorter." },
          { type: "Capstone", name: "Big Game", desc: "20% increased damage against beasts and bosses." }
        ]},
        { name: "The Kit", nodes: [
          { type: "Small", name: "Quick Dressing", desc: "Field Dressing's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Clean Bandage", desc: "Field Dressing also gives Fortify 1t." },
          { type: "Small", name: "Long Dressing", desc: "Field Dressing's Regen lasts 1 turn longer." },
          { type: "Capstone", name: "Hunter's Kit", desc: "Field Dressing heals every ally and gives Regen." }
        ]},
        { name: "The Trophy", nodes: [
          { type: "Small", name: "Trophy Haul", desc: "Trophy Hunt deals 20% increased damage." },
          { type: "Notable", name: "Read the Prey", desc: "Harpoon Arrow also gives 2 Studied." },
          { type: "Small", name: "Sharp Study", desc: "Each Studied gives +6% increased damage." },
          { type: "Capstone", name: "Trophy", desc: "Trophy Hunt also gives AoE 5 Studied." }
        ]}
      ]
    },
    { id: "Desert Nomad", name: "Desert Nomad", base: "Archer", super: "Ranger", alignment: "Neutral", stat: "Agility",
      passive: "SUN-BLIND — Blinded enemies miss 15% more hits; missing deals 6 physical dmg (Agi) to them.",
      skills: [
        { name: "Dunes Awaken", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 physical dmg AoE (Agi), Blind 2t, Slow 2t." },
        { name: "Sandveil Shot", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "15 physical dmg (Agi), Blind 2t." },
        { name: "Mirage", lv: 50, en: 2, cd: 2, tags: ["Buff"], desc: "Ally gets 42 Shield and Hidden 1t." }
      ],
      branches: [
        { name: "The Glare", nodes: [
          { type: "Small", name: "Sand Shot", desc: "Sandveil Shot deals 20% increased damage." },
          { type: "Notable", name: "Sand in the Eyes", desc: "Sandveil Shot also gives Slow 2t." },
          { type: "Small", name: "Long Glare", desc: "Blind from you lasts 1 turn longer." },
          { type: "Capstone", name: "Glare", desc: "Blinded enemies miss 30% more hits." }
        ]},
        { name: "The Dunes", nodes: [
          { type: "Small", name: "Sharp Sand", desc: "Missed hit damage increased to 9 (Agi)." },
          { type: "Notable", name: "Shifting Dunes", desc: "Dunes Awaken's Blind lasts 1 turn longer." },
          { type: "Small", name: "Dune Wave", desc: "Dunes Awaken deals 20% increased damage." },
          { type: "Capstone", name: "Desert Wind", desc: "Mirage gives Shield & Hidden to every ally." }
        ]},
        { name: "The Mirage", nodes: [
          { type: "Small", name: "Quick Mirage", desc: "Mirage's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Shimmering Veil", desc: "Mirage also gives Fortify 1t." },
          { type: "Small", name: "Thick Mirage", desc: "Mirage gives 18 more Shield." },
          { type: "Capstone", name: "Heat Haze", desc: "Mirage's Hidden lasts 1 turn longer." }
        ]}
      ]
    },
    { id: "Plaguebringer", name: "Plaguebringer", base: "Archer", super: "Ranger", alignment: "Chaotic", stat: "Agility",
      passive: "EPIDEMIC — End of turn: Poison spreads half of highest stack to unpoisoned enemies.",
      skills: [
        { name: "Swallowing Bog", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Debuff"], desc: "Ultra: 24 nature dmg AoE (Agi), 3 Poison, Rot 3t." },
        { name: "Rot Arrow", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile", "Debuff"], desc: "12 nature dmg (Agi), 3 Poison, Rot 2t." },
        { name: "Carrion Flock", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "48 Shield, Thorns 2t." }
      ],
      branches: [
        { name: "The Rot", nodes: [
          { type: "Small", name: "Black Arrow", desc: "Rot Arrow deals 20% increased damage." },
          { type: "Notable", name: "Creeping Blight", desc: "Giving Rot also inflicts Weak 1t." },
          { type: "Small", name: "Plague Arrow", desc: "Rot Arrow gives 1 more Poison." },
          { type: "Capstone", name: "Miasma", desc: "Poison cap raised to 15." }
        ]},
        { name: "The Flock", nodes: [
          { type: "Small", name: "Quick Flock", desc: "Carrion Flock's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Feeding Crows", desc: "Carrion Flock also gives Regen 2t." },
          { type: "Small", name: "Long Thorns", desc: "Carrion Flock's Thorns lasts 1 turn longer." },
          { type: "Capstone", name: "Crow Swarm", desc: "Carrion Flock also gives AoE 2 Poison." }
        ]},
        { name: "The Bog", nodes: [
          { type: "Small", name: "Deep Bog", desc: "Swallowing Bog deals 20% increased damage." },
          { type: "Notable", name: "Deep Rot", desc: "Rot from you lasts 1 turn longer." },
          { type: "Small", name: "Sinking Bog", desc: "Swallowing Bog gives 2 more Poison." },
          { type: "Capstone", name: "Rotten Ground", desc: "20% increased damage against enemies with Rot." }
        ]}
      ]
    },
    // ARCHER -> GUNNER
    { id: "Lawbringer", name: "Lawbringer", base: "Archer", super: "Gunner", alignment: "Lawful", stat: "Agility",
      passive: "TRUE GRIT — Shots never misfire. Hits vs Marked have at least 75% crit chance.",
      skills: [
        { name: "Showdown", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 11 physical dmg (Agi)." },
        { name: "Lasso", lv: 40, en: 2, cd: 1, tags: ["Hit", "Debuff"], desc: "16 physical dmg (Agi), Marked 2t." },
        { name: "Iron Nerve", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Steady, Fortify 2t." }
      ],
      branches: [
        { name: "The Badge", nodes: [
          { type: "Small", name: "Heavy Rope", desc: "Lasso deals 20% increased damage." },
          { type: "Notable", name: "Hogtie", desc: "Lasso also gives Slow 2t." },
          { type: "Small", name: "Long Lasso", desc: "Lasso's Marked lasts 1 turn longer." },
          { type: "Capstone", name: "Dead or Alive", desc: "Showdown also gives AoE Marked 2t." }
        ]},
        { name: "The Draw", nodes: [
          { type: "Small", name: "Quick Nerve", desc: "Iron Nerve's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Cool Head", desc: "Iron Nerve also gives Keen 2t." },
          { type: "Small", name: "Long Coat", desc: "Iron Nerve also gives 36 Shield." },
          { type: "Capstone", name: "Wanted", desc: "Lasso also gives AoE Marked 1t." }
        ]},
        { name: "The Trail", nodes: [
          { type: "Small", name: "Fan the Hammer", desc: "Showdown deals 20% increased damage." },
          { type: "Notable", name: "Deputy's Shot", desc: "Showdown also gives AoE Vulnerable 1t." },
          { type: "Small", name: "Steady Nerve", desc: "Iron Nerve's Fortify lasts 1 turn longer." },
          { type: "Capstone", name: "High Noon", desc: "Showdown also gives AoE Fear 1t." }
        ]}
      ]
    },
    { id: "Gallant", name: "Gallant", base: "Archer", super: "Gunner", alignment: "Neutral", stat: "Agility",
      passive: "FELLOWSHIP — Each buff from your skills also goes to every ally for 1t (or lasts +1t on you if alone).",
      skills: [
        { name: "All as One", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area"], desc: "Ultra: 28 physical dmg AoE (Agi), party Keen 2t, every ally strikes with Attack." },
        { name: "Royal Shot", lv: 40, en: 2, cd: 1, tags: ["Hit", "Projectile"], desc: "22 physical dmg (Agi), Keen 1t." },
        { name: "En Garde", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Fortify 2t, 1 Counter." }
      ],
      branches: [
        { name: "The Musket", nodes: [
          { type: "Small", name: "Royal Aim", desc: "Royal Shot deals 20% increased damage." },
          { type: "Notable", name: "Double Shot", desc: "Royal Shot hits a second enemy for half damage." },
          { type: "Small", name: "Long Keen", desc: "Royal Shot's Keen lasts 1 turn longer." },
          { type: "Capstone", name: "Fellowship of Arms", desc: "Fellowship buffs last 2 turns on allies." }
        ]},
        { name: "The Guard", nodes: [
          { type: "Small", name: "Quick Guard", desc: "En Garde's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Swift Riposte", desc: "En Garde also gives Haste 1t." },
          { type: "Small", name: "Ready Blade", desc: "En Garde gives 1 more Counter." },
          { type: "Capstone", name: "Musketeers' Oath", desc: "En Garde also gives Inspire 1t." }
        ]},
        { name: "The Crown", nodes: [
          { type: "Small", name: "For the Crown", desc: "All as One deals 20% increased damage." },
          { type: "Notable", name: "Sharp Retort", desc: "En Garde also gives Thorns 2t." },
          { type: "Small", name: "Long Volley", desc: "All as One's Keen lasts 1 turn longer." },
          { type: "Capstone", name: "Honor Bound", desc: "Royal Shot also gives Vulnerable 2t." }
        ]}
      ]
    },
    { id: "Pirate Captain", name: "Pirate Captain", base: "Archer", super: "Gunner", alignment: "Chaotic", stat: "Agility",
      passive: "PLUNDER — Once a round, a critical hit gives you 1 Energy.",
      skills: [
        { name: "Broadside", lv: 40, en: 6, cd: 0, isUltra: true, tags: ["Hit", "Area", "Combo"], desc: "Ultra: Hits AoE 3x for 10 physical dmg (Agi), Vulnerable 2t." },
        { name: "Boarding Shot", lv: 40, en: 2, cd: 1, tags: ["Hit", "Combo"], desc: "Hits 3x for 7 physical dmg (Agi)." },
        { name: "Pirate's Luck", lv: 50, en: 2, cd: 3, tags: ["Once", "Buff"], desc: "Lucky, Keen 1t." }
      ],
      branches: [
        { name: "Boarding", nodes: [
          { type: "Small", name: "Loaded Shot", desc: "Boarding Shot deals 20% increased damage." },
          { type: "Notable", name: "Point Blank", desc: "Boarding Shot also gives Vulnerable 2t." },
          { type: "Small", name: "Cutlass Wounds", desc: "Boarding Shot also gives 1 Bleed." },
          { type: "Capstone", name: "Plunderer", desc: "Plunder gives 2 Energy." }
        ]},
        { name: "The Cutlass", nodes: [
          { type: "Small", name: "Full Broadside", desc: "Broadside deals 20% increased damage." },
          { type: "Notable", name: "Second Volley", desc: "Boarding Shot hits a second enemy for half damage." },
          { type: "Small", name: "Long Fire", desc: "Broadside's Vulnerable lasts 1 turn longer." },
          { type: "Capstone", name: "Walk the Plank", desc: "20% increased damage against Vulnerable enemies." }
        ]},
        { name: "Fortune", nodes: [
          { type: "Small", name: "Quick Luck", desc: "Pirate's Luck's cooldown is 1 turn shorter." },
          { type: "Notable", name: "Gold Doubloon", desc: "Pirate's Luck also gives Haste 1t." },
          { type: "Small", name: "Long Luck", desc: "Pirate's Luck's Keen lasts 1 turn longer." },
          { type: "Capstone", name: "Black Flag", desc: "Broadside also gives AoE Fear 1t." }
        ]}
      ]
    }
  ],

  gems: [
    { id: "Nova", name: "Nova", category: "Shape", power: 0.50, enMod: 1, cdMod: 0, needs: ["Hit"], forbids: ["Area", "Combo", "Control"], desc: "50% Power, +1 Energy. Hits every enemy." },
    { id: "Chain", name: "Chain", category: "Shape", power: 0.70, enMod: 0, cdMod: 0, needs: ["Projectile"], forbids: ["Combo", "Area"], desc: "70% Power. Jumps to 2 more enemies (-30% Power per jump)." },
    { id: "Renew", name: "Renew", category: "Shape", power: 0.75, enMod: 0, cdMod: 0, needs: [], forbids: ["Stance"], desc: "75% Power. Also heals lowest % HP ally for 4% max HP. Fits any skill." },
    { id: "Echo", name: "Echo", category: "Timing", power: 1.00, enMod: 0, cdMod: 1, needs: [], forbids: ["Combo", "Once", "Stance"], desc: "+1 CD. Repeats at start of next turn at 35% Power for 0 Energy." },
    { id: "Charge", name: "Charge", category: "Timing", power: 1.70, enMod: 0, cdMod: 0, needs: ["Hit"], forbids: [], desc: "Goes off next turn at 170% Power." },
    { id: "Retaliate", name: "Retaliate", category: "Timing", power: 1.50, enMod: 0, cdMod: 0, needs: ["Hit"], forbids: [], desc: "Hits first enemy that hits you (undodgeable) at 150% Power. Taunts all." },
    { id: "Bloodprice", name: "Bloodprice", category: "Cost", power: 1.00, enMod: 0, cdMod: 0, needs: [], forbids: ["Stance"], desc: "Costs 8% max HP per Energy instead of Energy." },
    { id: "Overload", name: "Overload", category: "Cost", power: 1.00, enMod: 0, cdMod: 0, needs: ["Hit"], forbids: [], desc: "Spends all Energy. +10% Power per extra Energy past cost." },
    { id: "Momentum", name: "Momentum", category: "Payoff", power: 1.00, enMod: 1, cdMod: 0, needs: ["Hit"], forbids: ["Area"], desc: "+1 Energy cost. Taking down an enemy grants another action (1/round)." },
    { id: "Burst", name: "Burst", category: "Payoff", power: 1.00, enMod: 0, cdMod: 1, needs: ["Hit", "Debuff"], forbids: ["Combo"], desc: "+1 CD. Ends every status on target and deals 4 dmg per stack/turn removed." },
    { id: "Contagion", name: "Contagion", category: "Payoff", power: 1.00, enMod: 0, cdMod: 0, needs: ["Debuff"], forbids: ["Area", "Combo", "Control"], desc: "Skill's statuses also apply to every enemy, once per hit." },
    { id: "Strength Gem", name: "Strength Gem", category: "Scaling", power: 1.00, enMod: 0, cdMod: 0, needs: [], forbids: ["Stance"], desc: "Skill scales with Strength instead of its own stat (fits 2 skills + Ultra, 30 Nov patch)." },
    { id: "Agility Gem", name: "Agility Gem", category: "Scaling", power: 1.00, enMod: 0, cdMod: 0, needs: [], forbids: ["Stance"], desc: "Skill scales with Agility instead of its own stat (fits 2 skills + Ultra, 30 Nov patch)." },
    { id: "Magic Gem", name: "Magic Gem", category: "Scaling", power: 1.00, enMod: 0, cdMod: 0, needs: [], forbids: ["Stance"], desc: "Skill scales with Magic instead of its own stat (fits 2 skills + Ultra, 30 Nov patch)." },
    { id: "Spirit Gem", name: "Spirit Gem", category: "Scaling", power: 1.00, enMod: 0, cdMod: 0, needs: [], forbids: ["Stance"], desc: "Skill scales with Spirit instead of its own stat (fits 2 skills + Ultra, 30 Nov patch)." },
    { id: "Defiance", name: "Defiance", category: "Ultra", power: 0.65, enMod: 0, cdMod: 0, needs: ["Ultra"], forbids: [], desc: "65% Power. With full Energy, lethal blow leaves you at 1 HP and fires Ultra at attacker (1/fight)." },
    { id: "Build Up", name: "Build Up", category: "Ultra", power: 1.00, enMod: 0, cdMod: 0, needs: ["Ultra"], forbids: [], desc: "+10% Power per turn held at full Energy (up to 200% Power, 30 Nov patch)." },
    { id: "Sacrifice", name: "Sacrifice", category: "Ultra", power: 1.40, enMod: 0, cdMod: 0, needs: ["Ultra"], forbids: [], desc: "140% Power. Also costs 30% of max HP (never your last HP)." },
    { id: "Uplift", name: "Uplift", category: "Ultra", power: 0.70, enMod: 0, cdMod: 0, needs: ["Ultra"], forbids: [], desc: "70% Power. After the skill, you and every ally gain 3 Energy." }
  ],

  items: [
    // One-Handed Sword
    { name: "Gloomthorn (T4)", slot: "Weapon", subtype: "One-Handed Sword", rarity: "Mythic", lv: 38, reqClass: "Warrior", stats: { critRate: 48, critDmg: 35 }, lines: ["Damage: 45.5 - 52.5", "Increased crit chance: 40% - 56%", "Crit damage: 30% - 40%", "Vulnerable on crit: 3", "Damage vs Vulnerable: +35%", "Bleed 2 on hit: 25%", "Rupture: +20%"] },
    { name: "The Fang", slot: "Weapon", subtype: "One-Handed Sword", rarity: "Mythic", lv: 38, reqClass: "Warrior", stats: { critRate: 40, critDmg: 30 }, lines: ["Damage: 45.5 - 52.5", "Increased crit chance: 32% - 48%", "Crit damage: 25% - 35%", "Bleed 2 on hit: 50%", "Damage vs Bleeding: +30%", "Rupture: +20%", "Takedown: Haste 2"] },
    { name: "The Thorn", slot: "Weapon", subtype: "One-Handed Sword", rarity: "Legendary", lv: 36, reqClass: "Warrior", stats: { enChance: 6 }, lines: ["Damage: 38.5 - 45.5", "Energy chance: 6%", "Vulnerable on crit: 2", "Damage vs Vulnerable: +25%"] },
    { name: "Aurelian Oathblade (T1)", slot: "Weapon", subtype: "One-Handed Sword", rarity: "Legendary", lv: 7, reqClass: "Warrior", stats: { enChance: 6 }, lines: ["Damage: 22 - 26", "Threat: 80", "Energy chance: 6%", "Fight start: Shield 16, Fortify 2", "Holy per hit: 20%"] },
    { name: "Celtor King's Blade (T1)", slot: "Weapon", subtype: "One-Handed Sword", rarity: "Legendary", lv: 7, reqClass: "Warrior", stats: { critRate: 40, critDmg: 30, block: -10 }, lines: ["Damage: 24 - 28", "Increased crit chance: 32% - 48%", "Crit damage: 25% - 35%", "Block: -10%", "Vulnerable on crit: 2"] },
    { name: "Hollow King's Sword (T1)", slot: "Weapon", subtype: "One-Handed Sword", rarity: "Legendary", lv: 7, reqClass: "Warrior", stats: { enChance: 6 }, lines: ["Damage: 23 - 27", "Energy chance: 6%", "Daze given", "Damage vs Dazed: +40%"] },
    { name: "Redmane Warblade (T1)", slot: "Weapon", subtype: "One-Handed Sword", rarity: "Legendary", lv: 7, reqClass: "Warrior", stats: {}, lines: ["Damage: 24 - 28", "Lifesteal: 6% - 9%", "Healing received: -40%", "Damage at low HP: +50%"] },
    // Two-Handed Greatsword
    { name: "Nightwing", slot: "Weapon", subtype: "Two-Handed Greatsword", rarity: "Mythic", lv: 38, reqClass: "Warrior", stats: {}, lines: ["Super: Knight", "Damage: 56 - 64.8", "Damage dealt: 8% - 12%", "Daze given", "Damage vs Dazed: +50%", "Vulnerable on crit: 2"] },
    { name: "Mountainfall", slot: "Weapon", subtype: "Two-Handed Greatsword", rarity: "Legendary", lv: 36, reqClass: "Warrior", stats: { enChance: 6 }, lines: ["Super: Knight", "Damage: 52.5 - 61.3", "Energy chance: 6%", "Daze given", "Damage vs Dazed: +40%"] },
    { name: "Sunbreaker", slot: "Weapon", subtype: "Two-Handed Greatsword", rarity: "Legendary", lv: 36, reqClass: "Warrior", stats: { critRate: 40, critDmg: 30, block: -10 }, lines: ["Super: Knight", "Damage: 52.5 - 61.3", "Increased crit chance: 32% - 48%", "Crit damage: 25% - 35%", "Block: -10%", "Vulnerable on crit: 2"] },
    // Daggers
    { name: "Rimefang Dagger", slot: "Weapon", subtype: "Daggers", rarity: "Mythic", lv: 38, reqClass: "Rogue", stats: { statusPower: 12.5 }, lines: ["Damage: 45.5 - 52.5", "Status power: 10% - 15%", "Chill 2 on hit: 65%", "Chill length: +1 turn", "Damage vs Chilled: +15%", "Shatter: +25%"] },
    { name: "Blademaster's Dagger", slot: "Weapon", subtype: "Daggers", rarity: "Legendary", lv: 36, reqClass: "Rogue", stats: { dodge: 7.5 }, lines: ["Damage: 40.3 - 47.3", "Dodge: 6% - 9%", "Fight start: Counter 3", "Focus: Counter 2"] },
    { name: "Mire Queen's Fang", slot: "Weapon", subtype: "Daggers", rarity: "Legendary", lv: 36, reqClass: "Rogue", stats: { enChance: -3 }, lines: ["Damage: 38.5 - 45.5", "Energy chance: -3%", "Poison 2 on hit: 50%", "Poison stacks", "Damage vs Poisoned: +20%"] },
    { name: "Nightwhisper Dagger", slot: "Weapon", subtype: "Daggers", rarity: "Legendary", lv: 36, reqClass: "Rogue", stats: {}, lines: ["Damage: 42 - 49", "Max HP: -10%", "Damage vs low HP: +60%", "Marked on crit: 2", "Takedown: Hidden 1"] },
    { name: "Red Widow's Fang", slot: "Weapon", subtype: "Daggers", rarity: "Legendary", lv: 36, reqClass: "Rogue", stats: { critRate: -20 }, lines: ["Damage: 40.3 - 47.3", "Increased crit chance: -20%", "Bleed stacks", "Bleed on hit: 40%"] },
    { name: "Hatto's Bane", slot: "Weapon", subtype: "Daggers", rarity: "Legendary", lv: 36, reqClass: "Rogue", stats: { enChance: 6 }, lines: ["Damage: 38.5 - 45.5", "Energy chance: 6%", "Poison 2 on hit: 50%", "Damage vs Poisoned: +25%"] },
    { name: "The King's Fangs", slot: "Weapon", subtype: "Daggers", rarity: "Legendary", lv: 36, reqClass: "Rogue", stats: { enChance: 6 }, lines: ["Damage: 38.5 - 45.5", "Energy chance: 6%", "Shock 2 on hit: 50%", "Damage vs Shocked: +25%"] },
    // Staff
    { name: "Nightglass Staff", slot: "Weapon", subtype: "Staff", rarity: "Mythic", lv: 38, reqClass: "Mage", stats: { maxEn: 2, enChance: 12 }, lines: ["Damage: 45.5 - 52.5", "Max Energy: +2", "Energy chance: 10% - 14%", "Focus: +2 Energy", "Skill cost: -1 Energy", "Takedown: +1 Energy"] },
    { name: "Ashfall Staff", slot: "Weapon", subtype: "Staff", rarity: "Legendary", lv: 36, reqClass: "Mage", stats: { critDmg: 20, enChance: 6 }, lines: ["Damage: 43.8 - 50.8", "Fire damage: 25% - 35%", "Crit damage: 15% - 25%", "Energy chance: 6%"] },
    { name: "Astren Starstaff", slot: "Weapon", subtype: "Staff", rarity: "Legendary", lv: 36, reqClass: "Mage", stats: { maxEn: 2, enChance: 10 }, lines: ["Damage: 38.5 - 45.5", "Max Energy: +2", "Energy chance: 8% - 12%", "Focus: +1 Energy"] },
    { name: "Pyre Queen's Staff", slot: "Weapon", subtype: "Staff", rarity: "Legendary", lv: 36, reqClass: "Mage", stats: { statusPower: 17.5, ward: -10 }, lines: ["Damage: 40.3 - 47.3", "Status power: 15% - 20%", "Ward: -10", "Burn stacks"] },
    { name: "Winterheart Staff", slot: "Weapon", subtype: "Staff", rarity: "Legendary", lv: 36, reqClass: "Mage", stats: {}, lines: ["Damage: 40.3 - 47.3", "Fire damage: -50%", "Chill on hit: 50%", "Damage vs Frozen: +40%"] },
    // Spear
    { name: "Galecoil Spear", slot: "Weapon", subtype: "Spear", rarity: "Mythic", lv: 38, reqClass: "Lancer", stats: { enChance: 12 }, lines: ["Damage: 45.5 - 52.5", "Energy chance: 10% - 14%", "Fight start: Haste 3", "Takedown: Haste 3, Keen 1", "Energy on crit: 1"] },
    { name: "Sunwing Spear", slot: "Weapon", subtype: "Spear", rarity: "Mythic", lv: 38, reqClass: "Lancer", stats: { statusPower: 10 }, lines: ["Damage: 45.5 - 52.5", "Status power: 8% - 12%", "Strongest enemy at start: Sunder 3", "Damage vs Sundered: +40%", "Bleed adds: Sunder 1", "Rupture: +20%"] },
    { name: "Gatecrusher Halberd", slot: "Weapon", subtype: "Spear", rarity: "Legendary", lv: 36, reqClass: "Lancer", stats: { enChance: 6 }, lines: ["Damage: 42 - 49", "Energy chance: 6%", "Sunder 2 on hit: 40%", "Damage vs Sundered: +35%"] },
    { name: "Last Watchman's Spear", slot: "Weapon", subtype: "Spear", rarity: "Legendary", lv: 36, reqClass: "Lancer", stats: { enChance: -3 }, lines: ["Damage: 38.5 - 45.5", "Threat: 100", "Energy chance: -3%", "Fight start: Fortify 3, Counter 2"] },
    { name: "Skyfall Spear", slot: "Weapon", subtype: "Spear", rarity: "Legendary", lv: 36, reqClass: "Lancer", stats: { critRate: 30, critDmg: 30, block: -5 }, lines: ["Damage: 42 - 49", "Increased crit chance: 24% - 36%", "Crit damage: 25% - 35%", "Block: -5%"] },
    { name: "Wyrm Knight's Lance", slot: "Weapon", subtype: "Spear", rarity: "Legendary", lv: 36, reqClass: "Lancer", stats: { armor: -5 }, lines: ["Damage: 42 - 49", "Armor: -5", "Bleed 2 on hit: 35%", "Damage vs Bleeding: +25%", "Takedown: Haste 2"] },
    { name: "Hunor's Spear", slot: "Weapon", subtype: "Spear", rarity: "Legendary", lv: 36, reqClass: "Lancer", stats: { enChance: 6 }, lines: ["Damage: 38.5 - 45.5", "Energy chance: 6%", "Hit on Feared: Stun 1", "Damage vs Dazed: +25%"] },
    // Lute
    { name: "Spiral Lute", slot: "Weapon", subtype: "Lute", rarity: "Mythic", lv: 38, reqClass: "Bard", stats: {}, lines: ["Damage: 45.5 - 52.5", "Damage dealt: 8% - 12%", "Inspire length: +1 turn", "Inspire adds: Haste 1, Regen 3", "Fight start: Inspire 3"] },
    { name: "Maestro's Lute", slot: "Weapon", subtype: "Lute", rarity: "Legendary", lv: 36, reqClass: "Bard", stats: {}, lines: ["Damage: 38.5 - 45.5", "Inspire length: +1 turn", "Inspire adds: Haste 1", "Fight start: Inspire 2"] },
    { name: "Moonmoth Lute", slot: "Weapon", subtype: "Lute", rarity: "Legendary", lv: 36, reqClass: "Bard", stats: { critRate: -20, critDmg: 30 }, lines: ["Damage: 40.3 - 47.3", "Crit damage: 25% - 35%", "Increased crit chance: -20%", "Damage vs Asleep: +50%"] },
    { name: "Mourner's Lute", slot: "Weapon", subtype: "Lute", rarity: "Legendary", lv: 36, reqClass: "Bard", stats: {}, lines: ["Damage: 40.3 - 47.3", "Healing received: -20%", "Fear 2 on hit: 35%", "Damage vs Feared: +25%"] },
    { name: "War Drummer's Lute", slot: "Weapon", subtype: "Lute", rarity: "Legendary", lv: 36, reqClass: "Bard", stats: {}, lines: ["Damage: 42 - 49", "Damage dealt: 8% - 12%", "Threat: 50", "Marked 2 on hit: 50%"] },
    { name: "Wyrmwing Lute", slot: "Weapon", subtype: "Lute", rarity: "Legendary", lv: 36, reqClass: "Bard", stats: { enChance: 6 }, lines: ["Damage: 38.5 - 45.5", "Energy chance: 6%", "Chill 2 on hit: 50%", "Damage vs Chilled: +25%"] },
    // Bow
    { name: "Antler Bow", slot: "Weapon", subtype: "Bow", rarity: "Mythic", lv: 38, reqClass: "Archer", stats: { critRate: 40, critDmg: 37.5 }, lines: ["Damage: 45.5 - 52.5", "Increased crit chance: 32% - 48%", "Crit damage: 30% - 45%", "Marked on crit: 3", "Damage vs Marked: +45%", "Takedown: Keen 2", "Vulnerable on hit: 15%"] },
    { name: "Hawk Rider's Bow", slot: "Weapon", subtype: "Bow", rarity: "Legendary", lv: 36, reqClass: "Archer", stats: {}, lines: ["Damage: 40.3 - 47.3", "Marked on crit: 2", "Damage vs Marked: +35%", "Takedown: Keen 2"] },
    { name: "Rootbinder's Bow", slot: "Weapon", subtype: "Bow", rarity: "Legendary", lv: 36, reqClass: "Archer", stats: {}, lines: ["Damage: 38.5 - 45.5", "Slow length: +1 turn", "Daze given", "Damage vs Dazed: +40%"] },
    { name: "Sylvan King's Longbow", slot: "Weapon", subtype: "Bow", rarity: "Legendary", lv: 36, reqClass: "Archer", stats: { critRate: 40, critDmg: 35, enChance: 6 }, lines: ["Damage: 40.3 - 47.3", "Increased crit chance: 32% - 48%", "Crit damage: 30% - 40%", "Energy chance: 6%"] },
    { name: "Windrunner's Shortbow", slot: "Weapon", subtype: "Bow", rarity: "Legendary", lv: 36, reqClass: "Archer", stats: { enChance: 10, critDmg: -20 }, lines: ["Damage: 36.8 - 43.8", "Energy chance: 8% - 12%", "Crit damage: -20%", "Fight start: Haste 2", "Takedown: Haste 2"] },
    // Quiver
    { name: "Wraith Quiver", slot: "Quiver", subtype: "Quiver", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { critRate: 16 }, lines: ["Damage: 7 - 8.8", "Increased crit chance: 12% - 20%", "Fear on hit: 45%", "Damage vs Feared: +30%", "Takedown: Keen 1", "Blind on hit: 15%"] },
    { name: "Dreadwing Quiver", slot: "Quiver", subtype: "Quiver", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { dodge: -3 }, lines: ["Damage: 5.3 - 7", "Dodge: -3%", "Fear on hit: 30%", "Damage vs Feared: +20%"] },
    { name: "Stalker's Quiver", slot: "Quiver", subtype: "Quiver", rarity: "Legendary", lv: 36, reqClass: "Any", stats: {}, lines: ["Damage: 5.3 - 7", "Max HP: -10%", "Marked on crit: 2", "Damage vs Marked: +25%", "Takedown: Keen 1"] },
    // Head
    { name: "Wyrmskull Helm", slot: "Head", subtype: "Head", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { armor: 12.25, tenacity: 9.5 }, lines: ["Armor: 10.5 - 14", "Tenacity: 8% - 11%", "Strongest enemy at start: Fear 3", "Fight start: Fortify 3", "Damage vs Feared: +10%"] },
    { name: "Witherwreath", slot: "Head", subtype: "Head", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { ward: 12.25, statusPower: 9.5 }, lines: ["Ward: 10.5 - 14", "Status power: 8% - 11%", "Strongest enemy at start: Curse 3", "Curse adds: Weak 2", "Damage vs Cursed: +15%"] },
    { name: "Astren Hat", slot: "Head", subtype: "Head", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { ward: 10.5 }, lines: ["Ward: 8.8 - 12.3", "Max HP: -5%", "Skill cost: -1 Energy"] },
    { name: "Aurelian Helm", slot: "Head", subtype: "Head", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5, tenacity: 8 }, lines: ["Armor: 8.8 - 12.3", "Tenacity: 8%", "Holy per hit: 10%"] },
    { name: "Hawk Rider's Helm", slot: "Head", subtype: "Head", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5, critDmg: 12.5 }, lines: ["Armor: 8.8 - 12.3", "Crit damage: 10% - 15%", "Strongest enemy at start: Marked 2"] },
    { name: "Nightwhisper Hood", slot: "Head", subtype: "Head", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5 }, lines: ["Armor: 8.8 - 12.3", "Max HP: -5%", "From Hidden: Crit"] },
    { name: "Wyrm Knight's Helm", slot: "Head", subtype: "Head", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5, statusPower: 7.5 }, lines: ["Armor: 8.8 - 12.3", "Status power: 6% - 9%", "Takedown: Bleed spreads"] },
    { name: "Magor's Crown", slot: "Head", subtype: "Head", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { ward: 10.5, tenacity: 7.5 }, lines: ["Ward: 8.8 - 12.3", "Tenacity: 6% - 9%", "Strongest enemy at start: Fear 2"] },
    { name: "The Old Pot", slot: "Head", subtype: "Head", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5, tenacity: 7.5 }, lines: ["Armor: 8.8 - 12.3", "Tenacity: 6% - 9%", "Strongest enemy at start: Poison 6"] },
    { name: "Bloodfever Helm", slot: "Head", subtype: "Head", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75 }, lines: ["Armor: 7 - 10.5", "Lifesteal: 2% - 3%", "Damage at low HP: +12%"] },
    { name: "Frostmere Crown", slot: "Head", subtype: "Head", rarity: "Epic", lv: 34, reqClass: "Any", stats: { ward: 8.75, critRate: 10 }, lines: ["Ward: 7 - 10.5", "Increased crit chance: 8% - 12%", "Chill on crit: 1"] },
    { name: "Gloaming Hood", slot: "Head", subtype: "Head", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75, critRate: 10 }, lines: ["Armor: 7 - 10.5", "Increased crit chance: 8% - 12%", "Marked on crit: 1"] },
    { name: "Huntmaster's Hood", slot: "Head", subtype: "Head", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75, critDmg: 10 }, lines: ["Armor: 7 - 10.5", "Crit damage: 8% - 12%", "Unguarded: +30%"] },
    { name: "Sunsong Tricorn", slot: "Head", subtype: "Head", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 4.4, ward: 4.4, enChance: 3.5 }, lines: ["Armor: 3.5 - 5.3", "Ward: 3.5 - 5.3", "Energy chance: 3% - 4%", "Inspire length: +1 turn"] },
    { name: "Wyrmtooth Helm", slot: "Head", subtype: "Head", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75, statusPower: 8 }, lines: ["Armor: 7 - 10.5", "Status power: 8%", "Bleed stacks"] },
    // Torso
    { name: "Briarmail", slot: "Torso", subtype: "Torso", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { armor: 18.4, block: 4 }, lines: ["Armor: 15.8 - 21", "Block: 3% - 5%", "When hit: Thorns 2", "Armor as Thorns damage: +100%", "Fight start: Fortify 2"] },
    { name: "Deshret", slot: "Torso", subtype: "Torso", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { armor: 18.4, dodge: 5 }, lines: ["Armor: 15.8 - 21", "Dodge: 4% - 6%", "Fight start: Haste 2", "Takedown: Keen 1", "Bleed 2 on hit: 25%"] },
    { name: "Stormmantle", slot: "Torso", subtype: "Torso", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { armor: 18.4, hp: 30.6 }, lines: ["Armor: 15.8 - 21", "Max HP: 26.3 - 35", "Fight start: Shield 30", "Block: Shield 10", "Shock 2 on hit: 25%"] },
    { name: "Astren Robe", slot: "Torso", subtype: "Torso", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { ward: 16.6, enChance: 4 }, lines: ["Ward: 14 - 19.3", "Energy chance: 3% - 5%", "Melt: +40%"] },
    { name: "Aurelian Surcoat", slot: "Torso", subtype: "Torso", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 16.6, enChance: -3 }, lines: ["Armor: 14 - 19.3", "Energy chance: -3%", "Block: Shield 6"] },
    { name: "Hawk Rider's Coat", slot: "Torso", subtype: "Torso", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 16.6, critRate: 14 }, lines: ["Armor: 14 - 19.3", "Increased crit chance: 12% - 16%", "Damage vs low HP: +15%"] },
    { name: "Wyrm Knight's Plate", slot: "Torso", subtype: "Torso", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 16.6, enChance: -3 }, lines: ["Armor: 14 - 19.3", "Energy chance: -3%", "Damage vs Dazed: +20%"] },
    { name: "Bloodfever Harness", slot: "Torso", subtype: "Torso", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 13.1 }, lines: ["Armor: 10.5 - 15.8", "Max HP: 4% - 6%", "Rupture: +30%"] },
    { name: "Frostmere Robe", slot: "Torso", subtype: "Torso", rarity: "Epic", lv: 34, reqClass: "Any", stats: { ward: 13.1, enChance: 3.5 }, lines: ["Ward: 10.5 - 15.8", "Energy chance: 3% - 4%", "Focus: +1 Energy"] },
    { name: "Gloaming Leathers", slot: "Torso", subtype: "Torso", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 13.1, dodge: 1.5 }, lines: ["Armor: 10.5 - 15.8", "Dodge: 1% - 2%", "Takedown: Hidden 1"] },
    { name: "Huntmaster's Coat", slot: "Torso", subtype: "Torso", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 13.1, critRate: 10 }, lines: ["Armor: 10.5 - 15.8", "Increased crit chance: 8% - 12%", "Shatter: +40%"] },
    { name: "Sunsong Coat", slot: "Torso", subtype: "Torso", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 7, ward: 7 }, lines: ["Armor: 5.3 - 8.8", "Ward: 5.3 - 8.8", "Healing done: 6% - 8%", "Fight start: Shield 8"] },
    { name: "Wyrmtooth Coat", slot: "Torso", subtype: "Torso", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 13.1 }, lines: ["Armor: 10.5 - 15.8", "Max HP: 4% - 6%", "Fight start: Thorns 2"] },
    // Feet
    { name: "Galestride Boots", slot: "Feet", subtype: "Feet", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { ward: 12.25, dodge: 5 }, lines: ["Ward: 10.5 - 14", "Dodge: 4% - 6%", "Fight start: Haste 2, Keen 2", "Takedown: Haste 2"] },
    { name: "Gorgon Greaves", slot: "Feet", subtype: "Feet", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { armor: 12.25, enChance: 5 }, lines: ["Armor: 10.5 - 14", "Energy chance: 4% - 6%", "Focus: +1 Energy, Keen 2", "Every enemy on Focus: Slow 2"] },
    { name: "Astren Shoes", slot: "Feet", subtype: "Feet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { ward: 10.5, statusPower: 6.5 }, lines: ["Ward: 8.8 - 12.3", "Status power: 5% - 8%", "Chill length: +1 turn"] },
    { name: "Aurelian Sabatons", slot: "Feet", subtype: "Feet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5 }, lines: ["Armor: 8.8 - 12.3", "Threat: 20 - 30", "When hit: Fortify 1"] },
    { name: "Hawk Rider's Greaves", slot: "Feet", subtype: "Feet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5, dodge: 1.5 }, lines: ["Armor: 8.8 - 12.3", "Dodge: 1% - 2%", "Fight start: Haste 2"] },
    { name: "Nightwhisper Boots", slot: "Feet", subtype: "Feet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5, enChance: 4 }, lines: ["Armor: 8.8 - 12.3", "Energy chance: 3% - 5%", "Fight start: Hidden 1"] },
    { name: "Wyrm Knight's Sabatons", slot: "Feet", subtype: "Feet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { armor: 10.5, enChance: 2.5 }, lines: ["Armor: 8.8 - 12.3", "Energy chance: 2% - 3%", "Takedown: Haste 2"] },
    { name: "Bloodfever Greaves", slot: "Feet", subtype: "Feet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75, dodge: 1.5 }, lines: ["Armor: 7 - 10.5", "Dodge: 1% - 2%", "Dodge: Counter 1"] },
    { name: "Frostmere Boots", slot: "Feet", subtype: "Feet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { ward: 8.75, statusPower: 5 }, lines: ["Ward: 7 - 10.5", "Status power: 4% - 6%", "Slow length: +1 turn"] },
    { name: "Gloaming Boots", slot: "Feet", subtype: "Feet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75, enChance: 2.5 }, lines: ["Armor: 7 - 10.5", "Energy chance: 2% - 3%", "Fight start: Haste 1"] },
    { name: "Huntmaster's Boots", slot: "Feet", subtype: "Feet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75, critDmg: 7 }, lines: ["Armor: 7 - 10.5", "Crit damage: 6% - 8%", "Takedown: Keen 1"] },
    { name: "Sunsong Boots", slot: "Feet", subtype: "Feet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 4.4, ward: 4.4, dodge: 1 }, lines: ["Armor: 3.5 - 5.3", "Ward: 3.5 - 5.3", "Dodge: 1%", "Damage vs Asleep: +15%"] },
    { name: "Wyrmtooth Greaves", slot: "Feet", subtype: "Feet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { armor: 8.75, enChance: 2.5 }, lines: ["Armor: 7 - 10.5", "Energy chance: 2% - 3%", "Takedown: Haste 1"] },
    // Amulet
    { name: "Dawnshard", slot: "Amulet", subtype: "Amulet", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { hp: 35, critRate: 16 }, lines: ["Max HP: 29.8 - 40.3", "Increased crit chance: 12% - 20%", "Vulnerable on crit: 2", "Damage per debuff (max 6): +5%"] },
    { name: "Moonhush", slot: "Amulet", subtype: "Amulet", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { hp: 35, critDmg: 12.5 }, lines: ["Max HP: 29.8 - 40.3", "Crit damage: 10% - 15%", "Strongest enemy at start: Asleep 2", "Hit on Asleep: Vulnerable 2", "Damage vs Asleep: +20%"] },
    { name: "Banneret's Chain", slot: "Amulet", subtype: "Amulet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 31.5 }, lines: ["Max HP: 26.3 - 36.8", "Threat: 20 - 30", "Damage per buff (max 5): +6%"] },
    { name: "Carrion Medallion", slot: "Amulet", subtype: "Amulet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 31.5, critRate: -12 }, lines: ["Max HP: 26.3 - 36.8", "Increased crit chance: -12%", "Damage per debuff (max 6): +5%"] },
    { name: "Cinderheart", slot: "Amulet", subtype: "Amulet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 31.5 }, lines: ["Max HP: 26.3 - 36.8", "Fire damage: 10% - 15%", "Attack: Fire"] },
    { name: "Venomheart Locket", slot: "Amulet", subtype: "Amulet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 31.5, statusPower: 7.5 }, lines: ["Max HP: 26.3 - 36.8", "Status power: 6% - 9%", "Max HP: -5%", "Poison cap: +5"] },
    { name: "Wellspring Pendant", slot: "Amulet", subtype: "Amulet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 31.5, dodge: -3 }, lines: ["Max HP: 26.3 - 36.8", "Healing done: 8% - 12%", "Dodge: -3%", "Overheal: Shield"] },
    { name: "The White Scale", slot: "Amulet", subtype: "Amulet", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 31.5, statusPower: 7 }, lines: ["Max HP: 26.3 - 36.8", "Status power: 7%", "Strongest enemy at start: Chill 3"] },
    { name: "Chorus Pendant", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, enChance: 3.5 }, lines: ["Max HP: 21 - 31.5", "Energy chance: 3% - 4%", "Song: Inspire 1"] },
    { name: "Ember Reliquary", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25 }, lines: ["Max HP: 21 - 31.5", "Fire damage: 8% - 12%", "Flashfire: +40%"] },
    { name: "Hexstone Charm", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, statusPower: 5 }, lines: ["Max HP: 21 - 31.5", "Status power: 4% - 6%", "Curse 2 on hit: 20%"] },
    { name: "Huntsman's Medallion", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, critDmg: 10 }, lines: ["Max HP: 21 - 31.5", "Crit damage: 8% - 12%", "Marked adds: Vulnerable 1"] },
    { name: "Martyr's Reliquary", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25 }, lines: ["Max HP: 21 - 31.5", "Healing done: 6% - 8%", "Ally skill: Poised 1"] },
    { name: "Maul Band", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, statusPower: 5 }, lines: ["Max HP: 21 - 31.5", "Status power: 4% - 6%", "Vulnerable on crit: 1"] },
    { name: "Rimewarden Torc", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, statusPower: 5 }, lines: ["Max HP: 21 - 31.5", "Status power: 4% - 6%", "Chill adds: Slow 1"] },
    { name: "Unbroken Gorget", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25 }, lines: ["Max HP: 21 - 31.5", "Threat: 15 - 25", "Block: Thorns 2"] },
    { name: "War Lion Badge", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25 }, lines: ["Max HP: 21 - 31.5", "Fire damage: 8% - 12%", "Burn adds: Weak 1"] },
    { name: "Eneth", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, critDmg: 10 }, lines: ["Max HP: 21 - 31.5", "Crit damage: 8% - 12%", "Fear on crit: 1"] },
    { name: "Hamelin's Due", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, statusPower: 5 }, lines: ["Max HP: 21 - 31.5", "Status power: 4% - 6%", "Poison on crit: 2"] },
    { name: "The Frost Pendant", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, statusPower: 5 }, lines: ["Max HP: 21 - 31.5", "Status power: 4% - 6%", "Chill on crit: 2"] },
    { name: "The Storm Coin", slot: "Amulet", subtype: "Amulet", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 26.25, statusPower: 5 }, lines: ["Max HP: 21 - 31.5", "Status power: 4% - 6%", "Shock on crit: 2"] },
    // Ring
    { name: "Serpent Coil", slot: "Ring", subtype: "Ring", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { hp: 19.3 }, lines: ["Max HP: 15.8 - 22.8", "Lifesteal: 3% - 5%", "Bleed 3 on hit: 30%", "Bleed adds: Vulnerable 1"] },
    { name: "Caldera Ring", slot: "Ring", subtype: "Ring", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { hp: 19.3 }, lines: ["Max HP: 15.8 - 22.8", "Fire damage: 10% - 15%", "Burn grows with: Weapon", "Burn cap: +5"] },
    { name: "Stormrift Ring", slot: "Ring", subtype: "Ring", rarity: "Mythic", lv: 38, reqClass: "Any", stats: { hp: 19.3, critRate: 15 }, lines: ["Max HP: 15.8 - 22.8", "Increased crit chance: 12% - 18%", "Shock on crit: 1", "At shock 5: Discharge"] },
    { name: "Dawnforged Ring", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5 }, lines: ["Max HP: 14 - 21", "Holy damage: 10% - 15%", "Attack: Holy"] },
    { name: "Glacier Ring", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, statusPower: 6.5 }, lines: ["Max HP: 14 - 21", "Status power: 5% - 8%", "Fire damage: -25%", "Freeze length: +1 turn"] },
    { name: "Iron Crown Ring", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, tenacity: 5 }, lines: ["Max HP: 14 - 21", "Tenacity: 4% - 6%", "Fight start: Fortify 2"] },
    { name: "Lightbringer's Ring", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, critRate: 8 }, lines: ["Max HP: 14 - 21", "Healing done: 6% - 9%", "Increased crit chance: 8%", "Heals deal Holy: 30%"] },
    { name: "Palace Guard Ring", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, block: 4 }, lines: ["Max HP: 14 - 21", "Block: 3% - 5%", "Block: Haste 1"] },
    { name: "Quickdraw Ring", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, critRate: 10 }, lines: ["Max HP: 14 - 21", "Increased crit chance: 8% - 12%", "Max HP: -5%", "Energy on crit: 1"] },
    { name: "Red Widow's Band", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, statusPower: 6.5 }, lines: ["Max HP: 14 - 21", "Status power: 5% - 8%", "Healing received: -15%", "Bleed cap: +5"] },
    { name: "The Stopped Hour", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, dodge: 2.5 }, lines: ["Max HP: 14 - 21", "Dodge: 2% - 3%", "Fight start: Haste 2"] },
    { name: "The King's Seal", slot: "Ring", subtype: "Ring", rarity: "Legendary", lv: 36, reqClass: "Any", stats: { hp: 17.5, critRate: 14 }, lines: ["Max HP: 14 - 21", "Increased crit chance: 12% - 16%", "Strongest enemy at start: Shock 3"] },
    { name: "Bloodiron Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, critRate: 6 }, lines: ["Max HP: 12.3 - 19.3", "Increased crit chance: 4% - 8%", "Bleed on hit: 20%"] },
    { name: "Choirmaster's Signet", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, enChance: 3.5 }, lines: ["Max HP: 12.3 - 19.3", "Energy chance: 3% - 4%", "Inspire you give: You +1"] },
    { name: "Giant's Tooth", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, critRate: 6 }, lines: ["Max HP: 12.3 - 19.3", "Increased crit chance: 4% - 8%", "Vulnerable adds: Bleed 1"] },
    { name: "Gold Dust Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, critRate: 6 }, lines: ["Max HP: 12.3 - 19.3", "Increased crit chance: 4% - 8%", "Slow on crit: 1"] },
    { name: "Ravenhead Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, critRate: 6 }, lines: ["Max HP: 12.3 - 19.3", "Increased crit chance: 4% - 8%", "Fear on hit: 20%"] },
    { name: "Steadyhand Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, enChance: 3.5 }, lines: ["Max HP: 12.3 - 19.3", "Energy chance: 3% - 4%", "Focus: Keen 1"] },
    { name: "Stormcatch Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, critDmg: 7 }, lines: ["Max HP: 12.3 - 19.3", "Crit damage: 6% - 8%", "Stun adds: Vulnerable 2"] },
    { name: "Viper Coil", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, statusPower: 5 }, lines: ["Max HP: 12.3 - 19.3", "Status power: 4% - 6%", "Poison stacks"] },
    { name: "Windstep Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, dodge: 1.5 }, lines: ["Max HP: 12.3 - 19.3", "Dodge: 1% - 2%", "Dodge: Haste 1"] },
    { name: "Dula's Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, statusPower: 5 }, lines: ["Max HP: 12.3 - 19.3", "Status power: 4% - 6%", "Fear adds: Bleed 2"] },
    { name: "Hatto's Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, tenacity: 5 }, lines: ["Max HP: 12.3 - 19.3", "Tenacity: 4% - 6%", "Poison adds: Bleed 2"] },
    { name: "The Fog Stone", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, dodge: 2.5 }, lines: ["Max HP: 12.3 - 19.3", "Dodge: 2% - 3%", "Shock adds: Bleed 2"] },
    { name: "The Rime Ring", slot: "Ring", subtype: "Ring", rarity: "Epic", lv: 34, reqClass: "Any", stats: { hp: 15.8, tenacity: 5 }, lines: ["Max HP: 12.3 - 19.3", "Tenacity: 4% - 6%", "Chill adds: Bleed 2"] }
  ],

  passives: [
    // Keystones & Notables
    { area: "Arcane", type: "Keystone", name: "Purity", effect: "Your hits deal 30% more damage. You put no harmful status on enemies." },
    { area: "Arcane", type: "Notable", name: "Heavy Hand", effect: "20% increased damage with hits that put no status on the enemy." },
    { area: "Arcane", type: "Notable", name: "Meditation", effect: "You get 1 more Energy from Focus. You get Fortify for 1 turn when you use Focus." },
    { area: "Arcane", type: "Notable", name: "Overflow", effect: "+1 max Energy. 15% increased damage with skills while your Energy is full." },
    { area: "Arcane", type: "Notable", name: "Recharge", effect: "Gain 1 Energy each time you take down an enemy." },
    { area: "Arcane", type: "Notable", name: "Spellweaver", effect: "20% increased damage with skills that cost 3 or more Energy." },
    { area: "Blood", type: "Keystone", name: "Blood Rite", effect: "Bleed from you heals you for 25% of the damage dealt. You get 1 Bleed at the start of each turn." },
    { area: "Blood", type: "Notable", name: "Bloodlust", effect: "15% increased damage while below threshold HP." },
    { area: "Blood", type: "Notable", name: "Haemorrhage", effect: "10% increased damage against enemies with Bleed. Bleed cap raised to 12." },
    { area: "Blood", type: "Notable", name: "Impaling Wound", effect: "Your critical hits put 1 Bleed on the target." },
    { area: "Blood", type: "Notable", name: "Open Wounds", effect: "Each skill putting Bleed puts 1 more Bleed on each enemy, once a cast." },
    { area: "Blood", type: "Notable", name: "Rending", effect: "Rupture from you deals 45% more damage. 10% increased damage vs Sundered." },
    { area: "Chorus", type: "Notable", name: "Encore", effect: "Inspire from you lasts 1 turn longer." },
    { area: "Constitution", type: "Notable", name: "Second Breath", effect: "Once a fight, when you drop below 35% HP, heal for 20% max HP." },
    { area: "Dream", type: "Keystone", name: "Killing Edge", effect: "Your critical hits deal 50% more damage. You put no Bleed, Burn or Poison on enemies." },
    { area: "Dream", type: "Notable", name: "Break", effect: "30% more damage against enemies that cannot act or lost their last turn." },
    { area: "Dream", type: "Notable", name: "Deep Sleep", effect: "Asleep from you lasts 1 turn longer." },
    { area: "Dream", type: "Notable", name: "Drowsy", effect: "Your hits have a 10% chance to put Asleep on the enemy for 1 turn." },
    { area: "Ember", type: "Keystone", name: "Everlasting Flame", effect: "Burn from you never loses stacks. Your hits are never critical hits." },
    { area: "Ember", type: "Notable", name: "Cold Fire", effect: "Each time you put Burn on an enemy, that enemy also gets 1 Chill." },
    { area: "Ember", type: "Notable", name: "Kindling", effect: "Each time you put Burn on an enemy, that enemy gets 1 extra Burn." },
    { area: "Ember", type: "Notable", name: "Scorch", effect: "10% increased damage vs Burn. Burn cap raised to 12." },
    { area: "Ember", type: "Notable", name: "Searing Cold", effect: "25% increased fire damage against enemies with Chill." },
    { area: "Ember", type: "Notable", name: "Stoked", effect: "8% increased fire damage. 10% increased damage vs Burn." },
    { area: "Ember", type: "Notable", name: "Wildfire", effect: "When an enemy with your Burn goes down, Burn moves to highest HP enemy." },
    { area: "Evasion", type: "Notable", name: "Nimble", effect: "+5% dodge chance. Gain 1 Energy when you dodge (once a turn)." },
    { area: "Focus", type: "Notable", name: "Opening", effect: "25% increased damage with your first hit each turn." },
    { area: "Frost", type: "Keystone", name: "Brittle Cold", effect: "Shatter from you deals 100% more damage. Each time you shatter an enemy, you get 1 Chill." },
    { area: "Frost", type: "Notable", name: "Flash Freeze", effect: "Your critical hits put 1 Chill on the target." },
    { area: "Frost", type: "Notable", name: "Frostbite", effect: "10% increased damage vs Chill. Chill turns into Freeze 1 stack sooner (at 4)." },
    { area: "Frost", type: "Notable", name: "Frostburn", effect: "Each time you put Chill on an enemy, that enemy also gets 1 Burn." },
    { area: "Frost", type: "Notable", name: "Ice Shards", effect: "Shatter from you deals 50% more damage. 10% increased damage vs Frozen." },
    { area: "Frost", type: "Notable", name: "Permafrost", effect: "Chill from you never drops below 1 stack." },
    { area: "Gale", type: "Keystone", name: "Tempest", effect: "You get Haste at the start of every turn. Your hits deal 25% less damage." },
    { name: "Flow", area: "Gale", type: "Notable", effect: "Once a round, when you use a skill, you get Haste for 1 turn." },
    { area: "Gale", type: "Notable", name: "Slipstream", effect: "While you have Haste, +10% dodge chance." },
    { area: "Gale", type: "Notable", name: "Swiftness", effect: "Each turn you have Haste, you get 1 extra Energy." },
    { area: "Gale", type: "Notable", name: "Tailwind", effect: "Haste from you lasts 1 turn longer. +4% dodge chance." },
    { area: "Grace", type: "Notable", name: "Blessing", effect: "20% increased healing done. Healing an ally under 50% HP gives Fortify 1t." },
    { area: "Hex", type: "Notable", name: "Dread", effect: "Fear from you lasts 1 turn longer." },
    { area: "Hex", type: "Notable", name: "Malice", effect: "10% increased damage against enemies with 3 or more harmful statuses." },
    { area: "Holy", type: "Keystone", name: "Ascension", effect: "30% increased healing done. Your healing cannot crit, and excess healing does not become a Shield." },
    { area: "Holy", type: "Notable", name: "Consecrate", effect: "Your critical hits put Blind on the target for 1 turn." },
    { area: "Holy", type: "Notable", name: "Devotion", effect: "15% increased healing done. Regen on you heals for 50% more." },
    { area: "Holy", type: "Notable", name: "Grace", effect: "When you heal an ally, that ally also gets 12 Shield." },
    { area: "Holy", type: "Notable", name: "Lightbringer", effect: "8% increased holy damage. 10% increased damage vs Blind." },
    { area: "Holy", type: "Notable", name: "Radiance", effect: "Blind from you lasts 1 turn longer." },
    { area: "Life", type: "Notable", name: "Hardiness", effect: "10% increased max HP." },
    { area: "Pierce", type: "Keystone", name: "Deadeye", effect: "Your critical hits deal 50% more damage. Your hits that are not critical hits deal 50% less damage." },
    { area: "Pierce", type: "Notable", name: "Gouge", effect: "15% increased damage against enemies with Vulnerable." },
    { area: "Pierce", type: "Notable", name: "Lethality", effect: "+25% crit damage." },
    { area: "Pierce", type: "Notable", name: "Pinpoint", effect: "+10% increased crit chance." },
    { area: "Pierce", type: "Notable", name: "Rending Blow", effect: "Your critical hits put Vulnerable on the target for 1 turn." },
    { area: "Shadow", type: "Keystone", name: "Pact of Darkness", effect: "You deal 25% more shadow damage. You take 20% more damage from all sources." },
    { area: "Shadow", type: "Notable", name: "Dusk", effect: "8% increased shadow damage. 10% increased damage vs Curse." },
    { area: "Shadow", type: "Notable", name: "Hexcraft", effect: "Curse from you lasts 1 turn longer." },
    { area: "Shadow", type: "Notable", name: "Soul Siphon", effect: "Each time an enemy with your Curse goes down, you heal for 10% max HP." },
    { area: "Shadow", type: "Notable", name: "Stalk", effect: "Hidden from you lasts 1 turn longer. 15% increased damage while Hidden." },
    { area: "Shadow", type: "Notable", name: "Umbral Edge", effect: "Your hits while Hidden put Curse on the target for 2 turns." },
    { area: "Shieldwork", type: "Keystone", name: "Fortress", effect: "You take 20% less damage while you have a Shield. You cannot dodge." },
    { area: "Shieldwork", type: "Notable", name: "Bastion", effect: "+8% block chance. Blocked hits give 12 Shield." },
    { area: "Shieldwork", type: "Notable", name: "Iron Wall", effect: "Fortify from you lasts 1 turn longer. +15 Armor." },
    { area: "Shieldwork", type: "Notable", name: "Phalanx", effect: "+6% block chance. Allies with Guarded from you take 10% less damage." },
    { area: "Shieldwork", type: "Notable", name: "Riposte", effect: "When you block, you get 1 Counter." },
    { area: "Storm", type: "Keystone", name: "Overcharge", effect: "Each time you put Shock on an enemy, you get 1 Shock. +25% increased damage while you have Shock." },
    { area: "Storm", type: "Notable", name: "Conductivity", effect: "Shock from you spreads to another enemy at 5 stacks." },
    { area: "Storm", type: "Notable", name: "Grounding", effect: "10% increased damage vs Shock. +10% crit chance vs Shock." },
    { area: "Storm", type: "Notable", name: "Static Field", effect: "Enemies hitting you in melee get 1 Shock." },
    { area: "Storm", type: "Notable", name: "Volt Surge", effect: "Your critical hits put 1 Shock on the target." },
    { area: "Sun", type: "Keystone", name: "Solar Flare", effect: "Your critical hits put 2 Burn and Blind 1t on the target. -15% crit damage." },
    { area: "Sun", type: "Notable", name: "Daybreak", effect: "At start of fight, every enemy gets Blind for 1 turn." },
    { area: "Sun", type: "Notable", name: "Sunfire", effect: "+8% fire damage and +8% holy damage." },
    { area: "Venom", type: "Keystone", name: "Plagueheart", effect: "Poison from you deals 50% more damage. You take 15% more damage while an enemy is Poisoned." },
    { area: "Venom", type: "Notable", name: "Blight", effect: "10% increased damage vs Poison. Poison cap raised to 12." },
    { area: "Venom", type: "Notable", name: "Catalyst", effect: "Each time you put Poison on an enemy, that enemy gets 1 extra Poison." },
    { area: "Venom", type: "Notable", name: "Fester", effect: "Poison from you deals 20% more damage." },
    { area: "Venom", type: "Notable", name: "Noxious", effect: "Enemies with your Poison deal 10% less damage." },
    // Small Nodes (Catalogued archetypes)
    { area: "Arcane", type: "Small", name: "Arcane Node (+Magic / +Energy)", effect: "+4 Magic or +2% Energy chance" },
    { area: "Blood", type: "Small", name: "Blood Node (+Strength / +Bleed)", effect: "+4 Strength or +4% Status power" },
    { area: "Ember", type: "Small", name: "Ember Node (+Fire / +Magic)", effect: "+4% Fire damage or +4 Magic" },
    { area: "Frost", type: "Small", name: "Frost Node (+Status / +Ward)", effect: "+4% Status power or +3 Ward" },
    { area: "Gale", type: "Small", name: "Gale Node (+Agility / +Dodge)", effect: "+4 Agility or +2% Dodge" },
    { area: "Holy", type: "Small", name: "Holy Node (+Holy / +Healing)", effect: "+4% Holy damage or +4% Healing done" },
    { area: "Pierce", type: "Small", name: "Pierce Node (+Crit Chance / +Crit Dmg)", effect: "+4% Increased crit chance or +6% Crit damage" },
    { area: "Shadow", type: "Small", name: "Shadow Node (+Shadow / +Magic)", effect: "+4% Shadow damage or +4 Magic" },
    { area: "Shieldwork", type: "Small", name: "Shieldwork Node (+Armor / +Block)", effect: "+4 Armor or +2% Block chance" },
    { area: "Storm", type: "Small", name: "Storm Node (+Agility / +Crit)", effect: "+4 Agility or +4% Increased crit chance" },
    { area: "Sun", type: "Small", name: "Sun Node (+Fire & Holy / +Spirit)", effect: "+3% Fire/Holy damage or +4 Spirit" },
    { area: "Venom", type: "Small", name: "Venom Node (+Status / +Agility)", effect: "+4% Status power or +4 Agility" },
    { area: "Life", type: "Small", name: "Life Node (+Max HP)", effect: "+8 Max HP" }
  ],

  mechanics: {
    reactions: [
      { name: "Melt", trigger: "Fire hit on Chill or Freeze", effect: "Deals +30% MORE damage. Ends Chill and Freeze. (Astren Robe: +40%)" },
      { name: "Shatter", trigger: "Physical hit on Freeze", effect: "Deals +40% MORE damage. Ends Freeze. (Rimefang: +25%, Huntmaster's Coat: +40%)" },
      { name: "Flashfire", trigger: "Fire hit on Poison", effect: "Deals +10% MORE damage + 3 fire dmg per Poison stack. Ends Poison. (Ember Reliquary: +40%)" },
      { name: "Superconduct", trigger: "Shock hit on Chill/Freeze (or Chill hit on Shock)", effect: "Consumes Shock & Chill/Freeze -> deals 4 dmg per stack removed + inflicts Sunder 2t." },
      { name: "Rupture", trigger: "Physical hit on Bleed at 8+ stacks", effect: "Deals +30% MORE damage + 3 dmg per Bleed stack. Ends Bleed. (Patch 30 Nov updated values)" },
      { name: "Wither", trigger: "Shadow hit on Poison", effect: "Deals +25% MORE damage and spreads 2 Poison to every other enemy." },
      { name: "Purify", trigger: "Holy hit on Curse", effect: "Deals +35% MORE damage, ends Curse, and heals the lowest % HP ally for 8% of their max HP." },
      { name: "Unguarded", trigger: "Physical hit on Blind", effect: "Deals +25% MORE damage and removes all Shield from the target. (Huntmaster's Hood: +30%)" }
    ],
    statuses: [
      { category: "DoT", name: "Bleed", desc: "Takes 3 physical damage per stack at start of turn (reduced by Armor). Drops 1 stack. Cap: 10." },
      { category: "DoT", name: "Burn", desc: "Takes 4 fire damage per stack at start of turn (reduced by Ward). Drops 1 stack. Cap: 10." },
      { category: "DoT", name: "Poison", desc: "Takes 3 nature damage per stack at start of turn (reduced by Ward), healing received -30%. Drops 1 stack. Cap: 10." },
      { category: "Stacking", name: "Chill", desc: "Takes +3% MORE damage per stack; deals 3% LESS per stack. At 5 stacks: Freeze 1t & Chill clears." },
      { category: "Stacking", name: "Shock", desc: "Crit chance against target +4% per stack; target crit chance -4% per stack. Cap: 5." },
      { category: "Stacking", name: "Daze", desc: "At 5 stacks: Stun for 1 turn and Daze clears." },
      { category: "Control", name: "Freeze / Stun / Asleep / Stilled", desc: "Loses turn (Stilled: no Energy/CDs). Asleep wakes on non-DoT hit (+50% dmg on waking hit)." },
      { category: "Control", name: "Taunted / Silence / Fear / Mocked", desc: "Taunted: Attack taunter only. Silence: Attack/Focus only. Fear: cannot use offensive skills. Mocked: 30% chance single-target hit misses & hits self." },
      { category: "Debuff", name: "Vulnerable / Sunder / Weak / Curse / Blind / Marked", desc: "Vulnerable: +25% dmg taken. Sunder: half Armor. Weak: -25% dmg. Curse: half Ward & -50% healing. Blind: 35% miss. Marked: +15% dmg taken, cannot hide." },
      { category: "Buff", name: "Fortify / Haste / Keen / Inspire / Regen / Hidden / Lucky / Steady", desc: "Fortify: -25% dmg taken. Haste: +1 Energy/turn. Keen: +25% crit. Inspire: +20% dmg/heal. Regen: +8% max HP/turn. Hidden: untargetable. Lucky: 2x crit & Energy rolls." }
    ],
    patchNotes: [
      "30 Nov 2026: Scaling Gems (Strength, Agility, Magic, Spirit) now fit up to 2 skills PLUS the Ultra skill.",
      "30 Nov 2026: Build Up gem cap raised to 200% Power (+10% per turn held at full Energy).",
      "30 Nov 2026: Rupture updated to +30% MORE damage + 3 damage per Bleed stack (at 8+ Bleed).",
      "30 Nov 2026: Magic Shield updated (Magic grants +0.3 Ward + 1 starting Shield per point; Spirit grants +1% Status power, +0.25% Energy chance, +1 max Energy per 20).",
      "30 Nov 2026: Osiran's Return now triggers fight-start effects upon reviving.",
      "28 Nov 2026: Shesmet (Sekmar) updated to 75% crit chance on Attack against Burned targets.",
      "Codes: Release! (active). Reroll pity: 25 for Legendary+, 175 for Mythic."
    ]
  }
};
