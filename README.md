# 🍽️ Sistema de Reserva de Mesas

Sistema completo de reserva de mesas com arquitetura organizada em camadas.

## 📁 Estrutura do Projeto

```
📁 untitled folder/
│
├── 📁 frontend/                 # Front-end (Interface do Usuário)
│   └── index.html              # Página principal (HTML + CSS + JS)
│
├── 📁 backend/                  # Back-end (Servidor e API)
│   └── server.js               # Servidor Node.js + Express + API REST
│
├── 📁 database/                 # Banco de Dados
│   └── reservas.db             # SQLite (criado automaticamente)
│
├── 📁 docs/                     # Documentação
│   ├── LEIA-ME-PRIMEIRO.txt    # Guia inicial
│   ├── COMECE_AQUI.txt         # Visão geral
│   ├── INICIO_RAPIDO.md        # Início rápido
│   ├── FLUXO_SISTEMA.md        # Como funciona
│   ├── RESUMO_VISUAL.md        # Diagramas
│   ├── INSTALACAO.md           # Instalação
│   ├── TESTES_API.md           # Testes
│   ├── COMANDOS.txt            # Comandos úteis
│   ├── FAQ.md                  # Perguntas frequentes
│   └── dados_teste.json        # Dados de teste
│
├── 📄 package.json             # Configuração Node.js
├── 📄 .gitignore               # Arquivos ignorados
├── 📄 instalar_node.sh         # Script de instalação
└── 📄 README.md                # Este arquivo
```

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                      👤 USUÁRIO                             │
│                  (Navegador Web)                            │
└─────────────────────────────────────────────────────────────┘
                            ↕️
┌─────────────────────────────────────────────────────────────┐
│                   🎨 FRONT-END                              │
│                   frontend/index.html                       │
│  ┌─────────────┬─────────────┬─────────────────────────┐   │
│  │    HTML     │     CSS     │      JavaScript         │   │
│  │ Estrutura   │  Estilo     │  Lógica + Fetch API    │   │
│  └─────────────┴─────────────┴─────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕️ HTTP/JSON
┌─────────────────────────────────────────────────────────────┐
│                   ⚙️ BACK-END                               │
│                   backend/server.js                         │
│  ┌─────────────┬─────────────┬─────────────────────────┐   │
│  │  Node.js    │  Express    │    REST API             │   │
│  │  Runtime    │  Framework  │  6 Endpoints            │   │
│  └─────────────┴─────────────┴─────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕️ SQL
┌─────────────────────────────────────────────────────────────┐
│                💾 BANCO DE DADOS                            │
│                database/reservas.db                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              SQLite - Tabela: mesas                 │   │
│  │  • 10 mesas (numeradas de 1 a 10)                  │   │
│  │  • Status: disponível / reservada                  │   │
│  │  • Dados: cliente, telefone, data, hora, pessoas   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Como Iniciar

### 1️⃣ Instalar Node.js (se não tiver)
```bash
brew install node
# OU
./instalar_node.sh
```

### 2️⃣ Instalar Dependências
```bash
npm install
```

### 3️⃣ Iniciar Servidor
```bash
npm start
```

### 4️⃣ Acessar no Navegador
```
http://localhost:3000
```

## ✨ Funcionalidades

- ✅ Fazer reserva de mesa
- ✅ Ver status de todas as mesas (disponível/reservada)
- ✅ Consultar reservas por telefone
- ✅ Atualização automática a cada 10 segundos
- ✅ Interface moderna e responsiva
- ✅ API REST completa
- ✅ Dados persistentes

## 🔧 Tecnologias

- **Front-end**: HTML5, CSS3, JavaScript (Vanilla)
- **Back-end**: Node.js, Express.js
- **Banco de Dados**: SQLite3
- **API**: REST (JSON)

## 📡 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/mesas` | Lista todas as mesas |
| GET | `/api/mesas/:numero` | Busca mesa específica |
| POST | `/api/reservas` | Cria nova reserva |
| GET | `/api/reservas/:telefone` | Consulta reservas por telefone |
| DELETE | `/api/reservas/:numero_mesa` | Cancela reserva |
| GET | `/api/proxima-mesa` | Busca próxima mesa disponível |

## 📚 Documentação

Para mais informações, consulte os arquivos na pasta `docs/`:

- **Início Rápido**: `docs/INICIO_RAPIDO.md`
- **Como Funciona**: `docs/FLUXO_SISTEMA.md`
- **Perguntas Frequentes**: `docs/FAQ.md`
- **Comandos Úteis**: `docs/COMANDOS.txt`

## 🛠️ Comandos Úteis

```bash
# Iniciar servidor
npm start

# Modo desenvolvimento (auto-reload)
npm run dev

# Parar servidor
Ctrl + C
```

## 📂 Organização das Camadas

### **Frontend** (`frontend/`)
Responsável pela interface visual e experiência do usuário.
- Formulários de reserva
- Exibição de status das mesas
- Consulta de reservas
- Comunicação com API via fetch

### **Backend** (`backend/`)
Responsável pela lógica de negócio e API.
- Servidor Express
- Rotas da API REST
- Validação de dados
- Integração com banco de dados

### **Database** (`database/`)
Responsável pelo armazenamento de dados.
- Banco SQLite
- Tabela de mesas
- Persistência de reservas

## 🎯 Fluxo de Dados

1. **Usuário** preenche formulário no navegador
2. **Frontend** envia requisição HTTP para API
3. **Backend** valida e processa os dados
4. **Database** armazena/consulta informações
5. **Backend** retorna resposta em JSON
6. **Frontend** atualiza a interface

## 🆘 Suporte

Consulte a documentação completa em `docs/` ou veja o FAQ em `docs/FAQ.md`.

---

**Desenvolvido com ❤️ para facilitar o gerenciamento de reservas de mesas**
