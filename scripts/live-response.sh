#!/usr/bin/env bash
# Pure response checks shared by the smoke job and the full diagnostic pass.

final_response_noindex() {
  # curl -L -D writes every HTTP response, including redirects and proxy handshakes.
  awk '
    /^HTTP\/[0-9.]+[[:space:]]+[0-9][0-9][0-9]([[:space:]]|$)/ {
      in_headers = 1
      count = valid = 0
      next
    }
    /^\r?$/ { in_headers = 0 }
    in_headers && tolower($0) ~ /^x-robots-tag:/ {
      sub(/^[^:]+:[[:space:]]*/, "")
      sub(/[[:space:]]+$/, "")
      count++
      valid = ($0 == "noindex, nofollow, noarchive")
    }
    END { exit !(count == 1 && valid) }
  ' "$1"
}

sedition_ready() {
  # Accept exactly one document. Nested flags and strings are not service status.
  [[ "$1" == 200 ]] && jq -es '
    length == 1 and
    (.[0] | .service == "sedition-music" and .ready == true and .database == "ok")
  ' "$2" >/dev/null 2>&1
}
