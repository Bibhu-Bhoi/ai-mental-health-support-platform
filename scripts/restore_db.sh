#!/bin/bash
# Restore MongoDB Database
# Usage: ./restore_db.sh <backup_folder_path>

if [ -z "$1" ]; then
  echo "Usage: ./restore_db.sh <backup_folder>"
  exit 1
fi

# Load ENV for URI
if [ -f ../server/.env ]; then
  export $(cat ../server/.env | grep -v '#' | xargs)
fi

BACKUP_PATH="$1"

echo "Restoring from $BACKUP_PATH..."

mongorestore --uri="$MONGODB_URI" "$BACKUP_PATH"

echo "Restore complete."
