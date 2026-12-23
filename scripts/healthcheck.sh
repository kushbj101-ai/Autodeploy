
#!/bin/bash

set -e

if [ -z "${RENDER_URL:-}" ]; then
    echo "ERROR: RENDER_URL is not configured."
    exit 1
fi

if [ -z "${EXPECTED_COMMIT:-}" ]; then
    echo "ERROR: EXPECTED_COMMIT is not configured."
    exit 1
fi

echo "Checking live application..."
echo "Expected Commit: $EXPECTED_COMMIT"

for i in {1..40}
do
    echo "Verification attempt $i/40"

    if RESPONSE=$(curl -fsS --max-time 15 "${RENDER_URL%/}/health"); then

        echo "Response: $RESPONSE"

        if echo "$RESPONSE" | grep -Eq '"status"[[:space:]]*:[[:space:]]*"healthy"' &&
           echo "$RESPONSE" | grep -Eq "\"commit\"[[:space:]]*:[[:space:]]*\"${EXPECTED_COMMIT}\""; then

            echo "Application is healthy!"
            echo "Git commit verified successfully!"
            echo "Latest deployment confirmed!"
            exit 0
        fi

        echo "Expected deployment is not live yet."

    else
        echo "Application is temporarily unavailable."
    fi

    sleep 15
done

echo "ERROR: Deployment verification failed."
exit 1
