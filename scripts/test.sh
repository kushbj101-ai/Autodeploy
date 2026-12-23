
#!/bin/bash

set -e

IMAGE_NAME="autodeploy"
TAG="${BUILD_NUMBER:-local}"
CONTAINER_NAME="autodeploy-test-${TAG}"

echo "Starting test container..."

docker run -d \
    --name "$CONTAINER_NAME" \
    -p 127.0.0.1:8082:3000 \
    "$IMAGE_NAME:$TAG"

trap 'docker rm -f "$CONTAINER_NAME" >/dev/null 2>&1' EXIT

for i in {1..10}
do
    if curl -fsS http://localhost:8082/health
    then
        echo ""
        echo "Health test passed!"
        exit 0
    fi

    echo "Waiting for application..."
    sleep 3
done

echo "Health test failed!"
docker logs "$CONTAINER_NAME"
exit 1
