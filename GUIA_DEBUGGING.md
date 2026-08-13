# 🐛 Guia de Debugging - Thanda Store

## 🚀 Iniciando o Ambiente de Debug

### Opção 1: VS Code Debugger (Recomendado)

1. **Abra o VS Code**
2. **Pressione `F5`** ou vá para **Run → Start Debugging**
3. **Selecione**: "Launch Chrome with Debugger"
4. **Chrome abrirá automaticamente** em `http://localhost:8080`

### Opção 2: Manual (Terminal)

```bash
# Terminal 1: Iniciar servidor
npm run dev

# Terminal 2: Chrome DevTools (F12)
# Acesse http://localhost:8080 e abra DevTools
```

---

## 🔧 Ferramentas de Debug

### Chrome DevTools (F12)

```
Console      → Ver logs e erros JavaScript
Sources      → Debugar código TypeScript
Network      → Monitorar requisições
Performance  → Medir performance
Application  → Verificar LocalStorage/Cookies
```

### VS Code Debugger

```
Breakpoints  → Clique à esquerda do número de linha
Step Over    → F10
Step Into    → F11
Step Out     → Shift+F11
Continue     → F5
```

### Terminal Commands

```bash
npm run lint              # Verificar erros de código
npx tsc --noEmit          # Checar tipos TypeScript
npm run format            # Formatar código
npm run build             # Testar build
```

---

## 🐛 Erros Comuns & Soluções

### Erro: "Cannot find module '@/...'"

**Solução**: Reiniciar VS Code ou o servidor

```bash
# Parar servidor (Ctrl+C)
npm run dev
```

### Erro: "Supabase credentials not found"

**Solução**: Verificar `.env`

```bash
# Criar .env na raiz do projeto
VITE_SUPABASE_URL=seu_url
VITE_SUPABASE_ANON_KEY=sua_key
```

### Erro: "Port 8080 already in use"

**Solução**: Usar outra porta

```bash
# No vite.config.ts ou linha de comando
npm run dev -- --port 3000
```

### Erro: TypeScript no editor

**Solução**: Selecionar TypeScript version

```
Ctrl+Shift+P → TypeScript: Select TypeScript Version
→ Use Workspace Version
```

---

## 📊 Debugging Específico por Arquivo

### ProductCard.tsx

```typescript
// Adicionar logging
console.log("Product:", product);
console.log("Price info:", data?.[product.id]);

// Breakpoint: Clique na linha para pausar execução
```

### Admin Page

```typescript
// Verificar dados de analytics
console.log("Stats:", data);

// Testar fetchStats
const result = await fetchStats({ data: { days: 7 } });
```

### Supabase Auth

```typescript
// Verificar sessão
const {
  data: { user },
} = await supabase.auth.getUser();
console.log("User:", user);

// Verificar tokens
const {
  data: { session },
} = await supabase.auth.getSession();
```

---

## 🔍 Debugging de Performance

### Medir tempo de carregamento

```javascript
// Chrome Console
performance.mark("start");
// ... ação ...
performance.mark("end");
performance.measure("meuTest", "start", "end");
```

### Verificar bundle size

```bash
npm run build
# Tamanho do build está em dist/
```

### Profilear componente React

```typescript
// Adicionar no console do Chrome
performance.mark("ComponentRender-start");
// Após render
performance.mark("ComponentRender-end");
```

---

## 🔐 Debugging de Autenticação

### Verificar login

```javascript
// Chrome Console
localStorage.getItem("sb-auth-token");
```

### Testar requisição autenticada

```javascript
// Chrome Console
const token = localStorage.getItem("sb-auth-token");
fetch("http://localhost:8080/api/admin/stats", {
  headers: { Authorization: `Bearer ${token}` },
});
```

### Reset de autenticação

```javascript
// Chrome Console
localStorage.clear();
sessionStorage.clear();
// Recarregar página
location.reload();
```

---

## 📡 Debugging de API

### Monitorar requisições (Chrome DevTools)

1. Abrir **Network tab**
2. Fazer ação no site
3. Ver requisições e respostas

### Testar API com REST Client

```http
### Buscar stats
GET http://localhost:8080/api/admin/stats
Authorization: Bearer YOUR_TOKEN
```

### Logs do servidor

```bash
# Terminal mostra logs em tempo real
[vite] server restarted
[vite] hmr update /src/routes/index.tsx
```

---

## 🎨 Debugging de Styling

### Verificar classes Tailwind

```javascript
// Chrome DevTools > Elements
// Inspecionar elemento e ver classes aplicadas
```

### Testar dark mode

```javascript
// Chrome Console
document.documentElement.classList.toggle("dark");
```

### Debug de layout

```bash
# Tailwind CSS IntelliSense extension (já instalada)
# Hover sobre classe Tailwind para ver código gerado
```

---

## 🧪 Debugging de Rotas

### Verificar rotas registradas

```javascript
// Chrome Console (se TanStack Dev Tools estiver ativo)
window.__ROUTER__; // Informações do router
```

### Testar navegação

```javascript
// Chrome Console
// Navigate to /colecoes
window.location.href = "/colecoes";
```

### Debugging de route params

```typescript
// Em um route component
const { slug } = Route.useParams();
console.log("Slug:", slug);
```

---

## 📝 Melhores Práticas de Debug

### ✅ DO's

- ✅ Use `console.log()` para valores
- ✅ Use breakpoints para pausar código
- ✅ Verifique Network tab para requisições
- ✅ Inspecione elementos no DevTools
- ✅ Use TypeScript strict mode

### ❌ DON'Ts

- ❌ Deixe `console.log()` em produção
- ❌ Não commite `.env` com dados sensíveis
- ❌ Não use `any` type em TypeScript
- ❌ Não ignore erros de console
- ❌ Não deixe `debugger` no código

---

## 🎯 Fluxo de Debug Recomendado

1. **Abrir DevTools** (F12)
2. **Ir para Console** e limpar
3. **Replicar o problema**
4. **Ler mensagens de erro** (se houver)
5. **Adicionar breakpoint** na linha de erro
6. **Recarregar** e pausar no breakpoint
7. **Inspeccionar variáveis** no panel à direita
8. **Step through** o código (F10/F11)
9. **Verificar Network** se for API
10. **Consultar logs** do servidor (terminal)

---

## 🚨 Hotkeys Úteis

| Tecla          | Função                      |
| -------------- | --------------------------- |
| `F12`          | Abrir DevTools              |
| `F5`           | Iniciar debug (VS Code)     |
| `Ctrl+Shift+D` | Abrir Debug (VS Code)       |
| `Ctrl+Shift+P` | Command Palette (VS Code)   |
| `F10`          | Step over                   |
| `F11`          | Step into                   |
| `Shift+F11`    | Step out                    |
| `Ctrl+R`       | Recarregar página           |
| `Ctrl+Shift+R` | Hard refresh (limpar cache) |
| `Ctrl+J`       | Abrir Console               |

---

## 📊 Exemplo de Debugging Passo-a-Passo

### Problema: Produto não está mostrando preço

1. **Abrir DevTools (F12)**
2. **Ir para Console**
3. **Adicionar breakpoint** em `ProductCard.tsx` linha 70 (onde price é exibido)
4. **Recarregar página**
5. **Pausará no breakpoint**
6. **Verificar variáveis**:
   - Hover em `data` para ver conteúdo
   - Expand `info` para verificar estrutura
   - Verificar se `price` não é `undefined`
7. **Ver chamada da função** em Stack Trace
8. **Verificar Network tab** para requisição de preços

---

## 💡 Tips Úteis

### Copiar objeto do console

```javascript
// Console
const data = {/* seu objeto */};
copy(data); // Agora está no clipboard
```

### Ver estrutura completa

```javascript
// Console
console.table(dados); // Visualizar em tabela
JSON.stringify(dados, null, 2); // Formatado
```

### Testar componente isolado

```javascript
// Console
// Se React DevTools estiver instalado
$r; // Referência ao componente selecionado
```

---

**Pronto para debugar! Se encontrar algum problema, use este guia como referência.** 🎯
