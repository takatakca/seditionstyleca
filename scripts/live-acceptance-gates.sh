#!/usr/bin/env bash
set -uo pipefail

base="https://seditionstyle.ca"
tmp="/tmp/sedition-acceptance"
mkdir -p "$tmp"
failures=0

fail() {
  echo "FAIL: $1"
  failures=$((failures + 1))
}

probe_file() {
  route="$1"
  tag="$2"
  expected="$3"
  out="$tmp/$tag.body"
  code="$(curl --location --silent --show-error --max-time 25     --output "$out"     --write-out '%{http_code}'     "$base$route" || true)"
  bytes="$(wc -c < "$out" 2>/dev/null || echo 0)"
  echo "$tag http=$code bytes=$bytes"
  if [ "$code" != "$expected" ]; then
    fail "$tag expected HTTP $expected, got $code"
  fi
}

probe_noindex() {
  route="$1"
  tag="$2"
  out="$tmp/$tag.body"
  headers="$tmp/$tag.headers"
  code="$(curl --location --silent --show-error --max-time 25     --dump-header "$headers"     --output "$out"     --write-out '%{http_code}'     "$base$route" || true)"
  robots="$(awk -F': ' 'tolower($1) == "x-robots-tag" {print $2}' "$headers" 2>/dev/null | tr -d '\r' | tail -n 1)"
  echo "$tag http=$code x-robots-tag=$robots"
  if [ "$code" != "200" ]; then
    fail "$tag expected HTTP 200, got $code"
  fi
  if [ "$robots" != "noindex, nofollow, noarchive" ]; then
    fail "$tag X-Robots-Tag is not the required fail-closed value"
  fi
}

probe_file "/robots.txt" "robots" "200"
if ! grep -Fq "Sitemap: https://seditionstyle.ca/sitemap.xml" "$tmp/robots.body" 2>/dev/null; then
  fail "robots.txt missing canonical Sitemap declaration"
fi

probe_file "/sitemap.xml" "sitemap" "200"
if ! grep -Fq "<urlset" "$tmp/sitemap.body" 2>/dev/null; then
  fail "sitemap.xml missing urlset"
fi
if ! grep -Fq "<loc>https://seditionstyle.ca/</loc>" "$tmp/sitemap.body" 2>/dev/null; then
  fail "sitemap.xml missing canonical apex URL"
fi

probe_noindex "/login" "login"
probe_noindex "/admin" "admin"
probe_noindex "/dashboard" "dashboard"
probe_noindex "/cart" "cart"
probe_noindex "/checkout" "checkout"

readiness="$tmp/readiness.json"
readiness_code="$(curl --silent --show-error --max-time 20   --output "$readiness"   --write-out '%{http_code}'   "$base/api/readiness" || true)"
ready_value="$(grep -o '"ready":[^,}]*' "$readiness" 2>/dev/null | head -n 1 | cut -d: -f2- || true)"
database_value="$(grep -o '"database":"[^"]*"' "$readiness" 2>/dev/null | head -n 1 | cut -d: -f2- | tr -d '"' || true)"
echo "readiness http=$readiness_code ready=$ready_value database=$database_value"

if [ "$readiness_code" != "200" ]; then
  fail "readiness expected HTTP 200, got $readiness_code"
fi
if [ "$ready_value" != "true" ]; then
  fail "readiness ready is not true"
fi
if [ "$database_value" != "ok" ]; then
  fail "readiness database is not ok"
fi

echo "LIVE_ACCEPTANCE_GATE_FAILURES=$failures"
test "$failures" -eq 0
