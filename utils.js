const _ = require("lodash");
const fs = require("fs");
const web3 = require("web3");

/**
 * Helper function to read the blacklist file.
 * @param {string} blacklistFilePath the filepath to the blacklist file.
 * @returns {string[]} the list of addresses in the file.
 */
function readBlacklistFile(blacklistFilePath) {
  if (!fs.existsSync(blacklistFilePath)) {
    throw new Error(`'${blacklistFilePath}' does not exist!`);
  }
  let addresses = JSON.parse(fs.readFileSync(blacklistFilePath));
  addresses = _.uniqBy(addresses, (a) => a.toLowerCase()); // Deduplicate any addresses in the file

  // Validate that addresses' integrity
  for (const address of addresses) {
    if (!web3.utils.isAddress(address)) {
      throw new Error(
        `Address '${address}' in '${blacklistFilePath}' is not valid address!`
      );
    }
  }
  return addresses;
}

module.exports = { readBlacklistFile };
