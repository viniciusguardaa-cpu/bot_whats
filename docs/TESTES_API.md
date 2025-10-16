# 🧪 Testando a API

Este guia mostra como testar cada endpoint da API manualmente.

---

## 📋 Pré-requisito

O servidor deve estar rodando:
```bash
npm start
```

---

## 🔍 Testando com o Navegador

### 1. Listar Todas as Mesas
```
http://localhost:3000/api/mesas
```
**Resultado esperado:**
```json
[
  {
    "id": 1,
    "numero_mesa": 1,
    "status": "disponivel",
    "nome_cliente": null,
    "telefone": null,
    "data_reserva": null,
    "hora_reserva": null,
    "numero_pessoas": null
  },
  ...
]
```

### 2. Ver Mesa Específica
```
http://localhost:3000/api/mesas/1
```

### 3. Buscar Próxima Mesa Disponível
```
http://localhost:3000/api/proxima-mesa
```

---

## 🧪 Testando com cURL (Terminal)

### 1. Listar Mesas
```bash
curl http://localhost:3000/api/mesas
```

### 2. Fazer Reserva
```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "numero_mesa": 1,
    "nome_cliente": "João Silva",
    "telefone": "(11) 99999-9999",
    "data_reserva": "2024-10-25",
    "hora_reserva": "19:00",
    "numero_pessoas": 4
  }'
```

### 3. Consultar Reservas por Telefone
```bash
curl http://localhost:3000/api/reservas/(11)%2099999-9999
```

### 4. Cancelar Reserva (Liberar Mesa)
```bash
curl -X DELETE http://localhost:3000/api/reservas/1
```

---

## 🎯 Cenários de Teste

### Cenário 1: Reserva Bem-Sucedida
1. Verificar mesas disponíveis
2. Fazer reserva em mesa disponível
3. Verificar que mesa mudou para "reservada"
4. Consultar reserva pelo telefone

### Cenário 2: Tentativa de Reserva em Mesa Ocupada
1. Fazer primeira reserva na mesa 1
2. Tentar fazer segunda reserva na mesa 1
3. Deve retornar erro: "Mesa já está reservada"

### Cenário 3: Dados Inválidos
1. Tentar fazer reserva sem nome
2. Deve retornar erro: "Todos os campos são obrigatórios"

### Cenário 4: Mesa Inexistente
1. Tentar reservar mesa 99
2. Deve retornar erro: "Mesa não encontrada"

---

## 📊 Respostas da API

### ✅ Sucesso (200 OK)
```json
{
  "mensagem": "Reserva realizada com sucesso!",
  "numero_mesa": 1,
  "nome_cliente": "João Silva",
  "data_reserva": "2024-10-25",
  "hora_reserva": "19:00"
}
```

### ❌ Erro 400 (Bad Request)
```json
{
  "erro": "Todos os campos são obrigatórios"
}
```

### ❌ Erro 404 (Not Found)
```json
{
  "erro": "Mesa não encontrada"
}
```

### ❌ Erro 500 (Server Error)
```json
{
  "erro": "Erro ao buscar mesas"
}
```

---

## 🔄 Fluxo de Teste Completo

```bash
# 1. Listar mesas (todas disponíveis)
curl http://localhost:3000/api/mesas

# 2. Fazer reserva na mesa 1
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "numero_mesa": 1,
    "nome_cliente": "Maria Santos",
    "telefone": "(11) 98888-8888",
    "data_reserva": "2024-10-26",
    "hora_reserva": "20:00",
    "numero_pessoas": 2
  }'

# 3. Verificar que mesa 1 está reservada
curl http://localhost:3000/api/mesas/1

# 4. Consultar reservas do telefone
curl http://localhost:3000/api/reservas/(11)%2098888-8888

# 5. Buscar próxima mesa disponível (deve ser mesa 2)
curl http://localhost:3000/api/proxima-mesa

# 6. Cancelar reserva da mesa 1
curl -X DELETE http://localhost:3000/api/reservas/1

# 7. Verificar que mesa 1 voltou a estar disponível
curl http://localhost:3000/api/mesas/1
```

---

## 🛠️ Ferramentas Alternativas

### Postman
1. Baixe: https://www.postman.com/
2. Importe as requisições
3. Teste visualmente

### Insomnia
1. Baixe: https://insomnia.rest/
2. Crie requisições
3. Teste a API

### Thunder Client (VS Code)
1. Instale a extensão no VS Code
2. Crie requisições
3. Teste direto no editor

---

## 📝 Checklist de Testes

- [ ] Listar todas as mesas
- [ ] Ver mesa específica
- [ ] Fazer reserva válida
- [ ] Tentar reservar mesa ocupada
- [ ] Fazer reserva com dados inválidos
- [ ] Consultar reservas por telefone
- [ ] Buscar próxima mesa disponível
- [ ] Cancelar reserva
- [ ] Verificar persistência (reiniciar servidor)

---

## 🎓 Entendendo os Códigos HTTP

| Código | Significado | Quando Usar |
|--------|-------------|-------------|
| 200 | OK | Operação bem-sucedida |
| 400 | Bad Request | Dados inválidos |
| 404 | Not Found | Recurso não encontrado |
| 500 | Server Error | Erro no servidor |

---

**Teste cada endpoint para garantir que tudo está funcionando! 🚀**
