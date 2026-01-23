import { EIP712TestInstance } from "../../@types/generated";
import { wordlist } from "ethereum-cryptography/bip39/wordlists/english";
import sampleSize from "lodash/sampleSize";
import { makeDomainSeparator } from "../helpers";

const EIP712Test = artifacts.require("EIP712Test");

describe("EIP712", () => {
  let eip712: EIP712TestInstance;
  let chainId: number;
  let randomName: string;
  let randomVersion: string;
  let domainSeparator: string;

  beforeEach(async () => {
    eip712 = await EIP712Test.new();
    chainId = await web3.eth.getChainId();

    randomName = sampleSize(wordlist, 3).join(" ");
    randomVersion = (Math.floor(Math.random() * 10) + 1).toString();
    domainSeparator = makeDomainSeparator(
      randomName,
      randomVersion,
      chainId,
      eip712.address
    );
  });

  describe("makeDomainSeparator", () => {
    it("generates a EIP712 domain separator", async () => {
      expect(
        await eip712.makeDomainSeparator(randomName, randomVersion)
      ).to.equal(domainSeparator);
    });
  });
});
