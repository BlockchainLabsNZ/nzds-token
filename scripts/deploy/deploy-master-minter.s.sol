pragma solidity 0.6.12;

import "forge-std/console.sol"; // solhint-disable no-global-import, no-console
import { Script } from "forge-std/Script.sol";
import { MasterMinter } from "../../contracts/minting/MasterMinter.sol";

/**
 * A utility script to deploy a standslone MasterMinter contract
 */
contract DeployMasterMinter is Script {
    address payable private proxyContractAddress;
    address private masterMinterOwner;
    uint256 private deployerPrivateKey;

    /**
     * @notice initialize variables from environment
     */
    function setUp() public {
        proxyContractAddress = payable(
            vm.envAddress("FIAT_TOKEN_PROXY_ADDRESS")
        );
        masterMinterOwner = vm.envAddress("MASTER_MINTER_OWNER_ADDRESS");

        deployerPrivateKey = vm.envUint("DEPLOYER_PRIVATE_KEY");

        console.log("FIAT_TOKEN_PROXY_ADDRESS: '%s'", proxyContractAddress);
        console.log("MASTER_MINTER_OWNER_ADDRESS: '%s'", masterMinterOwner);
    }

    /**
     * @notice main function that will be run by forge
     */
    function run() external returns (MasterMinter) {
        vm.startBroadcast(deployerPrivateKey);

        // Now that the proxy contract has been deployed, we can deploy the master minter.
        MasterMinter masterMinter = new MasterMinter(proxyContractAddress);

        // Change the master minter to be owned by the master minter owner
        masterMinter.transferOwnership(masterMinterOwner);

        vm.stopBroadcast();

        return masterMinter;
    }
}
