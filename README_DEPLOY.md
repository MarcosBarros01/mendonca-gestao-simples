# Deploy na Vercel (Passo a passo para iniciantes)

1. Criar repositório no GitHub: https://github.com/new
2. Extrair o ZIP em uma pasta local
3. (Windows) Abra PowerShell na pasta extraída e rode:
   .\scripts\push_to_github.ps1
   (Mac/Linux) ./scripts/push_to_github.sh
4. No Vercel: Add New Project -> Import Git Repository -> selecione seu repo
5. Deploy

Variáveis de ambiente (se usar Firebase): copie de .env.example
