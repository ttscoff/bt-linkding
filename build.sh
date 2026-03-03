#!/usr/bin/env bash

set -e  # Exit on error

# Variables
EXTENSION_NAME="bt-linkding"
DIST_DIR="dist"
MANIFEST_FILE="manifest.json"
INCLUDE_ITEMS=("manifest.json" "build" "icons" "options" "popup" "styles")

# Update dependencies
npm install

# Run rollup build (use existing manifest; run build:firefox or build:chrome first for store packages)
npm run build

# Create dist directory if it doesn't exist
mkdir -p "$DIST_DIR"

# Check for manifest.json
if [ ! -f "$MANIFEST_FILE" ]; then
    echo "Error: $MANIFEST_FILE not found in the current directory."
    exit 1
fi

# Extract version from manifest.json
VERSION=$(grep -o '"version"[[:space:]]*:[[:space:]]*"[^"]*"' "$MANIFEST_FILE" | sed 's/.*: *"//;s/"//')
if [ -z "$VERSION" ]; then
    echo "Error: Could not extract version from $MANIFEST_FILE."
    exit 1
fi

# Optional suffix for browser-specific packages (e.g., firefox, chrome)
SUFFIX="${1:-}"
# Define output file
ZIP_FILE="$DIST_DIR/${EXTENSION_NAME}-${VERSION}${SUFFIX:+-$SUFFIX}.zip"

# Build the zip
echo "Packaging extension version $VERSION into $ZIP_FILE..."
zip -r "$ZIP_FILE" "${INCLUDE_ITEMS[@]}"

echo "✅ Done!"
