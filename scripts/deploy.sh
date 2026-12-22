
#!/bin/bash

set -e

if [ -z "${RENDER_DEPLOY_HOOK:-}" ]
then
    echo "Deploy hook is not configured!"
    exit 1
fi

echo "Triggering Render deployment..."

curl -fsS -X POST "$RENDER_DEPLOY_HOOK"

echo ""
echo "Deployment triggered successfully!"
