# 🍽️ Sistema de Reserva de Mesas

Sistema completo de reserva de mesas com front-end HTML, back-end Node.js e banco de dados SQLite.

## 📋 Funcionalidades

- ✅ Visualizar status de todas as mesas (disponível/reservada)
- ✅ Fazer reserva de mesa
- ✅ Consultar reservas por telefone
- ✅ Verificar disponibilidade em tempo real
- ✅ Interface intuitiva e responsiva
- ✅ Atualização automática a cada 10 segundos

## 🚀 Como Usar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Iniciar o Servidor

```bash
npm start
```

### 3. Acessar o Sistema

Abra seu navegador e acesse:
```
http://localhost:3000
```

## 🏗️ Estrutura do Projeto

```
📁 projeto/
├── 📄 index.html          # Front-end (interface do usuário)
├── 📄 server.js           # Back-end (API e servidor)
├── 📄 package.json        # Configuração do Node.js
├── 📄 README.md           # Documentação
└── 📄 reservas.db         # Banco de dados SQLite (criado automaticamente)
```

## 🔄 Fluxo do Sistema

### **FRONT-END (index.html)**
1. Usuário preenche formulário de reserva
2. JavaScript envia requisição para API
3. Recebe resposta e atualiza interface
4. Mostra status das mesas em tempo real

### **BACK-END (server.js)**
1. Recebe requisição HTTP do front-end
2. Valida dados recebidos
3. Consulta/atualiza banco de dados SQLite
4. Retorna resposta em JSON

### **BANCO DE DADOS (SQLite)**
1. Armazena informações das mesas
2. Guarda dados das reservas
3. Mantém status atualizado (disponível/reservada)

## 📡 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/mesas` | Lista todas as mesas |
| GET | `/api/mesas/:numero` | Busca mesa específica |
| POST | `/api/reservas` | Cria nova reserva |
| GET | `/api/reservas/:telefone` | Consulta reservas por telefone |
| DELETE | `/api/reservas/:numero_mesa` | Cancela reserva |
| GET | `/api/proxima-mesa` | Busca próxima mesa disponível |

## 💾 Estrutura do Banco de Dados

**Tabela: mesas**
```sql
- id (INTEGER PRIMARY KEY)
- numero_mesa (INTEGER UNIQUE)
- status (TEXT: 'disponivel' ou 'reservada')
- nome_cliente (TEXT)
- telefone (TEXT)
- data_reserva (TEXT)
- hora_reserva (TEXT)
- numero_pessoas (INTEGER)
```

## 🎨 Recursos do Front-end

- Design moderno com gradientes
- Cards coloridos para status das mesas
- Formulários validados
- Mensagens de sucesso/erro
- Atualização automática
- Responsivo (funciona em mobile)

## 🛠️ Tecnologias Utilizadas

- **Front-end**: HTML5, CSS3, JavaScript (Vanilla)
- **Back-end**: Node.js, Express.js
- **Banco de Dados**: SQLite3
- **Comunicação**: REST API, JSON

## 📝 Exemplo de Uso

1. **Fazer Reserva:**
   - Selecione uma mesa
   - Preencha seus dados
   - Escolha data e hora
   - Clique em "Reservar Mesa"

2. **Consultar Reserva:**
   - Digite seu telefone
   - Clique em "Consultar Minhas Reservas"
   - Veja todas suas reservas

3. **Ver Status:**
   - Cards verdes = mesas disponíveis
   - Cards vermelhos = mesas reservadas

## 🔧 Comandos Úteis

```bash
# Instalar dependências
npm install

# Iniciar servidor
npm start

# Modo desenvolvimento (com auto-reload)
npm run dev
```

## 📱 Usando com Live Server

Se preferir usar a extensão Live Server do VS Code:

1. Inicie o servidor Node.js: `npm start`
2. Abra o `index.html` com Live Server
3. O sistema funcionará normalmente

**Nota:** O servidor Node.js DEVE estar rodando na porta 3000 para a API funcionar.

## ⚠️ Importante

- O servidor deve estar rodando para o sistema funcionar
- O banco de dados é criado automaticamente na primeira execução
- As mesas são numeradas de 1 a 10
- Dados são persistidos no arquivo `reservas.db`

## 🎯 Próximos Passos (Melhorias Possíveis)

- [ ] Adicionar autenticação de usuários
- [ ] Implementar cancelamento de reservas pelo cliente
- [ ] Adicionar notificações por email/SMS
- [ ] Criar painel administrativo
- [ ] Adicionar histórico de reservas
- [ ] Implementar sistema de avaliações

---

**Desenvolvido para facilitar o gerenciamento de reservas de mesas** 🚀
