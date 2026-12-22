
#!/bin/bash

set -e

IMAGE_NAME="autodeploy"
TAG="${BUILD_NUMBER:-local}"

echo "Building Docker image..."

docker build \
    --build-arg BUILD_NUMBER="$TAG" \
    -t "$IMAGE_NAME:$TAG" .

echo "Docker image built successfully!"
