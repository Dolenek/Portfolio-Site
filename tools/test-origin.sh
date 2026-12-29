#!/usr/bin/env bash
set -euo pipefail

# Test the same dist/ that CI publishes, with the production routing rules.
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
cat > "$tmp/nginx.conf" <<EOF
pid nginx.pid;
error_log stderr crit;
events {}
http {
  access_log off;
  include "${NGINX_MIME_TYPES:-/etc/nginx/mime.types}";
  include "$PWD/deploy/nginx/maps.conf";
  client_body_temp_path body;
  proxy_temp_path proxy;
  fastcgi_temp_path fastcgi;
  uwsgi_temp_path uwsgi;
  scgi_temp_path scgi;
  server {
    listen 127.0.0.1:8081;
    root "$PWD/dist";
    include "$PWD/deploy/nginx/locations.conf";
  }
}
EOF

nginx -p "$tmp/" -e stderr -c nginx.conf
trap 'nginx -p "$tmp/" -e stderr -c nginx.conf -s quit; rm -rf -- "$tmp"' EXIT
export BASE_URL=http://127.0.0.1:8081
npm run test:nginx
npm run test:browser
