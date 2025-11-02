#!/usr/bin/env bash
set -e
GITHUB_USER="MarcosBarros01"
REPO_NAME="mendonca-gestao-simples"
REMOTE_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
BRANCH="main"

echo "Iniciando push para GitHub..."
if [ ! -d .git ]; then
  git init
fi

git add .
if git commit -m "Deploy inicial Mendonça Gestão - Simples"; then
  echo "Commit realizado"
else
  echo "Nada novo para commitar"
fi

git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"

git branch -M "$BRANCH"

git push -u origin "$BRANCH"

echo "Push concluído. Verifique: https://github.com/${GITHUB_USER}/${REPO_NAME}"
