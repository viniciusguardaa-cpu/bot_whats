# 📦 Guia de Instalação

## ⚠️ Pré-requisitos

Você precisa instalar o Node.js no seu computador.

### Instalar Node.js no Mac

**Opção 1: Usando Homebrew (Recomendado)**
```bash
# Instalar Homebrew (se não tiver)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Instalar Node.js
brew install node

# Verificar instalação
node --version
npm --version
```

**Opção 2: Download Direto**
1. Acesse: https://nodejs.org/
2. Baixe a versão LTS (recomendada)
3. Execute o instalador
4. Siga as instruções na tela

## 🚀 Após Instalar o Node.js

### 1. Abra o Terminal na pasta do projeto

```bash
cd "/Users/viniciusg./Documents/untitled folder"
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o servidor

```bash
npm start
```

### 4. Acesse no navegador

```
http://localhost:3000
```

## ✅ Pronto!

Agora você pode usar o sistema de reservas normalmente.

---

## 🔄 Comandos Úteis

```bash
# Parar o servidor
Ctrl + C (no terminal)

# Reiniciar o servidor
npm start

# Ver logs em tempo real
npm start
```

## 🆘 Problemas Comuns

### Porta 3000 já está em uso
```bash
# Encontrar processo usando a porta
lsof -i :3000

# Matar o processo
kill -9 [PID]
```

### Erro ao instalar dependências
```bash
# Limpar cache do npm
npm cache clean --force

# Reinstalar
rm -rf node_modules package-lock.json
npm install
```

---

**Precisa de ajuda? Verifique o README.md para mais informações!**
