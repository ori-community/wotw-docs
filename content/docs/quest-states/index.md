---
title: Quest States
---

Will of the Wisps implements quests using integer [UberStates](/docs/seedlang#uberstates).

Those quest states begin at 0 ("not started") and increment with every step you complete.

## The Missing Key

- Vanilla name: `npcsStateGroup.marshKeystoneQuest`
- Identifier: `48248|51645`

### Steps {#the-missing-key-steps}

#### `🠖 1` {#the-missing-key-step-1}

##### Alias

`Marsh.MissingKey.Started`

##### Prerequisites

- Talk to Tokk in the cave

#### `🠖 2` {#the-missing-key-step-2}

##### Alias

`Marsh.MissingKey.KeystoneCollected`

##### Quest Objective

Find the Keystone

##### Prerequisites

- Previous step: `npcsStateGroup.marshKeystoneQuest == 1`
- Keystone pickup `Marsh.TokkCave.LeftKS` / `swampStateGroup.swampWalljumpChallengeBKeystoneBCollected`

#### `🠖 3` {#the-missing-key-step-3}

##### Alias

`Marsh.MissingKey.Completed`

##### Quest Objective

Show the keystone to Tokk

##### Prerequisites

- Keystone pickup: `Marsh.TokkCave.LeftKS` / `swampStateGroup.swampWalljumpChallengeBKeystoneBCollected`
- Talk to Tokk

Additionally, when talking to Tokk outside of the cave:

- Previous step: `npcsStateGroup.marshKeystoneQuest == 2`

##### Notes

If you travel through the cave coming from the right, you may want to talk to Tokk as you pass him. This way you can meet the prerequisites to complete the quest at any Tokk without returning to the cave entrance.

## Guardian of the Marsh

- Vanilla name: `questUberStateGroup.findToadQuestUberState`
- Identifier: `14019|48794`

### Steps {#guardian-of-the-marsh-steps}

#### `🠖 1` {#guardian-of-the-marsh-step-1}

##### Prerequisites

- Watch the moki cutscene after Sword tree

#### `🠖 2` {#guardian-of-the-marsh-step-2}

##### Quest Objective

Find Kwolok

##### Prerequisites

<!-- TODO -->

## The Silent Teeth

- Vanilla name: `kwolokGroupDescriptor.cleanseWellspringQuestUberState`
- Identifier: `937|34641`

### Steps {#the-silent-teeth-steps}

#### `🠖 1` {#the-silent-teeth-step-1}

##### Alias

`Hollow.SilentTeeth.Started`

##### Prerequisites

- Find Kwolok in Hollow

##### Notes

This step is set in the same cutscene as `Hollow.Wisp` / `kwoloksCavernThroneRoomGroup.wispRewardPickup` and the corresponding energy and life increase.

#### `🠖 2` {#the-silent-teeth-step-2}

##### Alias

`Wellspring.SilentTeeth.EnterCutscene`

##### Quest Objective

Restart the Mill

##### Prerequisites

- Watch the cutscene in front of Wellspring

#### `🠖 3` {#the-silent-teeth-step-3}

##### Alias

`Wellspring.SilentTeeth.SoSoggy`

##### Quest Objective

Search the Mill

##### Prerequisites

- Finish water escape

<!-- TODO quest notes mention that you need `waterMillStateGroupDescriptor.finishedWatermillEscape` and some scene? which scene? could not reproduce... -->

##### Notes

This step is set in the same cutscene as `waterMillStateGroupDescriptor.finishedWatermillEscape`, which controls whether the water deals damage in vanilla and `waterMillStateGroupDescriptor.watermillEscapeState 🠖 2`, which controls the visuals of some waters in vanilla. `kwolokGroupDescriptor.cleanseWellspringQuestUberState >= 3` itself controls the visuals of some other waters in vanilla. Rando overrides all of these with one `worldEvents.cleanWater` state.

The vanilla implementation for this quest step is very questionable! It performs the following actions during the cutscene:

- set `waterMillStateGroupDescriptor.watermillEscapeState` to 2
- falling cutscene
- set `waterMillStateGroupDescriptor.finishedWatermillEscape` to true
- soggy cutscene
- increment `kwolokGroupDescriptor.cleanseWellspringQuestUberState` by 1
- save
- if `kwolokGroupDescriptor.cleanseWellspringQuestUberState` is 2, set it to 3

As you may imagine, this does not always produce the correct result :origdi:

This is relevant in speedruns where the cutscene in front of Wellspring is skipped, so <code>kwolokGroupDescriptor.<wbr>cleanseWellspringQuestUberState</code> is at 1 at the end of the escape. Moon implemented the last step as a "fix" for this situation, but it happens after saving, so if you die after the escape before having saved again, the quest state gets reset to 2, which leaves some waters visually unclean.

Rando fixes this softlock by ensuring the quest state is never lower than 3 after the escape.

As an aside, if you find a way to enter the escape multiple times, you can finish the quest right there, without going to Hollow :orilol:

#### `🠖 4` {#the-silent-teeth-step-4}

##### Alias

`Hollow.SilentTeeth.Completed`

##### Quest Objective

Return to Kwolok

##### Prerequisites

- Previous step: `kwolokGroupDescriptor.cleanseWellspringQuestUberState == 3`
- Visit Kwolok in Hollow

## Fallen Friend

- Vanilla name: `questUberStateGroup.findKuQuest`
- Identifier: `14019|34504`

### Steps {#fallen-friend-steps}

#### `🠖 1` {#fallen-friend-step-1}

#### `🠖 2` {#fallen-friend-step-2}

#### `🠖 3` {#fallen-friend-step-3}

#### `🠖 4` {#fallen-friend-step-4}

##### Quest Objective

Leave the Silent Woods

## The Will of the Wisps

## The Highest Reach

- Vanilla name: `questUberStateGroup.winterForestWispQuestUberState`
- Identifier: `14019|8973`

### Steps {#the-highest-reach-steps}

#### `🠖 1` {#the-highest-reach-step-1}

#### `🠖 2` {#the-highest-reach-step-2}

##### Quest Objective

Find the Memory of the Forest

#### `🠖 3` {#the-highest-reach-step-3}

## Lost in Paradise

- Vanilla name: `questUberStateGroup.lagoonWispQuestUberState`
- Identifier: `14019|35087`

### Steps {#lost-in-paradise-steps}

#### `🠖 1` {#lost-in-paradise-step-1}

#### `🠖 3` {#lost-in-paradise-step-3}

##### Quest Objective

Find the Strength of the Forest

## Breaking the Mould

- Vanilla name: `questUberStateGroup.mouldwoodDepthsWispQuestUberState`
- Identifier: `14019|45931`

### Steps {#breaking-the-mould-steps}

#### `🠖 1` {#breaking-the-mould-step-1}

#### `🠖 3` {#breaking-the-mould-step-3}

##### Quest Objective

Find the Eyes of the Forest

## Beneath Shifting Sands

- Vanilla name: `questUberStateGroup.desertWispQuestUberState`
- Identifier: `14019|35399`

### Steps {#beneath-shifting-sands-steps}

#### `🠖 1` {#beneath-shifting-sands-step-1}

#### `🠖 3` {#beneath-shifting-sands-step-3}

##### Quest Objective

Find the Heart of the Forest

## A Little Braver

- Vanilla name: `questUberStateGroup.braveMokiQuest`
- Identifier: `14019|15983`

### Steps {#a-little-braver-steps}

#### `🠖 1` {#a-little-braver-step-1}

##### Alias

`Marsh.LittleBraver.Started`

##### Prerequisites

- Talk to Mokk the Brave in Howl's Den. Mokk only spawns after defeating Howl: `Marsh.HowlDefeated` / `swampStateGroup.nightCrawlerDefeated`

#### `🠖 2` {#a-little-braver-step-2}

##### Alias

`Marsh.LittleBraver.FangCollected`

##### Quest Objective

Find a Howl fang near where you fought Howl.

##### Prerequisites

- Previous step: `Marsh.LittleBraver.Started` / `questUberStateGroup.braveMokiQuest == 1`
- Pick up Howl's Fang: `Marsh.LittleBraver.Fang` / `questUberStateGroup.braveMokiItemCollected`

#### `🠖 3` {#a-little-braver-step-3}

##### Alias

`Marsh.LittleBraver.Completed`

##### Quest Objective

Give the Howl fang to Mokk the Brave.

##### Prerequisites

Either of:
- Previous step: `Marsh.LittleBraver.FangCollected` / `questUberStateGroup.braveMokiQuest == 2`
- Pick up Howl's Fang: `Marsh.LittleBraver.Fang` / `questUberStateGroup.braveMokiItemCollected`

##### Notes

The intended way to complete this quest is by following the steps in order. Initially, picking up `Marsh.LittleBraver.Fang` before talking to Mokk probably resulted in a softlock, so Moon introduced a check to allow completing the quest with the Fang alone.

## Into the Burrows

- Vanilla name: `npcsStateGroup.inkwaterWellQuest`
- Identifier: `48248|18458`

### Steps {#into-the-burrows-steps}

#### `🠖 1` {#into-the-burrows-step-1}

##### Prerequisites

- Talk to Tokk next to the bell puzzle above Burrows

#### `🠖 2` {#into-the-burrows-step-2}

##### Quest Objective

Find the artifact in the Midnight Burrows.

##### Prerequisites

- Bell puzzle solved: `Marsh.Bells.BurrowsOpen` / `howlsOriginGroup.bellPuzzleSolved`

#### `🠖 3` {#into-the-burrows-step-3}

##### Alias

`Burrows.IntoBurrows.TabletCollected`

##### Quest Objective

Find the artifact in the Midnight Burrows.

##### Prerequisites

- Mysterious tablet pickup: `Burrows.IntoBurrows.Tablet` / `questUberstateGroup.howlsOriginTreasureCollected`

#### `🠖 4` {#into-the-burrows-step-4}

##### Alias

`Marsh.IntoBurrows.Completed`

##### Quest Objective

Return the artifact to Tokk.

##### Prerequisites

- Previous step: `Burrows.IntoBurrows.TabletCollected` / `npcsStateGroup.inkwaterWellQuest == 3`
- Talk to Tokk next to the bell puzzle above Burrows

## The Lost Compass

- Vanilla name: `questUberStateGroup.lostCompassQuest`
- Identifier: `14019|20667`

### Steps {#the-lost-compass-steps}

#### `🠖 1` {#the-lost-compass-step-1}

##### Prerequisites

- Talk to Tokk outside the 2nd Wellspring door

#### `🠖 2` {#the-lost-compass-step-2}

##### Quest Objective

Find Tokk's compass.

##### Prerequisites

- Obtain the Compass Needle: `Wellspring.LostCompass.Needle` / `wellspringGroupDescriptor.questItemCompass`

##### Notes

Obtaining `Wellspring.LostCompass.Needle` also moves Tokk to the final quest location.

#### `🠖 3` {#the-lost-compass-step-3}

##### Alias

`Wellspring.LostCompass.Completed`

##### Quest Objective

Return the iron needle to Tokk.

##### Prerequisites

- Previous step: `wellspringGroupDescriptor.questItemCompass == 2`

##### Notes

(Snippet only) If the quest has been progressed to step 2 but `Wellspring.LostCompass.Needle` is removed, players can still complete the quest outside the 2nd Wellspring door. Similarly, if `Wellspring.LostCompass.Needle` is in the player's possession but the quest is still at step 0 or 1, players are softlocked out of the quest reward.

## Into the Darkness

- Vanilla name: `questUberStateGroup.darkCaveQuest`
- Identifier: `14019|33776`

### Steps {#into-the-darkness-steps}

#### `🠖 1` {#into-the-darkness-step-1}

##### Alias

`Glades.IntoDarkness.Started`

##### Prerequisites

- Talk to the moki next to the collapsed cave in Glades

#### `🠖 2` {#into-the-darkness-step-2}

##### Alias

`Glades.IntoDarkness.AcornCollected`

##### Quest Objective

Find a way into the cave to retrieve the Moki's keepsake.

##### Prerequisites

- Obtain the Acorn: `Glades.IntoDarkness.Acorn` / `questUberStateGroup.darkCaveQuestItemCollected`

#### `🠖 3` {#into-the-darkness-step-3}

##### Alias

`Glades.IntoDarkness.Completed`

##### Quest Objective

Return the acorn to the Moki.

##### Prerequisites

- Previous step: `Glades.IntoDarkness.AcornCollected` / `questUberStateGroup.darkCaveQuest == 2`

## Family Reunion

- Vanilla name: `questUberStateGroup.familyReunionQuest`
- Identifier: `14019|27804`

### Steps {#family-reunion-steps}

#### `🠖 1` {#family-reunion-step-1}

##### Alias

`Glades.FamilyReunion.Started`

##### Prerequisites

- Talk to the father Moki in Glades

##### Notes

Talking to the father Moki also unlocks the "Dwelling Repairs" project in Grom's shop.

#### `🠖 2` {#family-reunion-step-2}

##### Alias

`Glades.FamilyReunion.Key`

##### Quest Objective

Talk to Grom about building a home.

##### Prerequisites

- Build the first huts in Glades: `Glades.Buildings.DwellingRepairs` / `gladesProjects.dwellingRepairs`

#### `🠖 3` {#family-reunion-step-3}

##### Alias

`Woods.FamilyReunion.DollCollected`

##### Quest Objective

Find the Moki family near the Silent Woods.

##### Prerequisites

- Pick up the Doll inside the Silent Woods hut: `Woods.FamilyReunion.Doll` / `questUberStateGroup.familyReunionItemCollected`

##### Notes

The Voice of the Forest has a small dialog when entering the hut for the first time: `_petrifiedForestGroup.wispCutscenePlayed`

If the state `modifications.canOpenMokiFatherHutStateActive` is true, there is a rando-specific state that controls whether the Silent Woods hut can be opened from the outside: `Woods.MokiHut.CanOpen` / `modifications.canOpenMokiFatherHut`. Otherwise, the vanilla behavior is to always allow opening it after receiving `Glades.FamilyReunion.Key`. The door itself is controlled by `Woods.MokiHut.Open` / `_petrifiedForestGroup.hutDoorUnlocked`

There is a fix implemented in the `seed_core.wotws` snippet for compatibility with the entrance randomizer. Without this fix, players would be able to obtain `Woods.FamilyReunion.Doll` before starting the quest, skipping previous steps. This is undesireable because it would lock players out of the pickup associated to `Glades.FamilyReunion.Key`.

#### `🠖 4` {#family-reunion-step-4}

##### Alias

`Woods.FamilyReunion.Completed`

##### Quest Objective

Return to the Moki father with the bad news.

##### Prerequisites

- Previous step: `Woods.FamilyReunion.DollCollected` / `questUberStateGroup.familyReunionQuest == 3`
- Talk to the father Moki in Glades

##### Notes

As part of the completion dialogue, the father Moki also leaves towards the Silent Woods hut: `Glades.FatherMokiGone` / `hubUberstateGroup.fatherMokiGone`

## The Tree Keeper

- Vanilla name: `questUberStateGroup.treeKeeperQuest`
- Identifier: `14019|59708`

### Steps {#the-tree-keeper-steps}

#### `🠖 1` {#the-tree-keeper-step-1}

##### Alias

`Woods.TreeKeeper.Branch`

##### Prerequisites

- Talk to the Kii at Silent Woods entrance

#### `🠖 2` {#the-tree-keeper-step-2}

##### Alias

`Glades.TreeKeeper.BranchRejected`

##### Quest Objective

Find someone who knows a lot about plants.

##### Prerequisites

- Previous step: `Woods.TreeKeeper.Branch` / `questUberStateGroup.treeKeeperQuest == 1`
- Talk to Tuley in Glades

#### `🠖 3` {#the-tree-keeper-step-3}

##### Alias

`Woods.TreeKeeper.Completed`

##### Quest Objective

Bring the Tree Keeper the bad news.

##### Prerequisites

- Previous step: `Glades.TreeKeeper.BranchRejected` / `questUberStateGroup.treeKeeperQuest == 2`
- Talk to the Kii at Silent Woods entrance

##### Notes

Completing the quest sets `Woods.Seed` / `questUberStateGroup.gardenerSeedTreeCollected`.

Completing the quest also sets `hubUberstateGroup.gardenerProjectTree = 1`, which controls Tuley's shop slot in vanilla. 0 = Locked, 1 = Available, 2 = Bought.

## Kwolok's Wisdom

- Vanilla name: `questUberStateGroup.kwoloksWisdomQuest`
- Identifier: `14019|50597`

### Steps {#kwoloks-wisdom-steps}

#### `🠖 1` {#kwoloks-wisdom-step-1}

##### Alias

`EastPools.KwoloksWisdom.Started`

##### Prerequisites

- Talk to the moki at Luma Pools entrance

#### `🠖 2` {#kwoloks-wisdom-step-2}

##### Alias

`EastPools.KwoloksWisdom.KwolokFound`

##### Quest Objective

Find Kwolok and report back.

##### Prerequisites

- Find Kwolok in the Luma Pools seed room: `Pools.SeedRoom.KwolokMet` / `lumaPoolsStateGroup.talkedToKwolok == 1`
- Talk to the moki at Luma Pools entrance

##### Notes

The dialog for this step grants `Pools.KwoloksWisdom.Amulet` / `questUberStateGroup.kwoloksWisdomItemCollected` if the player does not already have it. 

#### `🠖 3` {#kwoloks-wisdom-step-3}

##### Alias

`EastPools.KwoloksWisdom.AltarRequested`

##### Quest Objective

Give the Amulet to Kwolok.

##### Prerequisites

- Complete Lost in Paradise quest: `Pools.LostParadise.Completed` / `questUberStateGroup.lagoonWispQuestUberState == 3`
- Talk to the moki at Luma Pools entrance

##### Notes

The dialog for this step grants `Pools.KwoloksWisdom.Amulet` / `questUberStateGroup.kwoloksWisdomItemCollected` if the player does not already have it.

Completing this step spawns the quest moki inside the Glades hut next to Motay, and spawns the altar in Kwolok's Hollow.

#### `🠖 4` {#kwoloks-wisdom-step-4}

##### Alias

`Hollow.KwoloksWisdom.Reward`

##### Quest Objective

Take the amulet to Kwolok's Altar

##### Prerequisites

- Complete Lost in Paradise quest: `Pools.LostParadise.Completed` / `questUberStateGroup.lagoonWispQuestUberState == 3`
- Previous step: `EastPools.KwoloksWisdom.AltarRequested` / `questUberStateGroup.kwoloksWisdomQuest == 3`
- Interact with the altar in Kwolok's Hollow

##### Notes

Completing this step despawns the quest moki from Luma Pools.

## A Diamond in the Rough

- Vanilla name: `questUberStateGroup.desertCogQuest`
- Identifier: `14019|61011`

### Steps {#a-diamond-in-the-rough-steps}

#### `🠖 1` {#a-diamond-in-the-rough-step-1}

##### Prerequisites

- Talk to Tokk next to the Windswept Wastes central teleporter

#### `🠖 4` {#a-diamond-in-the-rough-step-4}

##### Alias

`Wastes.RoughDiamond.GemCollected`

##### Quest Objective

Explore the Windswept Wastes near the shovel.

##### Prerequisites

- Obtain the Eerie Gem: `Wastes.RoughDiamond.Gem` / `questUberStateGroup.mineGemItemCollected`

##### Notes

The quest is progressed to this step when you load the shovel scene with the Eerie Gem collected. Burrowing into the sand is only necessary if you don't have the gem.

#### `🠖 5` {#a-diamond-in-the-rough-step-5}

##### Alias

`Glades.RoughDiamond.Completed`

##### Quest Objective

Take the eerie gem to a specialist.

##### Prerequisites

- Previous step: `Wastes.RoughDiamond.GemCollected` / `questUberStateGroup.desertCogQuest == 4`

## Hand To Hand

- Vanilla name: `questUberStateGroup.tradeSequenceQuest`
- Identifier: `14019|26318`

#### `🠖 1` {#hand-to-hand-step-1}

##### Alias

`Hollow.HandToHand.Map`

##### Quest Objective

Find a wanderer with an interest in maps.

#### `🠖 2` {#hand-to-hand-step-2}

##### Alias

`Glades.HandToHand.Pouch`

##### Quest Objective

Find an aspiring adventurer who might need a small bag.

##### Prerequisites

- Previous step: `Hollow.HandToHand.Map` / `questUberStateGroup.tradeSequenceQuest == 1`
- Talk to Tokk

#### `🠖 3` {#hand-to-hand-step-3}

##### Alias

`Wellspring.HandToHand.Herbs`

##### Quest Objective

Find someone who might have a use for herbs.

##### Prerequisites

- Previous step: `Glades.HandToHand.Pouch` / `questUberStateGroup.tradeSequenceQuest == 2`
- Talk to the moki inside Wellspring's 3rd door

#### `🠖 4` {#hand-to-hand-step-4}

##### Alias

`Reach.HandToHand.Soup`

##### Quest Objective

Find someone in need of a warm meal.

##### Prerequisites

- Previous step: `Wellspring.HandToHand.Herbs` / `questUberStateGroup.tradeSequenceQuest == 3`
- Talk to Veral in Glades, next to the soup pot

#### `🠖 5` {#hand-to-hand-step-5}

##### Alias

`Reach.HandToHand.Hat`

##### Quest Objective

Find someone who wants a hat.

##### Prerequisites

- Previous step: `Reach.HandToHand.Soup` / `questUberStateGroup.tradeSequenceQuest == 4`
- Talk to the moki in Baur's Reach, next to the bonfire

#### `🠖 6` {#hand-to-hand-step-6}

##### Alias

`Glades.HandToHand.Lantern`

##### Quest Objective

Find someone in need of light.

##### Prerequisites

- Previous step: `Reach.HandToHand.Hat` / `questUberStateGroup.tradeSequenceQuest == 5`
- Talk to the moki left of Twillen in Glades

#### `🠖 7` {#hand-to-hand-step-7}

##### Alias

`Depths.HandToHand.Silk`

##### Quest Objective

Find someone who needs silk.

##### Prerequisites

- Previous step: `Glades.HandToHand.Lantern` / `questUberStateGroup.tradeSequenceQuest == 6`
- Talk to the moki in Mouldwood Depths

#### `🠖 8` {#hand-to-hand-step-8}

##### Alias

`Pools.HandToHand.Spyglass`

##### Quest Objective

Find someone who needs a spyglass.

##### Prerequisites

- Previous step: `Depths.HandToHand.Silk` / `questUberStateGroup.tradeSequenceQuest == 7`
- Talk to the fishing moki above the Luma Pools teleporter

#### `🠖 9` {#hand-to-hand-step-9}

##### Alias

`Glades.HandToHand.Canteen`

##### Quest Objective

Find someone in need of drinking water.

##### Prerequisites

- Previous step: `Pools.HandToHand.Spyglass` / `questUberStateGroup.tradeSequenceQuest == 8`
- Talk to Motay

#### `🠖 10` {#hand-to-hand-step-10}

##### Alias

`Wastes.HandToHand.Mapstone`

##### Quest Objective

Find an aspiring adventurer who might need a small bag.

##### Prerequisites

- Previous step: `Glades.HandToHand.Canteen` / `questUberStateGroup.tradeSequenceQuest == 9`
- Talk to the thirsty Gorlek Miner in Windswept Wastes

#### `🠖 11` {#hand-to-hand-step-11}

##### Alias

`Ruins.HandToHand.Completed`

##### Quest Objective

Find the ancient Map Stone.

##### Prerequisites

- Previous step: `Wastes.HandToHand.Mapstone` / `questUberStateGroup.tradeSequenceQuest == 10`
- Turn in the mapstone at the altar inside Windtorn Ruins

## Rebuilding the Glades

- Vanilla name: `questUberStateGroup.rebuildGladesQuest`
- Identifier: `14019|44578`

### Steps {#rebuilding-the-glades-steps}

#### `🠖 1` {#rebuilding-the-glades-step-1}

##### Notes

In vanilla this step can be reached by purchasing anything in Grom's shop, regardless of its contents.

The vanilla implementation checks that **any** of the Grom shop slots has been purchased `hubUberstateGroup.builderProject* == 3`.

#### `🠖 2` {#rebuilding-the-glades-step-2}

##### Alias

`Glades.RebuildGlades.Completed`

##### Quest Objective

Help Grom rebuild the Wellspring Glades.

##### Prerequisites

- Build the project `Glades.Buildings.RepairTheSpiritWell` / `gladesProjects.repairTheSpiritWell == 1`
- Build the project `Glades.Buildings.DwellingRepairs` / `gladesProjects.dwellingRepairs == 1`
- Build the project `Glades.Buildings.ClearTheCaveEntrance` / `gladesProjects.clearTheCaveEntrance == 1`
- Build the project `Glades.Buildings.ThornySituation` / `gladesProjects.thornySituation == 1`
- Build the project `Glades.Buildings.OnwardsAndUpwards` / `gladesProjects.onwardsAndUpwards == 1`
- Build the project `Glades.Buildings.RoofsOverHeads` / `gladesProjects.roofsOverHeads == 1`
- Build the project `Glades.Buildings.TheGorlekTouch` / `gladesProjects.theGorlekTouch == 1`

##### Notes

In vanilla this step can be reached by purchasing everything in Grom's shop, regardless of its contents. Rando checks that the projects have been built instead, and ignores the shop state.

The vanilla implementation checks that **all** of the Grom shop slots are purchased `hubUberstateGroup.builderProject* == 3`.

## Regrowing the Glades

- Vanilla name: `questUberStateGroup.regrowGladesQuest`
- Identifier: `14019|26394`

### Steps {#regrowing-the-glades-steps}

#### `🠖 1` {#regrowing-the-glades-step-1}

##### Notes

In vanilla this step can be reached by purchasing anything in Tuley's shop, regardless of its contents.

The vanilla implementation checks that **any** of the Tuley shop slots has been purchased `hubUberstateGroup.gardenerProject* == 3`.

#### `🠖 2` {#regrowing-the-glades-step-2}

##### Alias

`Glades.RegrowGlades.Completed`

##### Quest Objective

Help Tuley regrow the flora of the Wellspring Glades.

##### Prerequisites

- Build the project `Glades.Plants.Lightcatchers` / `gladesProjects.lightcatchersPlanted == 1`
- Build the project `Glades.Plants.SelaFlowers` / `gladesProjects.selaFlowersPlanted == 1`
- Build the project `Glades.Plants.BlueMoon` / `gladesProjects.blueMoonPlanted == 1`
- Build the project `Glades.Plants.StickyGrass` / `gladesProjects.stickyGrassPlanted == 1`
- Build the project `Glades.Plants.SpringPlants` / `gladesProjects.springPlantsPlanted == 1`
- Build the project `Glades.Plants.LastTree` / `gladesProjects.lastTreePlanted == 1`

##### Notes

In vanilla this step can be reached by purchasing everything in Tuley's shop, regardless of its contents. Rando checks that the plants have been grown instead, and ignores the shop state.

The vanilla implementation checks that **all** of the Tuley shop slots are purchased `hubUberstateGroup.gardenerProject* == 3`.
