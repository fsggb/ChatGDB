#!/bin/sh
# Construit le Worker « chatgdb » : exactement le site publié sur GitHub Pages, embarqué dans le Worker.
# Commande de build de Cloudflare (Workers Builds) : sh scripts/construire-worker.sh
set -e
node scripts/connaissances.mjs --verifier
rm -rf build && mkdir build
tar -c --exclude='./.git' --exclude='./.github' --exclude='./scripts' --exclude='./docs' --exclude='./connaissances/src' --exclude='./cloudflare' --exclude='./wrangler.jsonc' --exclude='./build' --exclude='./node_modules' --exclude='*.md' . | tar -x -C build
node cloudflare/construire.mjs
