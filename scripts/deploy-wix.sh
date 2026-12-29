#!/usr/bin/env bash
# Build the static site (which first pulls the newest Instagram posts) and
# upload it to the Wix headless staging site.
#
#   npm run deploy:wix
#
# Needs the Wix CLI logged in on this machine (`npx @wix/cli login`).
# The upload replaces the whole site with the contents of ./out.
set -euo pipefail

SITE_ID="fbdc65c3-dc4b-4d41-94ef-0dcaaf2ed229"
SITE_URL="https://headless-pavtoyppszc-zaladev9497-140b.wix-site-host.com"

cd "$(dirname "$0")/.."

rm -rf out
npm run build:wix

TOKEN="$(npx -y @wix/cli@latest token 2>/dev/null | tail -1)"
if [ -z "$TOKEN" ]; then
  echo "No Wix token: run 'npx @wix/cli login' first." >&2
  exit 1
fi

args=()
cd out
while IFS= read -r f; do
  rel="${f#./}"
  args+=(-F "files=@${rel};filename=${rel}")
done < <(find . -type f)

status="$(curl -sS -o /dev/null -w '%{http_code}' -X POST \
  "https://www.wixapis.com/headless-business-setup/v1/headless-business/${SITE_ID}/drop?campaign=mcp&agent=claude-code/cli/opus-5.5" \
  -H "Authorization: ${TOKEN}" "${args[@]}")"

if [ "$status" != "200" ]; then
  echo "Upload failed: HTTP ${status}" >&2
  exit 1
fi
echo "Deployed to ${SITE_URL}"
