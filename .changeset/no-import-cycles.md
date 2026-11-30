---
"@mark1russell7/stock": patch
---

Break the import cycle of `foodkeeper-data.ts`. The food types `FoodKeeperProduct`, `FoodKeeperTimed`, `FoodKeeperIndefinite` and `FoodKeeperBase` move to the leaf module `foodkeeper-types.ts`. The entry `./foodkeeper` exports the same names again, so the public API does not change.
