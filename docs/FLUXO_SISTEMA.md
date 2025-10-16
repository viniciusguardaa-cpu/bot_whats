# 🔄 Fluxo Completo do Sistema de Reservas

## 📊 Visão Geral da Arquitetura

```
┌─────────────────┐      HTTP/JSON      ┌─────────────────┐      SQL      ┌─────────────────┐
│                 │ ─────────────────> │                 │ ───────────> │                 │
│   FRONT-END     │                     │    BACK-END     │              │  BANCO DE DADOS │
│  (index.html)   │ <───────────────── │   (server.js)   │ <─────────── │  (reservas.db)  │
│                 │      Resposta       │                 │   Resultado  │                 │
└─────────────────┘                     └─────────────────┘              └─────────────────┘
```

---

## 1️⃣ FRONT-END (index.html)

### O que faz:
- Interface visual que o usuário vê e interage
- Formulários para fazer reservas
- Exibição do status das mesas
- Consulta de reservas

### Tecnologias:
- **HTML**: Estrutura da página
- **CSS**: Estilização e design
- **JavaScript**: Lógica e comunicação com API

### Principais Funções JavaScript:

#### `carregarMesas()`
```javascript
// Busca todas as mesas do servidor
fetch('http://localhost:3000/api/mesas')
  .then(response => response.json())
  .then(mesas => {
    // Exibe as mesas na tela
  });
```

#### `formReserva.submit`
```javascript
// Envia dados da reserva para o servidor
fetch('http://localhost:3000/api/reservas', {
  method: 'POST',
  body: JSON.stringify(dados)
})
```

---

## 2️⃣ BACK-END (server.js)

### O que faz:
- Recebe requisições do front-end
- Processa a lógica de negócio
- Valida dados
- Comunica com o banco de dados
- Retorna respostas em JSON

### Tecnologias:
- **Node.js**: Ambiente de execução JavaScript
- **Express**: Framework web para criar a API
- **SQLite3**: Driver para banco de dados
- **CORS**: Permite comunicação entre front e back

### Principais Rotas da API:

#### GET `/api/mesas`
```javascript
// Lista todas as mesas
db.all('SELECT * FROM mesas ORDER BY numero_mesa')
```
**Retorna:**
```json
[
  {
    "id": 1,
    "numero_mesa": 1,
    "status": "disponivel",
    "nome_cliente": null,
    ...
  }
]
```

#### POST `/api/reservas`
```javascript
// Cria uma nova reserva
1. Valida dados recebidos
2. Verifica se mesa está disponível
3. Atualiza status da mesa para 'reservada'
4. Salva dados do cliente
```
**Recebe:**
```json
{
  "numero_mesa": 1,
  "nome_cliente": "João Silva",
  "telefone": "(11) 99999-9999",
  "data_reserva": "2024-10-20",
  "hora_reserva": "19:00",
  "numero_pessoas": 4
}
```

#### GET `/api/reservas/:telefone`
```javascript
// Busca reservas por telefone
db.all('SELECT * FROM mesas WHERE telefone = ?', [telefone])
```

---

## 3️⃣ BANCO DE DADOS (reservas.db)

### O que faz:
- Armazena dados permanentemente
- Mantém informações das mesas
- Guarda histórico de reservas

### Tecnologia:
- **SQLite**: Banco de dados leve e local (arquivo único)

### Estrutura da Tabela `mesas`:

```sql
CREATE TABLE mesas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    numero_mesa INTEGER UNIQUE NOT NULL,
    status TEXT DEFAULT 'disponivel',
    nome_cliente TEXT,
    telefone TEXT,
    data_reserva TEXT,
    hora_reserva TEXT,
    numero_pessoas INTEGER
)
```

### Estados da Mesa:

**Mesa Disponível:**
```sql
numero_mesa: 1
status: 'disponivel'
nome_cliente: NULL
telefone: NULL
data_reserva: NULL
hora_reserva: NULL
numero_pessoas: NULL
```

**Mesa Reservada:**
```sql
numero_mesa: 1
status: 'reservada'
nome_cliente: 'João Silva'
telefone: '(11) 99999-9999'
data_reserva: '2024-10-20'
hora_reserva: '19:00'
numero_pessoas: 4
```

---

## 🔄 Fluxo Completo: Fazer uma Reserva

### Passo a Passo:

1. **Usuário preenche formulário** (Front-end)
   ```
   Mesa: 5
   Nome: Maria Santos
   Telefone: (11) 98888-8888
   Data: 2024-10-25
   Hora: 20:00
   Pessoas: 2
   ```

2. **JavaScript captura dados e envia** (Front-end)
   ```javascript
   fetch('http://localhost:3000/api/reservas', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(dados)
   })
   ```

3. **Servidor recebe requisição** (Back-end)
   ```javascript
   app.post('/api/reservas', (req, res) => {
     // Extrai dados do body
     const { numero_mesa, nome_cliente, ... } = req.body;
   })
   ```

4. **Valida dados** (Back-end)
   ```javascript
   if (!numero_mesa || !nome_cliente || ...) {
     return res.status(400).json({ erro: 'Campos obrigatórios' });
   }
   ```

5. **Verifica disponibilidade** (Back-end → Banco)
   ```javascript
   db.get('SELECT * FROM mesas WHERE numero_mesa = ?', [numero_mesa])
   ```

6. **Banco retorna dados da mesa** (Banco → Back-end)
   ```json
   { "numero_mesa": 5, "status": "disponivel", ... }
   ```

7. **Se disponível, atualiza mesa** (Back-end → Banco)
   ```javascript
   db.run(`UPDATE mesas 
           SET status = 'reservada', 
               nome_cliente = ?, 
               telefone = ?, ...
           WHERE numero_mesa = ?`)
   ```

8. **Banco confirma atualização** (Banco → Back-end)
   ```
   Linhas afetadas: 1
   ```

9. **Servidor envia resposta** (Back-end → Front-end)
   ```json
   {
     "mensagem": "Reserva realizada com sucesso!",
     "numero_mesa": 5,
     "nome_cliente": "Maria Santos",
     "data_reserva": "2024-10-25",
     "hora_reserva": "20:00"
   }
   ```

10. **JavaScript atualiza interface** (Front-end)
    ```javascript
    mostrarMensagem('✅ Reserva realizada com sucesso!', 'success');
    carregarMesas(); // Atualiza lista de mesas
    ```

---

## 🔍 Fluxo Completo: Consultar Reservas

1. **Usuário digita telefone** → Front-end
2. **JavaScript faz requisição GET** → Back-end
3. **Servidor busca no banco** → Banco de Dados
4. **Banco retorna reservas** → Back-end
5. **Servidor envia JSON** → Front-end
6. **JavaScript exibe reservas** → Usuário vê na tela

---

## 📡 Protocolo de Comunicação

### HTTP Request (Front → Back)
```http
POST /api/reservas HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "numero_mesa": 1,
  "nome_cliente": "João",
  ...
}
```

### HTTP Response (Back → Front)
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "mensagem": "Reserva realizada com sucesso!",
  ...
}
```

---

## 🎯 Resumo das Responsabilidades

| Camada | Responsabilidade |
|--------|------------------|
| **Front-end** | Interface, validação básica, exibição de dados |
| **Back-end** | Lógica de negócio, validação completa, segurança |
| **Banco de Dados** | Persistência, integridade dos dados |

---

## 💡 Conceitos Importantes

### REST API
- Comunicação entre front e back usando HTTP
- Métodos: GET (buscar), POST (criar), DELETE (remover)
- Formato: JSON

### JSON (JavaScript Object Notation)
```json
{
  "chave": "valor",
  "numero": 123,
  "lista": [1, 2, 3]
}
```

### CORS (Cross-Origin Resource Sharing)
- Permite que front-end e back-end conversem
- Necessário quando estão em portas diferentes

### SQLite
- Banco de dados em arquivo único
- Não precisa de servidor separado
- Ideal para projetos pequenos/médios

---

## 🔐 Fluxo de Dados

```
USUÁRIO
   ↓ (preenche formulário)
FRONT-END (HTML/CSS/JS)
   ↓ (fetch/HTTP)
BACK-END (Node.js/Express)
   ↓ (SQL query)
BANCO DE DADOS (SQLite)
   ↓ (resultado)
BACK-END
   ↓ (JSON response)
FRONT-END
   ↓ (atualiza interface)
USUÁRIO (vê resultado)
```

---

**Este é o fluxo completo do sistema! Cada parte trabalha em conjunto para criar uma aplicação funcional.** 🚀
