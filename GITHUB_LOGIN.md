# 🔐 Como Logar no GitHub e Fazer Push

## 🛠️ Passo 0: Instalar Ferramentas Necessárias

### Instalar Xcode Command Line Tools (Necessário!)

```bash
xcode-select --install
```

Isso abrirá uma janela. Clique em **"Install"** e aguarde a instalação.

---

## 🎯 Método 1: Personal Access Token (Recomendado)

### **Passo 1: Criar Token no GitHub**

1. **Acesse:** https://github.com/settings/tokens
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Preencha:
   - **Note:** `sistema-reserva-mesas-mac`
   - **Expiration:** 90 days (ou No expiration)
4. **Marque os escopos:**
   - ✅ `repo` (Full control of private repositories)
   - ✅ `workflow` (Update GitHub Action workflows)
5. Clique em **"Generate token"**
6. **⚠️ COPIE O TOKEN!** (Exemplo: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`)

---

### **Passo 2: Configurar Git**

```bash
# Configure seu nome (substitua "Seu Nome")
git config --global user.name "Seu Nome"

# Configure seu email do GitHub
git config --global user.email "seu.email@exemplo.com"

# Verificar configuração
git config --list
```

---

### **Passo 3: Inicializar e Fazer Push**

```bash
# 1. Navegar para a pasta do projeto
cd "/Users/viniciusg./Documents/untitled folder"

# 2. Inicializar Git
git init

# 3. Adicionar arquivos
git add .

# 4. Fazer commit
git commit -m "🎉 Initial commit: Sistema de Reserva de Mesas completo"

# 5. Criar repositório no GitHub (via navegador)
# Acesse: https://github.com/new
# Nome: sistema-reserva-mesas
# NÃO marque "Initialize with README"

# 6. Adicionar remote (substitua SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/sistema-reserva-mesas.git

# 7. Renomear branch para main
git branch -M main

# 8. Fazer push (vai pedir credenciais)
git push -u origin main
```

---

### **Passo 4: Quando Pedir Credenciais**

Quando executar `git push`, o Git vai pedir:

```
Username for 'https://github.com': SEU_USUARIO
Password for 'https://SEU_USUARIO@github.com': 
```

**⚠️ IMPORTANTE:**
- **Username:** Digite seu nome de usuário do GitHub
- **Password:** Cole o **TOKEN** (não sua senha!)
  - O token é algo como: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

---

### **Passo 5: Salvar Credenciais (Opcional)**

Para não precisar digitar toda vez:

```bash
# Salvar credenciais no Keychain do macOS
git config --global credential.helper osxkeychain
```

Após isso, você só precisará digitar o token uma vez!

---

## 🎯 Método 2: SSH (Mais Seguro)

### **Passo 1: Gerar Chave SSH**

```bash
# Gerar chave SSH (substitua seu email)
ssh-keygen -t ed25519 -C "seu.email@exemplo.com"

# Pressione Enter 3 vezes (aceita padrões)
```

---

### **Passo 2: Copiar Chave Pública**

```bash
# Copiar chave para clipboard
pbcopy < ~/.ssh/id_ed25519.pub

# OU ver a chave
cat ~/.ssh/id_ed25519.pub
```

---

### **Passo 3: Adicionar Chave no GitHub**

1. **Acesse:** https://github.com/settings/keys
2. Clique em **"New SSH key"**
3. **Title:** `Mac - Sistema Reservas`
4. **Key:** Cole a chave copiada
5. Clique em **"Add SSH key"**

---

### **Passo 4: Testar Conexão**

```bash
ssh -T git@github.com
```

Deve aparecer:
```
Hi SEU_USUARIO! You've successfully authenticated...
```

---

### **Passo 5: Usar SSH para Push**

```bash
# Usar URL SSH em vez de HTTPS
git remote add origin git@github.com:SEU_USUARIO/sistema-reserva-mesas.git

# Fazer push
git push -u origin main
```

---

## 🔄 Comandos Completos (Método Token)

```bash
# 1. Instalar Xcode tools (se necessário)
xcode-select --install

# 2. Configurar Git
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"
git config --global credential.helper osxkeychain

# 3. Inicializar projeto
cd "/Users/viniciusg./Documents/untitled folder"
git init
git add .
git commit -m "🎉 Initial commit: Sistema de Reserva de Mesas completo"

# 4. Conectar ao GitHub (substitua SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/sistema-reserva-mesas.git
git branch -M main

# 5. Fazer push (vai pedir username e token)
git push -u origin main
```

---

## 📝 Criar Repositório no GitHub

### Via Navegador:

1. **Acesse:** https://github.com/new
2. **Repository name:** `sistema-reserva-mesas`
3. **Description:** `Sistema completo de reserva de mesas com Node.js, Express e SQLite`
4. **Public** ou **Private** (sua escolha)
5. **NÃO** marque:
   - ❌ Add a README file
   - ❌ Add .gitignore
   - ❌ Choose a license
6. Clique em **"Create repository"**

---

## 🔐 Onde Guardar o Token

### Opção 1: Keychain do macOS (Automático)
```bash
git config --global credential.helper osxkeychain
```

### Opção 2: Arquivo de Texto (Seguro)
Salve em um gerenciador de senhas como:
- 1Password
- LastPass
- Bitwarden
- Keychain Access (macOS)

**⚠️ NUNCA:**
- Compartilhe o token
- Comite o token no código
- Deixe em arquivo de texto comum

---

## 🆘 Problemas Comuns

### "xcode-select: command not found"
```bash
# Instalar Xcode Command Line Tools
xcode-select --install
```

### "remote: Support for password authentication was removed"
- Você está usando senha em vez de token
- Use o **Personal Access Token** como senha

### "Permission denied (publickey)"
- Problema com SSH
- Use o método HTTPS com token

### "fatal: remote origin already exists"
```bash
# Remover remote existente
git remote remove origin

# Adicionar novamente
git remote add origin URL_DO_REPOSITORIO
```

### Token expirou
1. Gere um novo token no GitHub
2. Use o novo token ao fazer push

---

## ✅ Checklist

- [ ] Xcode Command Line Tools instalado
- [ ] Git configurado (nome e email)
- [ ] Token do GitHub criado e copiado
- [ ] Repositório criado no GitHub
- [ ] `git init` executado
- [ ] `git add .` executado
- [ ] `git commit` executado
- [ ] `git remote add origin` executado
- [ ] `git push` executado com sucesso

---

## 🎯 Resumo Rápido

```bash
# 1. Instalar ferramentas
xcode-select --install

# 2. Configurar Git
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# 3. Criar token no GitHub
# https://github.com/settings/tokens

# 4. Inicializar e push
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/SEU_USUARIO/repo.git
git branch -M main
git push -u origin main
# Username: seu_usuario
# Password: seu_token_aqui
```

---

## 📚 Próximos Passos

Após o primeiro push:

```bash
# Fazer mudanças no código
# ...

# Adicionar e commitar
git add .
git commit -m "Descrição da mudança"

# Enviar para GitHub
git push
```

---

**Pronto! Agora você pode fazer push diretamente do terminal! 🚀**
