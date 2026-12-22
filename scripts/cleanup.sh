
#!/bin/bash

set -e

TAG="${BUILD_NUMBER:-local}"
CONTAINER_NAME="autodeploy-test-${TAG}"

echo "Cleaning temporary resources..."

docker rm -f "$CONTAINER_NAME" 2>/dev/null || true

echo "Cleanup completed!"
