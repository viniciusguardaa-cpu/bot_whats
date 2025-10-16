# ❓ Perguntas Frequentes (FAQ)

## 📋 Geral

### O que é este sistema?
É um sistema completo de reserva de mesas para restaurantes, com interface web, API REST e banco de dados. Permite que clientes façam reservas e vejam a disponibilidade das mesas em tempo real.

### Quais tecnologias foram usadas?
- **Front-end**: HTML5, CSS3, JavaScript
- **Back-end**: Node.js, Express.js
- **Banco de Dados**: SQLite3
- **Comunicação**: REST API, JSON

### É gratuito?
Sim! Todas as tecnologias usadas são open-source e gratuitas.

---

## 🚀 Instalação e Configuração

### Preciso instalar algo antes de usar?
Sim, você precisa ter o **Node.js** instalado. Veja o arquivo `INSTALACAO.md` para instruções detalhadas.

### Como instalo o Node.js no Mac?
```bash
# Opção 1: Com Homebrew
brew install node

# Opção 2: Script automático
./instalar_node.sh

# Opção 3: Download manual
# Acesse: https://nodejs.org/
```

### Não tenho Homebrew. Como instalo?
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Como verifico se o Node.js está instalado?
```bash
node --version
npm --version
```

### Quais são as dependências do projeto?
- **express**: Framework web
- **sqlite3**: Driver do banco de dados
- **cors**: Permite comunicação entre front e back

### Como instalo as dependências?
```bash
npm install
```

---

## 🎯 Uso do Sistema

### Como inicio o servidor?
```bash
npm start
```

### Em qual URL acesso o sistema?
```
http://localhost:3000
```

### Posso usar a extensão Live Server do VS Code?
Sim, mas o servidor Node.js **DEVE** estar rodando (`npm start`) para a API funcionar.

### Como paro o servidor?
Pressione `Ctrl + C` no terminal onde o servidor está rodando.

### Quantas mesas estão disponíveis?
O sistema vem pré-configurado com **10 mesas** (numeradas de 1 a 10).

### Como adiciono mais mesas?
Edite o arquivo `server.js` na função `inserirMesasIniciais()` e altere o loop:
```javascript
for (let i = 1; i <= 20; i++) {  // Aumentar para 20 mesas
    stmt.run(i, 'disponivel');
}
```

### Os dados são salvos permanentemente?
Sim! As reservas ficam salvas no arquivo `reservas.db` mesmo após fechar o servidor.

### Como reseto o banco de dados?
```bash
rm reservas.db
npm start
```

---

## 🔧 Problemas Comuns

### "npm: command not found"
**Causa**: Node.js não está instalado.
**Solução**: Instale o Node.js (veja acima).

### "Porta 3000 já está em uso"
**Causa**: Outro processo está usando a porta 3000.
**Solução**:
```bash
# Encontrar processo
lsof -i :3000

# Matar processo (substitua PID)
kill -9 PID
```

### "Cannot find module 'express'"
**Causa**: Dependências não foram instaladas.
**Solução**:
```bash
npm install
```

### "EACCES: permission denied"
**Causa**: Falta de permissão para executar.
**Solução**:
```bash
chmod +x instalar_node.sh
```

### Banco de dados corrompido
**Causa**: Arquivo `reservas.db` está danificado.
**Solução**:
```bash
rm reservas.db
npm start
```

### Página não carrega no navegador
**Causas possíveis**:
1. Servidor não está rodando → Execute `npm start`
2. URL errada → Use `http://localhost:3000`
3. Firewall bloqueando → Verifique configurações

### Erro "fetch failed" no console
**Causa**: Front-end não consegue se comunicar com o back-end.
**Solução**: Verifique se o servidor está rodando na porta 3000.

### Reserva não está sendo salva
**Causas possíveis**:
1. Servidor não está rodando
2. Banco de dados corrompido
3. Dados inválidos no formulário

**Solução**: Verifique o console do navegador (F12) e os logs do servidor.

---

## 🎨 Personalização

### Como mudo as cores da interface?
Edite o arquivo `index.html` na seção `<style>`. Procure por:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Como adiciono mais campos no formulário?
1. Adicione o campo HTML no formulário
2. Capture o valor no JavaScript
3. Adicione a coluna no banco de dados (arquivo `server.js`)
4. Atualize a lógica de inserção

### Posso mudar a porta do servidor?
Sim! Edite `server.js`:
```javascript
const PORT = 3000;  // Mude para outra porta
```

### Como adiciono autenticação?
Você precisará implementar:
1. Sistema de login/registro
2. Sessões ou JWT tokens
3. Middleware de autenticação
4. Proteção de rotas

---

## 📊 API

### Como testo a API?
Veja o arquivo `TESTES_API.md` para exemplos completos.

### Quais são os endpoints disponíveis?
```
GET    /api/mesas              - Lista todas as mesas
GET    /api/mesas/:numero      - Busca mesa específica
POST   /api/reservas           - Cria nova reserva
GET    /api/reservas/:telefone - Consulta por telefone
DELETE /api/reservas/:numero   - Cancela reserva
GET    /api/proxima-mesa       - Próxima mesa disponível
```

### Como faço uma requisição POST?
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

### A API retorna qual formato?
JSON. Exemplo:
```json
{
  "mensagem": "Reserva realizada com sucesso!",
  "numero_mesa": 1,
  "nome_cliente": "João Silva"
}
```

### Posso acessar a API de outro aplicativo?
Sim! A API está configurada com CORS, permitindo requisições de qualquer origem.

---

## 🔐 Segurança

### O sistema é seguro?
Este é um projeto de demonstração/aprendizado. Para produção, você deve adicionar:
- Autenticação de usuários
- Validação mais rigorosa
- Sanitização de inputs
- HTTPS
- Rate limiting
- Proteção contra SQL injection (já implementado com prepared statements)

### Como adiciono HTTPS?
Você precisará de um certificado SSL e configurar o Express para usar HTTPS.

### Os dados estão protegidos?
O banco de dados SQLite é local. Para maior segurança:
- Use senhas criptografadas
- Implemente autenticação
- Configure backups automáticos

---

## 📱 Acesso Remoto

### Posso acessar de outro computador?
Sim! Na mesma rede:
1. Descubra seu IP: `ifconfig | grep "inet "`
2. Acesse: `http://SEU_IP:3000`

### Como disponibilizo na internet?
Você precisará:
1. Servidor com IP público (VPS, AWS, etc.)
2. Domínio (opcional)
3. Configurar firewall
4. Usar HTTPS

### Posso usar em um celular?
Sim! Se estiver na mesma rede Wi-Fi, acesse pelo IP do computador.

---

## 💾 Banco de Dados

### Onde ficam os dados?
No arquivo `reservas.db` na pasta do projeto.

### Posso usar outro banco de dados?
Sim! Você pode migrar para:
- MySQL
- PostgreSQL
- MongoDB
- MariaDB

Mas precisará modificar o código do `server.js`.

### Como faço backup?
```bash
cp reservas.db reservas_backup.db
```

### Como vejo os dados do banco?
```bash
sqlite3 reservas.db "SELECT * FROM mesas;"
```

### Posso exportar para Excel?
Sim! Use ferramentas como:
- DB Browser for SQLite
- Scripts de conversão SQL → CSV

---

## 🚀 Performance

### Quantas reservas o sistema suporta?
SQLite suporta milhões de registros, mas para alto volume considere:
- PostgreSQL ou MySQL
- Cache (Redis)
- Load balancing

### O sistema é rápido?
Sim! Para uso local/pequeno porte é muito rápido. SQLite é otimizado para leitura.

### Posso ter múltiplos usuários simultâneos?
Sim! O Express suporta múltiplas conexões. SQLite tem limitações para escrita simultânea.

---

## 📚 Aprendizado

### Sou iniciante, por onde começo?
1. Leia `COMECE_AQUI.txt`
2. Leia `INICIO_RAPIDO.md`
3. Execute o sistema
4. Leia `FLUXO_SISTEMA.md` para entender como funciona
5. Experimente modificar o código

### Como funciona a comunicação front-back?
Veja o arquivo `FLUXO_SISTEMA.md` para uma explicação detalhada com diagramas.

### Onde aprendo mais sobre as tecnologias?
- **Node.js**: https://nodejs.org/docs
- **Express**: https://expressjs.com/
- **SQLite**: https://www.sqlite.org/docs.html
- **JavaScript**: https://developer.mozilla.org/

### Posso usar este projeto para aprender?
Sim! O código está bem documentado e organizado para fins educacionais.

---

## 🛠️ Desenvolvimento

### Como adiciono novas funcionalidades?
1. Planeje a funcionalidade
2. Adicione a rota no `server.js` (se necessário)
3. Atualize o front-end em `index.html`
4. Teste a integração

### Posso contribuir com melhorias?
Claro! Algumas ideias:
- Sistema de cancelamento pelo cliente
- Notificações por email/SMS
- Painel administrativo
- Histórico de reservas
- Sistema de avaliações
- Integração com calendário

### Como debugo o código?
- **Front-end**: Console do navegador (F12)
- **Back-end**: Logs no terminal onde o servidor está rodando
- **Banco**: `sqlite3 reservas.db`

---

## 📞 Suporte

### Onde encontro mais ajuda?
- Leia a documentação completa em `README.md`
- Veja o fluxo do sistema em `FLUXO_SISTEMA.md`
- Consulte os comandos em `COMANDOS.txt`
- Teste a API com `TESTES_API.md`

### O sistema não está funcionando!
1. Verifique se Node.js está instalado: `node --version`
2. Verifique se as dependências foram instaladas: `npm install`
3. Verifique se o servidor está rodando: `npm start`
4. Verifique o console do navegador (F12) para erros
5. Verifique os logs do servidor no terminal

---

## 🎯 Casos de Uso

### Para quem é este sistema?
- Restaurantes pequenos/médios
- Bares e cafés
- Espaços de coworking
- Salões de eventos
- Qualquer negócio que precise gerenciar reservas

### Posso usar comercialmente?
Sim, mas recomendo adicionar mais recursos de segurança e escalabilidade.

### Preciso de conhecimento técnico para usar?
Para **usar**: Não, basta seguir o guia de instalação.
Para **modificar**: Sim, conhecimento básico de HTML/JavaScript/Node.js.

---

**Não encontrou sua pergunta? Leia a documentação completa em `README.md`!** 📚
