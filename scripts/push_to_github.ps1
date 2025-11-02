Param()
$GithubUser = 'MarcosBarros01'
$RepoName = 'mendonca-gestao-simples'
$RemoteUrl = "https://github.com/$GithubUser/$RepoName.git"

Write-Host "Iniciando push para GitHub..."
if (-not (Test-Path .git)) { git init }

git add .
try { git commit -m "Deploy inicial Mendonça Gestão - Simples" } catch { Write-Host "Nada para commitar" }

git remote remove origin -ErrorAction SilentlyContinue
git remote add origin $RemoteUrl

git branch -M main

git push -u origin main
Write-Host "Push concluído. Verifique: https://github.com/$GithubUser/$RepoName"
