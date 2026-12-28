#!/bin/bash
export N8N_USER_FOLDER=/home/user/p3/n8n-home N8N_DIAGNOSTICS_ENABLED=false N8N_VERSION_NOTIFICATIONS_ENABLED=false N8N_PERSONALIZATION_ENABLED=false N8N_SECURE_COOKIE=false GENERIC_TIMEZONE=Asia/Kolkata TZ=Asia/Kolkata N8N_HIDE_USAGE_PAGE=true N8N_TEMPLATES_ENABLED=false
export N8N_LISTEN_ADDRESS=127.0.0.1 N8N_HOST=localhost
export PATH=/opt/node24/bin:$PATH
exec /home/user/p3/n8n-runtime/node_modules/.bin/n8n start
