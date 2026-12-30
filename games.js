// Game Data

const games = [
  {
    // 1
    title: "Rollercoaster Tycoon",
    images: [
      [
        "images/3dv2x7/11jahebr.png",
        "images/3dv2x7/12bagege.png",
        "images/3dv2x7/13bateta.png",
        "images/3dv2x7/10jsjene.jpg",
      ],
      [
        "images/3dv2x7/21hsyage.png",
        "images/3dv2x7/22nageew.png",
        "images/3dv2x7/23yagetr.png",
        "images/3dv2x7/20osjrne.png",
      ],
      [
        "images/3dv2x7/31nahayr.png",
        "images/3dv2x7/32nayrhe.png",
        "images/3dv2x7/33yryaww.png",
        "images/3dv2x7/30laoejj.png",
      ],
    ],
    review:
      "You can follow their thoughts and spending, and even lift them up and move them to new locations! I tend to punish angry **** by making a pit in the middle of a lake with the superb landscaper tool, and dropping them in.",
  },
  {
    // 2
    title: "Super Mario 64",
    images: [
      [
        "images/3f4fas/11jakelg.png",
        "images/3f4fas/12lajtnr.png",
        "images/3f4fas/13loaaye.png",
        "images/3f4fas/10ksjene.jpg",
      ],
      [
        "images/3f4fas/21manehr.png",
        "images/3f4fas/22janema.png",
        "images/3f4fas/23usheja.png",
        "images/3f4fas/20hhahab.webp",
      ],
      [
        "images/3f4fas/31naheay.png",
        "images/3f4fas/32yahrye.png",
        "images/3f4fas/33kiayea.png",
        "images/3f4fas/30henenn.webp",
      ],
    ],
    review:
      "The game lets you explore vast, open areas filled with secrets, moving through a wide set of acrobatic techniques that reward curiosity. Certain parts of the world are even hidden behind unusual camera angles and bursts of light that lead to unexpected environments.",
  },
  {
    // 3
    title: "Red Dead Redemption",
    images: [
      [
        "images/3f6hss/11kayeha.png",
        "images/3f6hss/12laooea.png",
        "images/3f6hss/13oaoagg.png",
        "images/3f6hss/10nrnrbb.jpg",
      ],
      [
        "images/3f6hss/21ooayee.png",
        "images/3f6hss/22iairra.png",
        "images/3f6hss/23oayega.png",
        "images/3f6hss/20llboto.jpg",
      ],
      [
        "images/3f6hss/31iakane.png",
        "images/3f6hss/32lloeuu.png",
        "images/3f6hss/33nayeyy.png",
        "images/3f6hss/30wqqiajs.jpg",
      ],
    ],
    review:
      "Fame is tracked alongside, yet independently from, your honor. Whether you act as a hero or a villain, people start to recognize you—and while a bad reputation makes locals keep their distance, being a public figure also turns you into a target for ambitious rivals looking to make a name for themselves in ****.",
  },
  {
    // 4
    title: "Hades",
    images: [
      [
        "images/3f63x7/11iahryr.png",
        "images/3f63x7/12jaurye.png",
        "images/3f63x7/13iayetr.png",
        "images/3f63x7/10ndnvvv.jpg",
      ],
      [
        "images/3f63x7/21iakyra.png",
        "images/3f63x7/22kaieea.png",
        "images/3f63x7/23oaueha.png",
        "images/3f63x7/20rtdgwb.jpg",
      ],
      [
        "images/3f63x7/31kaueye.png",
        "images/3f63x7/32kaorut.png",
        "images/3f63x7/33llajrn.png",
        "images/3f63x7/30abbeys.jpg",
      ],
    ],
    review:
      "What sets **** apart isn't just its fast, layered combat or the endless variety of upgrades you can chain together. Instead, it turns repeated failures into the heart of the storytelling—letting you have hundreds of conversations with family, roommates, and rivals back home, where every small moment makes you want to try just one more run.",
  },
  {
    // 5
    title: "Journey",
    images: [
      [
        "images/3fm2x7/11iayehe.png",
        "images/3fm2x7/12nagged.png",
        "images/3fm2x7/13nansas.png",
        "images/3fm2x7/10ofpaan.jpg",
      ],
      [
        "images/3fm2x7/21uayega.png",
        "images/3fm2x7/22nnuurr.png",
        "images/3fm2x7/23oaueya.png",
        "images/3fm2x7/20btuaje.jpg",
      ],
      [
        "images/3fm2x7/31laoaii.png",
        "images/3fm2x7/32oauate.png",
        "images/3fm2x7/33uutths.png",
        "images/3fm2x7/30yyrrbb.jpg",
      ],
    ],
    review:
      "You make use of only two buttons. By pressing one, you leap into the air and soar, an ability limited by the length of the **** that trails behind you. By pressing the other, you cry out to whatever or whomever might heed your call—whether that's flocks of ribbons or another lone traveler you happen to meet along the way.",
  },
  {
    // 6
    title: "Dead Space",
    images: [
      [
        "images/3fm4f7/11oyateg.png",
        "images/3fm4f7/12kaioyt.png",
        "images/3fm4f7/13lorefa.png",
        "images/3fm4f7/10gegvcb.jpg",
      ],
      [
        "images/3fm4f7/21kayhee.png",
        "images/3fm4f7/22eadwda.png",
        "images/3fm4f7/23htywhe.png",
        "images/3fm4f7/20aveydh.jpg",
      ],
      [
        "images/3fm4f7/31jjrhew.png",
        "images/3fm4f7/32iiaheg.png",
        "images/3fm4f7/33kaieya.png",
        "images/3fm4f7/30ieikrn.jpg",
      ],
    ],
    review:
      "One of the first things to notice in **** is that it features a complete lack of a traditional heads-up display; instead, pertinent information is integrated directly into your suit. Menus are holographically projected ahead of you in real time, producing a sense of urgency as you remain vulnerable to attack.",
  },
  {
    // 7
    title: "Chrono Trigger",
    images: [
      [
        "images/3fmggd/11iuayea.png",
        "images/3fmggd/12layega.png",
        "images/3fmggd/13lairhe.png",
        "images/3fmggd/10yfyses.webp",
      ],
      [
        "images/3fmggd/21laieya.png",
        "images/3fmggd/22iaoeha.png",
        "images/3fmggd/23kairrye.png",
        "images/3fmggd/20brnsee.webp",
      ],
      [
        "images/3fmggd/31kaased.png",
        "images/3fmggd/32hayehs.png",
        "images/3fmggd/33hhttff.png",
        "images/3fmggd/30avetdf.webp",
      ],
    ],
    review:
      "To this day, **** is a fairly nonstandard role-playing experience. Its combat system allows your three party members to attack separately or combine their skills into double or triple techniques—and because enemies visibly wander the dungeons rather than appearing randomly, you can even skip most fights if you choose. Every decision you make can also have lasting, unexpected consequences down the line.",
  },
  {
    // 8
    title: "Castlevania",
    images: [
      [
        "images/3fw2x7/11iayeta.png",
        "images/3fw2x7/12jyueha.png",
        "images/3fw2x7/13oiayes.png",
        "images/3fw2x7/10xsfaee.webp",
      ],
      [
        "images/3fw2x7/21jaueya.png",
        "images/3fw2x7/22bbateq.png",
        "images/3fw2x7/23oiuqtw.png",
        "images/3fw2x7/20sbebbe.webp",
      ],
      [
        "images/3fw2x7/31kiaoel.png",
        "images/3fw2x7/32oaieha.png",
        "images/3fw2x7/33iannfa.png",
        "images/3fw2x7/30hrggww.webp",
      ],
    ],
    review:
      "Some of the enemy patterns are difficult to avoid, especially when you're trying to fight two or three creatures at a time while simultaneously hopping between precarious platforms. It gets even more ridiculous later in **** because you're able to take only three or four hits before dying, and health-replenishing items are rare. A slight consolation is the fact that you have infinite continues, so you can keep trying until you memorize every movement.",
  },
  {
    // 9
    title: "Bloodborne",
    images: [
      [
        "images/3km2x7/11janbmh.png",
        "images/3km2x7/12nnbnsa.png",
        "images/3km2x7/13kkmnas.png",
        "images/3km2x7/10henrnt.jpg",
      ],
      [
        "images/3km2x7/21laorre.png",
        "images/3km2x7/22mnabea.png",
        "images/3km2x7/23poeaea.png",
        "images/3km2x7/20iriikt.jpg",
      ],
      [
        "images/3km2x7/31ooaeda.png",
        "images/3km2x7/32kkieya.png",
        "images/3km2x7/33iiffhh.png",
        "images/3km2x7/30ntqqws.jpg",
      ],
    ],
    review:
      "Should you take damage, you have a limited time to gain some of that lost vitality by landing hits of your own. This system complements not just your own mobility, but that of your enemies. You see, your foes are just as agile—even the hulking gluttons in ****'s boss battles. Circle-strafing can no longer be your default strategy when a massive colossus proves more limber than you.",
  },
  {
    // 10
    title: "The Legend of Zelda: Twilight Princess",
    images: [
      [
        "images/5hs2x7/11nnbbya.png",
        "images/5hs2x7/12moayye.png",
        "images/5hs2x7/13abenah.png",
        "images/5hs2x7/10hdbeas.jpg",
      ],
      [
        "images/5hs2x7/21koaena.png",
        "images/5hs2x7/22oaieed.png",
        "images/5hs2x7/23laoeha.png",
        "images/5hs2x7/20hdbane.jpg",
      ],
      [
        "images/5hs2x7/31llaore.png",
        "images/5hs2x7/32laoeya.png",
        "images/5hs2x7/33oauuea.png",
        "images/5hs2x7/30ntmahe.jpg",
      ],
    ],
    review:
      "You'll push blocks, you'll move cannonballs from room to room in hopes of finding a cannon and clearing a path, you'll fire arrows at targets that cause blocks to move—it's all pretty standard if you've been keeping up with the **** series, but the formula still works quite well. However, none of the puzzles are especially fiendish, which means that you might catch yourself feeling a little foolish when you finally realize that the solution was staring you in the face the entire time.",
  },
  {
    // 11
    title: "Path of Exile 2",
    images: [
      [
        "images/22m2x7/11kaiead.png",
        "images/22m2x7/12nauega.png",
        "images/22m2x7/13kkaiey.png",
        "images/22m2x7/10vdbens.webp",
      ],
      [
        "images/22m2x7/21oaheua.png",
        "images/22m2x7/22oalepf.png",
        "images/22m2x7/23kkirua.png",
        "images/22m2x7/20snebtt.jpg",
      ],
      [
        "images/22m2x7/31laorra.png",
        "images/22m2x7/32hhauea.png",
        "images/22m2x7/33kiryea.png",
        "images/22m2x7/30dnrmag.jpg",
      ],
    ],
    review:
      "**** punctuates an adventure of randomized monsters and loot with setpieces that rival those of a FromSoftware game. None of it would work if the world didn't operate on a similar ruleset: dodge-rolling and tactical decision-making are just as important as powerful gear. This is an action RPG where most of the time you're the ant trying desperately not to be squashed.",
  },
  {
    // 12
    title: "Marvel Rivals",
    images: [
      [
        "images/31ddx7/11kaotye.png",
        "images/31ddx7/12laurrd.png",
        "images/31ddx7/13mmyjyt.png",
        "images/31ddx7/10bename.jpg",
      ],
      [
        "images/31ddx7/21oajjeb.png",
        "images/31ddx7/22oityyt.png",
        "images/31ddx7/23nntmae.png",
        "images/31ddx7/20beaahe.jpg",
      ],
      [
        "images/31ddx7/31kkamea.png",
        "images/31ddx7/32haffes.png",
        "images/31ddx7/33nncxss.png",
        "images/31ddx7/30gehrbt.jpg",
      ],
    ],
    review:
      "The third-person gameplay feels precise and responsive, with abilities and projectiles behaving exactly how you want them to and being satisfying because of this. Abilities feel like they are constantly available to use, without resulting in full on ability spam, letting you feel like you are doing something engaging beyond just shooting at your opponents. With 12 players frequently fighting each other, the screen can get busy, but **** maintains a level of clarity that is necessary.",
  },
  {
    // 13
    title: "Celeste",
    images: [
      [
        "images/33m2x7/11ohageb.png",
        "images/33m2x7/12bbvvyt.png",
        "images/33m2x7/13mmoxxa.png",
        "images/33m2x7/10vveqwq.jpg",
      ],
      [
        "images/33m2x7/21mandda.png",
        "images/33m2x7/22nabeed.png",
        "images/33m2x7/23nzzsas.png",
        "images/33m2x7/20ltweye.jpg",
      ],
      [
        "images/33m2x7/31iidass.png",
        "images/33m2x7/32ssdvvt.png",
        "images/33m2x7/33ooqwas.png",
        "images/33m2x7/30uyhrhr.jpg",
      ],
    ],
    review:
      "It starts off as a slow, traditional platformer, but as new mechanics are added and as your own skills develop, it becomes an intricate, breakneck dance. I died 975 times, but none of those casualties felt unfair, and almost every one taught me something new. Even though **** doesn't introduce any mechanics that haven't been seen in other games, its platforming is wonderfully refined and inventive.",
  },
  {
    // 14
    title: "Deus Ex",
    images: [
      [
        "images/98m2x7/11hanree.png",
        "images/98m2x7/12nnages.png",
        "images/98m2x7/13ccsfes.png",
        "images/98m2x7/10ututht.jpg",
      ],
      [
        "images/98m2x7/21osgeda.png",
        "images/98m2x7/22bayeds.png",
        "images/98m2x7/23bayrds.png",
        "images/98m2x7/20fgrarw.jpg",
      ],
      [
        "images/98m2x7/31iayess.png",
        "images/98m2x7/32oaeyrr.png",
        "images/98m2x7/33oayyth.png",
        "images/98m2x7/30gtfbre.jpg",
      ],
    ],
    review:
      "There's usually a direct approach, in which you must kill or incapacitate a great number of enemy gunmen along the way. But most every entrance in **** also has a back door, and you'll avoid having to use up your ammunition if you find it. Most of the characters you meet will even behave differently toward you in later sequences depending on their first impressions.",
  },
  {
    // 15
    title: "Age of Empires",
    images: [
      [
        "images/366hx7/11kkabes.png",
        "images/366hx7/12ategee.png",
        "images/366hx7/13uatess.png",
        "images/366hx7/10newqas.png",
      ],
      [
        "images/366hx7/21hayeaa.png",
        "images/366hx7/22yyrtad.png",
        "images/366hx7/23oayeta.png",
        "images/366hx7/20dshabe.png",
      ],
      [
        "images/366hx7/31nagets.png",
        "images/366hx7/32nntyes.png",
        "images/366hx7/33oturre.png",
        "images/366hx7/30ntmaaa.png",
      ],
    ],
    review:
      "Path-finding is appallingly botched, with units easily getting lost or stuck. Military units will stand idly by while someone a millimeter away is hacked to pieces. They respond not at all to enemy incursion in a village and wander aimlessly in the midst of battle.",
  },
  {
    // 16
    title: "Perfect Dark",
    images: [
      [
        "images/767jdx7/11kauedd.png",
        "images/767jdx7/12uuayed.png",
        "images/767jdx7/13uayass.png",
        "images/767jdx7/10sbener.jpg",
      ],
      [
        "images/767jdx7/21iaurrd.png",
        "images/767jdx7/22uayyrd.png",
        "images/767jdx7/23oawrss.png",
        "images/767jdx7/20myoaia.jpg",
      ],
      [
        "images/767jdx7/31ttdfes.png",
        "images/767jdx7/32uugred.png",
        "images/767jdx7/33arreda.png",
        "images/767jdx7/30gyehaa.jpg",
      ],
    ],
    review:
      "You'll notice your foes working together to attempt to cover one another. Or duck around a corner for cover. Or wait for you to come back into a room instead of obediently chasing after you. Or run for the gun of a fallen comrade after you've shot the weapon from his grasp, which is another new ability that you have, in addition to grabbing away an enemy's firearm if you're close enough.",
  },
  {
    // 17
    title: "Half-Life 2",
    images: [
      [
        "images/3552x7/11jajeed.png",
        "images/3552x7/12iiahed.png",
        "images/3552x7/13ggaebd.png",
        "images/3552x7/10oelaye.jpg",
      ],
      [
        "images/3552x7/21jjahed.png",
        "images/3552x7/22ffegds.png",
        "images/3552x7/23hhrysa.png",
        "images/3552x7/20ueuwah.jpg",
      ],
      [
        "images/3552x7/31yydges.png",
        "images/3552x7/32yyated.png",
        "images/3552x7/33hhdbes.png",
        "images/3552x7/30yryage.jpg",
      ],
    ],
    review:
      "Thanks to the new physics engine, the **** has all sorts of applications in and out of combat, and you'll spend a lot of time tinkering around with it. It's just as useful for picking up and hurling a grenade back at an enemy as it is for solving any number of puzzles in the game.",
  },
  {
    // 18
    title: "Gran Turismo",
    images: [
      [
        "images/k8f3x6/11ufteed.png",
        "images/k8f3x6/12nnrhes.png",
        "images/k8f3x6/13nyuuds.png",
        "images/k8f3x6/10ieyrga.jpg",
      ],
      [
        "images/k8f3x6/21oohebd.png",
        "images/k8f3x6/22ncajea.png",
        "images/k8f3x6/23nnagew.png",
        "images/k8f3x6/20nrmaye.jpg",
      ],
      [
        "images/k8f3x6/31jauuds.png",
        "images/k8f3x6/32bbavsa.png",
        "images/k8f3x6/33hhgefs.png",
        "images/k8f3x6/30bbetae.jpg",
      ],
    ],
    review:
      "Before you can enter a given circuit, you must obtain certification in the form of a ****. If you don't pass, you can't race. These tests can be very, very difficult, so much so, in fact, that some players might quit the game in frustration.",
  },
  {
    // 19
    title: "LittleBigPlanet",
    images: [
      [
        "images/k8m2x7/11btyeds.png",
        "images/k8m2x7/12uurgas.png",
        "images/k8m2x7/13urhage.png",
        "images/k8m2x7/10vvcadw.png",
      ],
      [
        "images/k8m2x7/21hegebd.png",
        "images/k8m2x7/22banemd.png",
        "images/k8m2x7/23nntnad.png",
        "images/k8m2x7/20vetage.jpg",
      ],
      [
        "images/k8m2x7/31yytfsa.png",
        "images/k8m2x7/32tagedd.png",
        "images/k8m2x7/33nrgahe.png",
        "images/k8m2x7/30ktlaye.png",
      ],
    ],
    review:
      "Although the character customisation may be in-depth, the platforming itself is not. There are only two action buttons: one to jump, and one to grab hold of swings and move objects. What makes **** unique is that it frequently goes way beyond platforming into something else entirely, seemingly for no other reason than to satisfy the designer's rampant imagination.",
  },
  {
    // 20
    title: "Halo 3",
    images: [
      [
        "images/k8m23c/11hneans.png",
        "images/k8m23c/12nnryah.png",
        "images/k8m23c/13hhrysa.png",
        "images/k8m23c/10dbwdwa.png",
      ],
      [
        "images/k8m23c/21hhensa.png",
        "images/k8m23c/22uahegd.png",
        "images/k8m23c/23iyfgae.png",
        "images/k8m23c/20nemajt.png",
      ],
      [
        "images/k8m23c/31ufttrs.png",
        "images/k8m23c/32bbaged.png",
        "images/k8m23c/33trggwq.png",
        "images/k8m23c/30ebayts.jpg",
      ],
    ],
    review:
      "The concept of 'equipment' is new to the series. These deployable special items have a variety of effects. The most obvious example is the ****: you—and your enemies—can walk through it, but bullets and explosions bounce right off. It's especially entertaining when your foes use it, given that you can just walk right in and bash them with the butt of your gun.",
  },
];
