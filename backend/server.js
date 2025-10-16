const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Conectar ao banco de dados SQLite
const db = new sqlite3.Database(path.join(__dirname, '../database/reservas.db'), (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err);
    } else {
        console.log('✅ Conectado ao banco de dados SQLite');
        inicializarBanco();
    }
});

// Criar tabelas se não existirem
function inicializarBanco() {
    db.run(`
        CREATE TABLE IF NOT EXISTS mesas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            numero_mesa INTEGER UNIQUE NOT NULL,
            status TEXT DEFAULT 'disponivel',
            nome_cliente TEXT,
            telefone TEXT,
            data_reserva TEXT,
            hora_reserva TEXT,
            numero_pessoas INTEGER
        )
    `, (err) => {
        if (err) {
            console.error('Erro ao criar tabela:', err);
        } else {
            console.log('✅ Tabela de mesas criada/verificada');
            inserirMesasIniciais();
        }
    });
}

// Inserir mesas iniciais (1 a 10)
function inserirMesasIniciais() {
    const stmt = db.prepare('INSERT OR IGNORE INTO mesas (numero_mesa, status) VALUES (?, ?)');
    
    for (let i = 1; i <= 10; i++) {
        stmt.run(i, 'disponivel');
    }
    
    stmt.finalize(() => {
        console.log('✅ Mesas inicializadas (1 a 10)');
    });
}

// ROTAS DA API

// 1. Listar todas as mesas com status
app.get('/api/mesas', (req, res) => {
    db.all('SELECT * FROM mesas ORDER BY numero_mesa', [], (err, rows) => {
        if (err) {
            res.status(500).json({ erro: 'Erro ao buscar mesas' });
        } else {
            res.json(rows);
        }
    });
});

// 2. Verificar disponibilidade de uma mesa específica
app.get('/api/mesas/:numero', (req, res) => {
    const numero = req.params.numero;
    
    db.get('SELECT * FROM mesas WHERE numero_mesa = ?', [numero], (err, row) => {
        if (err) {
            res.status(500).json({ erro: 'Erro ao buscar mesa' });
        } else if (!row) {
            res.status(404).json({ erro: 'Mesa não encontrada' });
        } else {
            res.json(row);
        }
    });
});

// 3. Fazer uma reserva
app.post('/api/reservas', (req, res) => {
    const { numero_mesa, nome_cliente, telefone, data_reserva, hora_reserva, numero_pessoas } = req.body;
    
    // Validar dados
    if (!numero_mesa || !nome_cliente || !telefone || !data_reserva || !hora_reserva || !numero_pessoas) {
        return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
    }
    
    // Verificar se a mesa está disponível
    db.get('SELECT * FROM mesas WHERE numero_mesa = ?', [numero_mesa], (err, row) => {
        if (err) {
            return res.status(500).json({ erro: 'Erro ao verificar mesa' });
        }
        
        if (!row) {
            return res.status(404).json({ erro: 'Mesa não encontrada' });
        }
        
        if (row.status === 'reservada') {
            return res.status(400).json({ 
                erro: `Mesa ${numero_mesa} já está reservada para ${row.data_reserva} às ${row.hora_reserva}` 
            });
        }
        
        // Fazer a reserva
        db.run(
            `UPDATE mesas 
             SET status = 'reservada', 
                 nome_cliente = ?, 
                 telefone = ?, 
                 data_reserva = ?, 
                 hora_reserva = ?, 
                 numero_pessoas = ?
             WHERE numero_mesa = ?`,
            [nome_cliente, telefone, data_reserva, hora_reserva, numero_pessoas, numero_mesa],
            function(err) {
                if (err) {
                    res.status(500).json({ erro: 'Erro ao fazer reserva' });
                } else {
                    res.json({ 
                        mensagem: 'Reserva realizada com sucesso!',
                        numero_mesa,
                        nome_cliente,
                        data_reserva,
                        hora_reserva
                    });
                }
            }
        );
    });
});

// 4. Consultar reservas por telefone
app.get('/api/reservas/:telefone', (req, res) => {
    const telefone = req.params.telefone;
    
    db.all(
        'SELECT * FROM mesas WHERE telefone = ? ORDER BY data_reserva, hora_reserva',
        [telefone],
        (err, rows) => {
            if (err) {
                res.status(500).json({ erro: 'Erro ao buscar reservas' });
            } else {
                res.json(rows);
            }
        }
    );
});

// 5. Cancelar uma reserva (liberar mesa)
app.delete('/api/reservas/:numero_mesa', (req, res) => {
    const numero_mesa = req.params.numero_mesa;
    
    db.run(
        `UPDATE mesas 
         SET status = 'disponivel',
             nome_cliente = NULL,
             telefone = NULL,
             data_reserva = NULL,
             hora_reserva = NULL,
             numero_pessoas = NULL
         WHERE numero_mesa = ?`,
        [numero_mesa],
        function(err) {
            if (err) {
                res.status(500).json({ erro: 'Erro ao cancelar reserva' });
            } else if (this.changes === 0) {
                res.status(404).json({ erro: 'Mesa não encontrada' });
            } else {
                res.json({ mensagem: `Mesa ${numero_mesa} liberada com sucesso!` });
            }
        }
    );
});

// 6. Buscar próxima mesa disponível
app.get('/api/proxima-mesa', (req, res) => {
    db.get(
        'SELECT * FROM mesas WHERE status = "disponivel" ORDER BY numero_mesa LIMIT 1',
        [],
        (err, row) => {
            if (err) {
                res.status(500).json({ erro: 'Erro ao buscar mesa disponível' });
            } else if (!row) {
                res.status(404).json({ erro: 'Nenhuma mesa disponível no momento' });
            } else {
                res.json(row);
            }
        }
    );
});

// Rota principal - servir o HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📱 Abra o navegador e acesse: http://localhost:${PORT}`);
    console.log(`\n💡 Dica: Use a extensão Live Server ou acesse diretamente pelo navegador\n`);
});

// Fechar banco de dados ao encerrar
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('\n✅ Banco de dados fechado');
        process.exit(0);
    });
});
