# @mark1russell7/stock

## 0.4.4

### Patch Changes

- Release the files that the current dependencies build. The shipped files differed from npm at the same version, and no code of the package changed (a dependency or tool update).

## 0.4.3

### Patch Changes

- a40bdb8: The package comes from a build with newer versions of the build tools. Its API does not change.

## 0.4.2

### Patch Changes

- Release the files that the current dependencies build. The shipped files differed from npm at the same version, and no code of the package changed (a dependency or tool update).

## 0.4.1

### Patch Changes

- 7f2eae6: Break the import cycle of `foodkeeper-data.ts`. The food types `FoodKeeperProduct`, `FoodKeeperTimed`, `FoodKeeperIndefinite` and `FoodKeeperBase` move to the leaf module `foodkeeper-types.ts`. The entry `./foodkeeper` exports the same names again, so the public API does not change.
