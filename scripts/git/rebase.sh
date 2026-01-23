#!/bin/bash

# =============
# Utility script to perform interactive rebases using an editor of choice.
# =============

# Husky should be disabled so that pre-commit hook run per 'reword' rebase.
export HUSKY=0

# (Optional) Choose the editor that you want to use for rebasing. For sufficiently
# large rebases, it may be easier to use an editor with a GUI (eg. Sublime Text).
export GIT_EDITOR="subl -n -w" # Sublime Text
# GIT_EDITOR="vim"
# GIT_EDITOR="nano"

# The range of commits to rebase.
FROM_COMMIT_HASH=$1
TO_COMMIT_HASH=$2

if [ -z "$FROM_COMMIT_HASH" ] || [ -z "$TO_COMMIT_HASH" ]; then
  echo "Usage: $0 <commit hash to rebase from> <commit hash to rebase to>"
  exit 1;
fi

echo "Interactive rebasing from '$FROM_COMMIT_HASH' to '$TO_COMMIT_HASH' using '$GIT_EDITOR'..."
git rebase -i $FROM_COMMIT_HASH $TO_COMMIT_HASH
