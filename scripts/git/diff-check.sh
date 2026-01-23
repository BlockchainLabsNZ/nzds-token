#!/bin/bash

# =============
# Utility script to check if two different commit hashes have the same content.
# =============

# The commit hashes to check.
COMMIT_HASH=$1
OTHER_COMMIT_HASH=$2

if [ -z "$COMMIT_HASH" ] || [ -z "$OTHER_COMMIT_HASH" ]; then
  echo "Usage: $0 <first commit hash to check> <second commit hash to check>"
  exit 1;
fi

echo "Getting the tree-ish hash of the first commit"
TREE_HASH=$(git cat-file commit $COMMIT_HASH | grep tree | sed 's/tree //g')
echo ">> Commit: $COMMIT_HASH, Tree: $TREE_HASH"

echo "Getting the tree-ish hash of the second commit"
OTHER_TREE_HASH=$(git cat-file commit $OTHER_COMMIT_HASH | grep tree | sed 's/tree //g')
echo ">> Commit: $OTHER_COMMIT_HASH, Tree: $OTHER_TREE_HASH"

if [ $TREE_HASH = $OTHER_TREE_HASH ];
then
  echo "Both commits have the same content!";
  exit 0;
else
  echo "Commits have different tree hashes. Content are different!";
  exit 1;
fi
