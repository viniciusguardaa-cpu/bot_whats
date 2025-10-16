# ⚡ Início Rápido - 3 Passos

## 📋 Pré-requisito

Você precisa ter o **Node.js** instalado. Se não tiver:

```bash
# Mac (com Homebrew)
brew install node

# Ou baixe em: https://nodejs.org/
```

---

## 🚀 Como Iniciar

### 1️⃣ Abra o Terminal nesta pasta

```bash
cd "/Users/viniciusg./Documents/untitled folder"
```

### 2️⃣ Instale as dependências

```bash
npm install
```

### 3️⃣ Inicie o servidor

```bash
npm start
```

### 4️⃣ Abra no navegador

```
http://localhost:3000
```

---

## ✅ Pronto! O sistema está funcionando!

Você verá:
- ✅ Servidor rodando em http://localhost:3000
- ✅ Banco de dados criado automaticamente
- ✅ 10 mesas disponíveis (numeradas de 1 a 10)

---

## 🎯 Testando o Sistema

### Fazer uma Reserva:
1. Selecione uma mesa
2. Preencha: nome, telefone, data, hora, número de pessoas
3. Clique em "Reservar Mesa"
4. ✅ Sucesso! A mesa ficará vermelha (reservada)

### Consultar Reserva:
1. Digite seu telefone no campo de consulta
2. Clique em "Consultar Minhas Reservas"
3. Veja todas suas reservas

### Ver Status das Mesas:
- 🟢 **Verde** = Mesa disponível
- 🔴 **Vermelho** = Mesa reservada (mostra dados do cliente)

---

## 🛑 Parar o Servidor

No terminal onde o servidor está rodando:
```
Ctrl + C
```

---

## 📁 Arquivos do Projeto

```
📁 untitled folder/
├── 📄 index.html              ← Front-end (interface visual)
├── 📄 server.js               ← Back-end (API e lógica)
├── 📄 package.json            ← Configuração Node.js
├── 📄 reservas.db             ← Banco de dados (criado automaticamente)
├── 📄 README.md               ← Documentação completa
├── 📄 FLUXO_SISTEMA.md        ← Explicação do fluxo
├── 📄 INSTALACAO.md           ← Guia de instalação
└── 📄 INICIO_RAPIDO.md        ← Este arquivo
```

---

## 🔧 Comandos Úteis

```bash
# Ver se Node.js está instalado
node --version
npm --version

# Instalar dependências
npm install

# Iniciar servidor
npm start

# Parar servidor
Ctrl + C
```

---

## 🆘 Problemas?

### "npm: command not found"
→ Você precisa instalar o Node.js primeiro
→ Veja: `INSTALACAO.md`

### "Porta 3000 já está em uso"
```bash
# Encontrar processo
lsof -i :3000

# Matar processo
kill -9 [PID]
```

### Banco de dados corrompido
```bash
# Deletar e reiniciar
rm reservas.db
npm start
```

---

## 📚 Quer Entender Melhor?

- **README.md** → Documentação completa
- **FLUXO_SISTEMA.md** → Como tudo funciona
- **INSTALACAO.md** → Instalação detalhada

---

## 💡 Dicas

1. **Atualização Automática**: As mesas atualizam sozinhas a cada 10 segundos
2. **Dados Persistentes**: Mesmo fechando o servidor, as reservas ficam salvas
3. **Múltiplos Acessos**: Várias pessoas podem acessar ao mesmo tempo
4. **Live Server**: Pode usar a extensão do VS Code, mas o servidor Node.js DEVE estar rodando

---

**Divirta-se testando o sistema! 🎉**
