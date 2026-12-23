
#!/bin/bash

set -e

if [ -z "${RENDER_URL:-}" ]
then
    echo "Render URL is not configured!"
    exit 1
fi

echo "Checking live application..."

for i in {1..30}
do
    if curl -fsS --max-time 15 "$RENDER_URL/health"
    then
        echo ""
        echo "Application is healthy!"
        exit 0
    fi

    echo "Retrying health check..."
    sleep 10
done

echo "Application health check failed!"
exit 1
