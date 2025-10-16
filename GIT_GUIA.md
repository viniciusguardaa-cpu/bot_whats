# 🔧 Guia Git - Sistema de Reserva de Mesas

## 📋 Comandos para Subir o Projeto no Git

### 1️⃣ Inicializar Repositório Git

```bash
cd "/Users/viniciusg./Documents/untitled folder"
git init
```

### 2️⃣ Adicionar Todos os Arquivos

```bash
git add .
```

### 3️⃣ Fazer o Primeiro Commit

```bash
git commit -m "🎉 Initial commit: Sistema de Reserva de Mesas completo

- Arquitetura organizada em camadas (frontend, backend, database)
- Interface web moderna e responsiva
- API REST com 6 endpoints
- Banco de dados SQLite
- Documentação completa"
```

### 4️⃣ Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Nome do repositório: `sistema-reserva-mesas`
3. Descrição: `Sistema completo de reserva de mesas com Node.js, Express e SQLite`
4. **NÃO** marque "Initialize with README" (já temos um)
5. Clique em "Create repository"

### 5️⃣ Conectar ao Repositório Remoto

```bash
# Substitua SEU_USUARIO pelo seu nome de usuário do GitHub
git remote add origin https://github.com/SEU_USUARIO/sistema-reserva-mesas.git
```

### 6️⃣ Enviar para o GitHub

```bash
# Renomear branch para main (padrão do GitHub)
git branch -M main

# Enviar código
git push -u origin main
```

---

## 🔄 Comandos Git Úteis

### Verificar Status
```bash
git status
```

### Ver Histórico de Commits
```bash
git log
git log --oneline
git log --graph --oneline --all
```

### Adicionar Arquivos Específicos
```bash
git add frontend/index.html
git add backend/server.js
```

### Fazer Commit
```bash
git commit -m "Descrição da mudança"
```

### Enviar Mudanças
```bash
git push
```

### Atualizar do Repositório Remoto
```bash
git pull
```

### Ver Diferenças
```bash
git diff
git diff frontend/index.html
```

### Desfazer Mudanças
```bash
# Desfazer mudanças não commitadas
git checkout -- arquivo.js

# Desfazer último commit (mantém mudanças)
git reset --soft HEAD~1

# Desfazer último commit (descarta mudanças)
git reset --hard HEAD~1
```

---

## 🌿 Trabalhando com Branches

### Criar Nova Branch
```bash
git checkout -b feature/nova-funcionalidade
```

### Listar Branches
```bash
git branch
```

### Trocar de Branch
```bash
git checkout main
git checkout feature/nova-funcionalidade
```

### Mesclar Branches
```bash
# Voltar para main
git checkout main

# Mesclar feature
git merge feature/nova-funcionalidade
```

### Deletar Branch
```bash
git branch -d feature/nova-funcionalidade
```

---

## 📝 Boas Práticas de Commit

### Formato de Mensagem
```
tipo: descrição curta

Descrição mais detalhada (opcional)
```

### Tipos de Commit
- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `style:` Formatação, estilo
- `refactor:` Refatoração de código
- `test:` Testes
- `chore:` Tarefas de manutenção

### Exemplos
```bash
git commit -m "feat: adicionar sistema de cancelamento de reservas"
git commit -m "fix: corrigir validação de telefone"
git commit -m "docs: atualizar README com novas instruções"
git commit -m "refactor: reorganizar estrutura de pastas"
```

---

## 🔐 Configuração Inicial do Git

### Configurar Nome e Email
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"
```

### Ver Configurações
```bash
git config --list
```

---

## 📦 O que Será Enviado ao Git

### ✅ Arquivos que SERÃO enviados:
- `frontend/index.html` - Interface
- `backend/server.js` - Servidor
- `package.json` - Dependências
- `README.md` - Documentação
- `docs/*` - Toda documentação
- `.gitignore` - Configuração Git
- `database/.gitkeep` - Mantém pasta vazia

### ❌ Arquivos que NÃO serão enviados (`.gitignore`):
- `node_modules/` - Dependências (muito grande)
- `database/*.db` - Banco de dados (dados locais)
- `.DS_Store` - Arquivos do macOS
- `*.log` - Logs
- `.env` - Variáveis de ambiente

---

## 🚀 Fluxo de Trabalho Recomendado

```bash
# 1. Fazer mudanças no código
# (editar arquivos)

# 2. Ver o que mudou
git status
git diff

# 3. Adicionar mudanças
git add .

# 4. Fazer commit
git commit -m "feat: descrição da mudança"

# 5. Enviar para GitHub
git push
```

---

## 🔄 Clonar o Projeto em Outro Computador

```bash
# 1. Clonar repositório
git clone https://github.com/SEU_USUARIO/sistema-reserva-mesas.git

# 2. Entrar na pasta
cd sistema-reserva-mesas

# 3. Instalar dependências
npm install

# 4. Iniciar servidor
npm start
```

---

## 📊 Estrutura que Vai para o Git

```
📁 sistema-reserva-mesas/
├── 📁 frontend/
│   └── index.html
├── 📁 backend/
│   └── server.js
├── 📁 database/
│   └── .gitkeep          ← Mantém pasta vazia
├── 📁 docs/
│   └── (toda documentação)
├── package.json
├── .gitignore
├── README.md
└── outros arquivos...

❌ NÃO vai:
├── node_modules/         ← Muito grande
├── database/*.db         ← Dados locais
└── .DS_Store            ← Arquivo do sistema
```

---

## 🆘 Problemas Comuns

### "fatal: not a git repository"
```bash
# Inicialize o Git primeiro
git init
```

### "fatal: remote origin already exists"
```bash
# Remova o remote existente
git remote remove origin

# Adicione novamente
git remote add origin URL_DO_REPOSITORIO
```

### Arquivo grande demais
```bash
# Adicione ao .gitignore
echo "arquivo_grande.db" >> .gitignore
git rm --cached arquivo_grande.db
git commit -m "Remove arquivo grande"
```

### Conflitos ao fazer pull
```bash
# Ver conflitos
git status

# Editar arquivos conflitantes
# Depois:
git add .
git commit -m "Resolve conflitos"
```

---

## 📝 Checklist Antes de Fazer Push

- [ ] Código está funcionando
- [ ] Testes passando (se houver)
- [ ] Documentação atualizada
- [ ] `.gitignore` configurado
- [ ] Mensagem de commit descritiva
- [ ] Sem arquivos sensíveis (senhas, tokens)
- [ ] Sem `node_modules/`
- [ ] Sem arquivos de banco de dados

---

## 🎯 Comandos Completos para Primeira Vez

```bash
# 1. Inicializar Git
git init

# 2. Adicionar todos os arquivos
git add .

# 3. Primeiro commit
git commit -m "🎉 Initial commit: Sistema de Reserva de Mesas completo"

# 4. Criar repositório no GitHub (via web)
# https://github.com/new

# 5. Conectar ao GitHub (substitua SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/sistema-reserva-mesas.git

# 6. Enviar código
git branch -M main
git push -u origin main
```

---

## 🌟 README Sugerido para o GitHub

O arquivo `README.md` já está pronto e contém:
- ✅ Descrição do projeto
- ✅ Estrutura de pastas
- ✅ Como instalar
- ✅ Como usar
- ✅ Tecnologias
- ✅ API endpoints
- ✅ Screenshots (você pode adicionar)

---

**Pronto para subir seu projeto no GitHub! 🚀**
