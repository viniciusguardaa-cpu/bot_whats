#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════════════╗"
echo "║                                                                   ║"
echo "║          🚀 Script de Instalação do Node.js                      ║"
echo "║                                                                   ║"
echo "╚═══════════════════════════════════════════════════════════════════╝"
echo ""

# Verificar se Node.js já está instalado
if command -v node &> /dev/null; then
    echo "✅ Node.js já está instalado!"
    echo "   Versão: $(node --version)"
    echo "   NPM: $(npm --version)"
    echo ""
    echo "Você pode pular para o próximo passo:"
    echo "   npm install"
    exit 0
fi

echo "❌ Node.js não encontrado. Vamos instalar!"
echo ""

# Verificar se Homebrew está instalado
if ! command -v brew &> /dev/null; then
    echo "📦 Homebrew não encontrado. Instalando Homebrew primeiro..."
    echo ""
    echo "⚠️  Você precisará digitar sua senha do Mac."
    echo ""
    
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    
    if [ $? -ne 0 ]; then
        echo ""
        echo "❌ Erro ao instalar Homebrew."
        echo ""
        echo "Por favor, instale manualmente:"
        echo "1. Acesse: https://brew.sh/"
        echo "2. Siga as instruções"
        echo ""
        exit 1
    fi
    
    echo ""
    echo "✅ Homebrew instalado com sucesso!"
    echo ""
fi

# Instalar Node.js via Homebrew
echo "📦 Instalando Node.js via Homebrew..."
echo ""

brew install node

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Erro ao instalar Node.js via Homebrew."
    echo ""
    echo "Tente instalar manualmente:"
    echo "1. Acesse: https://nodejs.org/"
    echo "2. Baixe a versão LTS"
    echo "3. Execute o instalador"
    echo ""
    exit 1
fi

echo ""
echo "✅ Node.js instalado com sucesso!"
echo ""

# Verificar instalação
if command -v node &> /dev/null; then
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "✅ INSTALAÇÃO CONCLUÍDA!"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "Node.js versão: $(node --version)"
    echo "NPM versão: $(npm --version)"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "📋 PRÓXIMOS PASSOS:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "1️⃣  Instalar dependências do projeto:"
    echo "    npm install"
    echo ""
    echo "2️⃣  Iniciar o servidor:"
    echo "    npm start"
    echo ""
    echo "3️⃣  Abrir no navegador:"
    echo "    http://localhost:3000"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
else
    echo ""
    echo "❌ Algo deu errado. Node.js não foi detectado."
    echo ""
    echo "Tente instalar manualmente em: https://nodejs.org/"
    echo ""
    exit 1
fi
