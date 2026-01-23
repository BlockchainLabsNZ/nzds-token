#!/bin/bash

set -e

# Refer to https://github.com/foundry-rs/foundry/tags for the list of Foundry versions.
FOUNDRY_VERSION=nightly-f625d0fa7c51e65b4bf1e8f7931cd1c6e2e285e9

if [[ "$CI" == "true" ]]
then
  echo "Skipping as we are in the CI";
  exit;
fi

echo "Installing / Updating Foundry..."
if ! command -v foundryup &> /dev/null
then
  echo "Installing foundryup..."
  curl -L https://foundry.paradigm.xyz | bash

  FOUNDRY_BASE_DIR=${XDG_CONFIG_HOME:-$HOME}
  FOUNDRY_BIN_DIR="$FOUNDRY_BASE_DIR/.foundry/bin"
  export PATH="$FOUNDRY_BIN_DIR:$PATH"
fi

if ! command -v forge &> /dev/null || [ ! "$(forge -V | grep -Eo '\b\w{7}\b')" = $(echo $FOUNDRY_VERSION | cut -c '9-15') ]
then
  echo "Installing foundry at $FOUNDRY_VERSION..."
  foundryup --install $FOUNDRY_VERSION
fi

npm install -g dotenv-cli@7.3.0

echo "Updating git submodules..."
git submodule update --init --recursive
