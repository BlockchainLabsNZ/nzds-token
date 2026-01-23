import { usesOriginalStorageSlotPositions } from "../helpers/storageSlots.behavior";

const FiatTokenV1 = artifacts.require("FiatTokenV1");

describe("FiatTokenV1", () => {
  usesOriginalStorageSlotPositions({
    Contract: FiatTokenV1,
    version: 1,
  });
});
