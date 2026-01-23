import { task } from "hardhat/config";
import { hardhatArgumentTypes } from "./hardhatArgumentTypes";
import { HardhatRuntimeEnvironment } from "hardhat/types";
import { sleep } from "./helpers";

type TaskArguments = {
  contractAddress: string;
};

task(
  "getContractCreationBlock",
  "Gets the block number that a contract is created"
)
  .addPositionalParam(
    "contractAddress",
    "The contract address to query",
    undefined,
    hardhatArgumentTypes.address
  )
  .setAction(taskAction);

async function taskAction(
  { contractAddress }: TaskArguments,
  hre: HardhatRuntimeEnvironment
) {
  const endBlock = await hre.ethers.provider.getBlockNumber();
  const creationBlock = await getContractCreationBlock(
    hre,
    contractAddress,
    0,
    endBlock
  );
  if (await isContractCreatedAtBlock(hre, contractAddress, creationBlock)) {
    console.log(
      `Contract '${contractAddress}' was created in block number ${creationBlock}`
    );
  } else {
    console.log(
      `Could not find contract creation block for contract '${contractAddress}'`
    );
  }
}

/**
 * Searches for the creation block for a given contract using binary search.
 * Adapted from https://levelup.gitconnected.com/how-to-get-smart-contract-creation-block-number-7f22f8952be0.
 */
async function getContractCreationBlock(
  hre: HardhatRuntimeEnvironment,
  contractAddress: string,
  startBlock: number,
  endBlock: number
) {
  await sleep(500);
  console.log(`Searching in [${startBlock}, ${endBlock}]`);
  if (startBlock === endBlock) {
    return startBlock;
  }
  const midBlock = Math.floor((startBlock + endBlock) / 2);
  if (await isContractCreatedAtBlock(hre, contractAddress, midBlock)) {
    return getContractCreationBlock(hre, contractAddress, startBlock, midBlock);
  } else {
    return getContractCreationBlock(
      hre,
      contractAddress,
      midBlock + 1,
      endBlock
    );
  }
}

/**
 * Checks if a given contract is created at a given block number
 */
async function isContractCreatedAtBlock(
  hre: HardhatRuntimeEnvironment,
  contractAddress: string,
  block: number
) {
  const code = await hre.ethers.provider.getCode(contractAddress, block);
  return code.length > 2;
}
