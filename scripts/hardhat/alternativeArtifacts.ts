import { ContractArtifact } from "./verifyOnChainBytecode";
import * as fs from "fs";

type AlternativeArtifact = Map<string, ContractArtifact>;

export enum ArtifactType {
  OPMainnet = "OPMainnet",
}

const CACHED_ARTIFACTS_PATH = "./cached_artifacts/";

// Read from https://optimistic.etherscan.io/token/0x0b2c639c533813f4aa9d7837caf62653d097ff85#code
export const opMainnetFiatTokenProxyContractCreationBytecode =
  readCachedArtifact("opMainnetFiatTokenProxyContractCreationBytecode.bin");
const opMainnetFiatTokenProxyRuntimeBytecode = readCachedArtifact(
  "opMainnetFiatTokenProxyRuntimeBytecode.bin"
);

const opMainnetArtifacts: AlternativeArtifact = new Map([
  [
    "FiatTokenProxy",
    {
      creationBytecode: opMainnetFiatTokenProxyContractCreationBytecode,
      runtimeBytecode: opMainnetFiatTokenProxyRuntimeBytecode,
      creationLinkReferences: {},
      runtimeLinkReferences: {},
    },
  ],
]);

export const alternativeArtifacts: Map<ArtifactType, AlternativeArtifact> =
  new Map([[ArtifactType.OPMainnet, opMainnetArtifacts]]);

function readCachedArtifact(filename: string): string {
  return (
    "0x" + fs.readFileSync(CACHED_ARTIFACTS_PATH + filename, "utf-8").trim()
  );
}
