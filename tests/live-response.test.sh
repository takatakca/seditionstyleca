#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/../scripts/live-response.sh"

expect_failure() {
  if "$@"; then
    echo "Unexpected success from $1 on rejected fixture" >&2
    exit 1
  fi
}

blocked='noindex, nofollow, noarchive'
redirect="HTTP/2 302\r\nX-Robots-Tag: $blocked\r\n\r\n"
ok='HTTP/1.1 200 OK\r\n'
final_response_noindex <(printf '%b' "${redirect}${ok}x-ROBOTS-tag:\t$blocked\r\n\r\n")
final_response_noindex <(printf '%b' "HTTP/2 200\r\nX-Robots-Tag:$blocked\r\n\r\n")
expect_failure final_response_noindex <(printf '%b' "${redirect}${ok}Content-Type: text/html\r\n\r\n")
expect_failure final_response_noindex <(printf '%b' "${ok}X-Robots-Tag: index\r\nX-Robots-Tag: $blocked\r\n\r\n")
expect_failure final_response_noindex <(printf '%b' "${ok}X-Robots-Tag: noindex\r\n\r\n")

good='{"service":"sedition-music", "ready": true, "database": "ok"}'
sedition_ready 200 <(echo "$good")
expect_failure sedition_ready 503 /dev/stdin <<< "$good"
expect_failure sedition_ready 200 <(echo "$good"; echo "$good")
expect_failure sedition_ready 200 <(echo '{"service":"other","ready":true,"database":"ok"}')
expect_failure sedition_ready 200 <(echo '{"service":"sedition-music","ready":"true","database":"ok"}')
expect_failure sedition_ready 200 <(echo '{"service":"sedition-music","ready":true,"database":"unavailable"}')
expect_failure sedition_ready 200 <(echo '{"service":"sedition-music","cached":{"ready":true,"database":"ok"},"ready":false}')
expect_failure sedition_ready 200 <(echo '{"service":"sedition-music","ready":true,"database":"ok"')
echo "Live response fixtures passed"
