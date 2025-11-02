# Mendonça Gestão — Versão Simples (com Firebase opcional)

Este pacote contém uma aplicação simples para gestão de estoque e vendas, pensada para usuários sem conhecimento técnico.

Conteúdo:
- src/: código React
- dist/: build pronto para deploy
- scripts/: scripts para enviar ao GitHub e importar planilha
- data/estoque.csv: modelo de planilha
- .env.example: variáveis de ambiente (opcional Firebase)

Instruções básicas:
1. Extraia o ZIP
2. (Opcional) testar localmente: `npm install && npm run dev`
3. Criar repositório no GitHub e usar scripts/push_to_github.sh (ou .ps1)
4. Conectar repositório à Vercel e Deploy

Se quiser usar o Firebase (Firestore) para manter os dados na nuvem:
- Crie um projeto no Firebase
- Copie as credenciais Web SDK para `.env.local` (use .env.example como modelo)
- Atualize services/firebase.js se necessário
