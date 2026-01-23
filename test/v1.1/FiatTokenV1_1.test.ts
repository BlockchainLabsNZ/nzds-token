import { behavesLikeRescuable } from "./Rescuable.behavior";
import {
  FiatTokenV1_1Instance,
  RescuableInstance,
} from "../../@types/generated";
import { usesOriginalStorageSlotPositions } from "../helpers/storageSlots.behavior";
import { HARDHAT_ACCOUNTS } from "../helpers/constants";

const FiatTokenV1_1 = artifacts.require("FiatTokenV1_1");

describe("FiatTokenV1_1", () => {
  const owner = HARDHAT_ACCOUNTS[0];

  let fiatToken: FiatTokenV1_1Instance;

  beforeEach(async () => {
    fiatToken = await FiatTokenV1_1.new();
    await fiatToken.initialize(
      "USDC",
      "USDC",
      "USD",
      6,
      owner,
      owner,
      owner,
      owner
    );
  });

  behavesLikeRescuable(() => fiatToken as RescuableInstance);
  usesOriginalStorageSlotPositions({
    Contract: FiatTokenV1_1,
    version: 1.1,
  });
});
