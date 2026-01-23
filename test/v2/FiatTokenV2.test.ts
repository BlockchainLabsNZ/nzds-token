import { FiatTokenV2Instance } from "../../@types/generated";
import { usesOriginalStorageSlotPositions } from "../helpers/storageSlots.behavior";
import { linkLibraryToTokenContract } from "../helpers";
import { HARDHAT_ACCOUNTS } from "../helpers/constants";
import { behavesLikeFiatTokenV2 } from "./v2.behavior";

const FiatTokenV2 = artifacts.require("FiatTokenV2");

describe("FiatTokenV2", () => {
  let fiatToken: FiatTokenV2Instance;
  const fiatTokenOwner = HARDHAT_ACCOUNTS[9];

  before(async () => {
    await linkLibraryToTokenContract(FiatTokenV2);
  });

  beforeEach(async () => {
    fiatToken = await FiatTokenV2.new();
    await fiatToken.initialize(
      "USDC",
      "USDC",
      "USD",
      6,
      fiatTokenOwner,
      fiatTokenOwner,
      fiatTokenOwner,
      fiatTokenOwner
    );
    await fiatToken.initializeV2("USDC", { from: fiatTokenOwner });
  });

  behavesLikeFiatTokenV2(2, () => fiatToken);
  usesOriginalStorageSlotPositions({
    Contract: FiatTokenV2,
    version: 2,
  });
});
