#!/bin/bash
# Backup MongoDB Database
# Usage: ./backup_db.sh

# Load ENV
if [ -f ../server/.env ]; then
  export $(cat ../server/.env | grep -v '#' | xargs)
fi

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_DIR="./backups/$TIMESTAMP"
mkdir -p $BACKUP_DIR

echo "Backing up MongoDB to $BACKUP_DIR..."

mongodump --uri="$MONGODB_URI" --out="$BACKUP_DIR"

echo "Backup complete: $BACKUP_DIR"
