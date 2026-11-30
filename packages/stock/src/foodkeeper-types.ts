// The types of the foods of the FoodKeeper data. The data file `foodkeeper-data.ts` imports them from this module. This
// module imports nothing, so the data file has no import cycle.

/**
 * The fields of each food of the FoodKeeper data.
 * The basis `purchase` counts from the date of purchase. The basis `stored` counts from the start of the storage.
 */
export interface FoodKeeperBase {
  /** The `ID` of the product in the FoodKeeper data. */
  readonly id: number;
  readonly name: string | null;
  readonly subtitle: string | null;
  readonly category: string | null;
  readonly keywords: string | null;
  readonly basis: "purchase" | "stored";
}

/** A food with a pantry time. The times are for quality, not for safety. */
export interface FoodKeeperTimed extends FoodKeeperBase {
  readonly min: number;
  readonly max: number;
  readonly unit: "day" | "week" | "month" | "year";
}

/** A food whose pantry time in the data is `Indefinitely`, for example granulated sugar or salt. */
export interface FoodKeeperIndefinite extends FoodKeeperBase {
  readonly unit: "indefinitely";
  readonly min?: never;
  readonly max?: never;
}

/** A food of the FoodKeeper data: a food with a pantry time, or a food that keeps with no limit. */
export type FoodKeeperProduct = FoodKeeperTimed | FoodKeeperIndefinite;
