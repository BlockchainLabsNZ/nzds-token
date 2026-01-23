pragma solidity 0.6.12;
pragma experimental ABIEncoderV2; // needed for compiling older solc versions: https://github.com/foundry-rs/foundry/issues/4376

import { Script } from "forge-std/Script.sol";

/**
 * Shared utilities for scripts. It inherits the Script contract in order
 * to access vm cheatcodes.
 */
contract ScriptUtils is Script {
    /**
     * @notice helper function that loads local json
     */
    function _loadAccountsToBlacklist(
        string memory blacklistFileName
    ) internal view returns (address[] memory) {
        string memory json = vm.readFile(blacklistFileName);
        return vm.parseJsonAddressArray(json, "");
    }
}
