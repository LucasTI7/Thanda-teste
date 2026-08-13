# ⚡ Quick Reference - Thanda Store

## 🚀 Início Rápido

```bash
# Abrir projeto
cd "c:\Users\necta\OneDrive\Desktop\Thanda"

# Iniciar desenvolvimento
npm run dev

# Em outra aba/janela
npm run lint        # Verificar código
npm run format      # Formatar código
```

---

## 🌐 URLs Úteis

| URL                                       | Descrição        |
| ----------------------------------------- | ---------------- |
| `http://localhost:8080/`                  | 🏠 Home          |
| `http://localhost:8080/achados`           | ✨ Novos achados |
| `http://localhost:8080/busca?q=termo`     | 🔍 Busca         |
| `http://localhost:8080/colecoes`          | 📦 Coleções      |
| `http://localhost:8080/categoria/em-alta` | 🔥 Em alta       |
| `http://localhost:8080/auth`              | 🔐 Login         |

---

## ⌨️ Shortcuts VS Code

```
F5                  → Iniciar debugger Chrome
F12                 → DevTools
Ctrl+K Ctrl+O       → Abrir folder
Ctrl+Shift+P        → Command palette
Ctrl+/              → Comentar código
Alt+Shift+F         → Formatar documento
Ctrl+Shift+B        → Run build task
```

---

## 📦 Principais Comandos npm

```bash
npm run dev         # Dev server (http://localhost:8080)
npm run build       # Build produção
npm run build:dev   # Build desenvolvimento
npm run preview     # Teste do build
npm run lint        # ESLint
npm run format      # Prettier

# Comandos diretos
npm install         # Instalar dependências
npm update          # Atualizar pacotes
npm audit           # Verificar segurança
```

---

## 🗂️ Estrutura Importante

```
src/
├── routes/         # Páginas (file-based routing)
├── components/     # Componentes React
├── hooks/          # Custom hooks
├── lib/            # Utilitários
├── integrations/   # Supabase, etc
└── data/           # Dados e tipos

.vscode/
├── launch.json     # Debug config
└── tasks.json      # VS Code tasks

.env               # Variáveis de ambiente (CRIAR)
package.json       # Dependências e scripts
tsconfig.json      # TypeScript config
vite.config.ts     # Vite config
```

---

## 🔍 Debugging Rápido

### Problema: Produto não mostra preço

1. Abrir DevTools (F12)
2. Console → buscar erros
3. Network → verificar requisição de preços
4. VS Code → Adicionar breakpoint em ProductCard.tsx:70
5. Refreshar página → vai pausar

### Problema: Rota não encontra componente

1. Verificar arquivo existe em `src/routes/`
2. Recarregar página (Ctrl+Shift+R)
3. Verificar console para erro de import

### Problema: Estilo não aparece

1. Verificar classe Tailwind é válida
2. Verificar dark mode (está ativo)
3. Hard refresh (Ctrl+Shift+R)

---

## 🔐 Autenticação

### Para testar admin panel:

1. Acessar `http://localhost:8080/auth`
2. Será redirecionado automaticamente
3. Fazer login com credenciais Supabase
4. Acessar `/admin` para painel

### Verificar sessão:

```javascript
// Chrome Console
localStorage.getItem("sb-auth-token");
```

---

## 📊 Performance

### Medir tempo:

```bash
# Medir build
time npm run build

# Medir startup
# Ver output do `npm run dev`
# Procurar por "ready in Xms"
```

### Reduzir bundle:

```bash
# Verificar tamanho
npm run build
# Ver pasta dist/

# Analizar dependências
npm ls               # Listar árvore
```

---

## 🐛 Logs Úteis

### No Terminal (npm run dev):

```
[vite] (client) bundling dependencies...
[vite] (ssr) connected.
[vite] hmr update /src/routes/index.tsx
```

### No Browser (F12 Console):

```javascript
console.log(); // Informação
console.warn(); // Aviso
console.error(); // Erro
console.table(); // Tabela
```

---

## 📝 Arquivos Recém Criados

```
✅ RESUMO_FINAL.md        → Seu resumo executivo
✅ DEBUG_REPORT.md        → Relatório técnico
✅ GUIA_DEBUGGING.md      → Guia prático completo
✅ DEBUGGING_COMPLETO.md  → Status detalhado
✅ ANALISE_CODIGO.md      → Análise da arquitetura
```

---

## 🎯 To-Do Próximas Ações

- [ ] Verificar `.env` e credenciais Supabase
- [ ] Testar login em `/auth`
- [ ] Acessar painel `/admin`
- [ ] Fazer `npm run build` e testar
- [ ] Revisar dados de produtos em `/data/catalog.ts`
- [ ] Testar todas as rotas principais
- [ ] Commit inicial no Git

---

## 💡 Tips Rápidos

### Para não perder servidor:

```bash
npm run dev         # Este terminal deixar aberto
# Abrir outro terminal para outros comandos
```

### Para resetar tudo:

```bash
rm -r node_modules package-lock.json
npm install
npm run dev
```

### Para ver ajuda Vite:

```bash
npm run dev
# Depois no terminal, digitar 'h' + Enter
```

---

## 🚨 Erros Comuns & Fix Rápido

| Erro                  | Fix                                 |
| --------------------- | ----------------------------------- |
| Port 8080 in use      | `npm run dev -- --port 3000`        |
| Module not found      | Reiniciar VS Code ou servidor       |
| TypeScript errors     | `Ctrl+Shift+P` → TypeScript: Reload |
| Dark mode não aparece | Hard refresh (Ctrl+Shift+R)         |
| Preço não mostra      | Verificar hook `usePrices`          |

---

## 📱 Mobile Testing

```bash
# Acessar via rede local
http://192.168.150.106:8080/

# DevTools mobile emulation (F12)
# Ctrl+Shift+M ou Device toolbar icon
```

---

## 🔗 Links Úteis

- Projeto: `c:\Users\necta\OneDrive\Desktop\Thanda`
- GitHub: `https://github.com/LucasTI7/Thanda-teste`
- Docs: [GUIA_DEBUGGING.md](GUIA_DEBUGGING.md)

---

**Salve este arquivo para acesso rápido!** ⭐
