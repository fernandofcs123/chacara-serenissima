# 🌸 Chácara Sereníssima - Site de Eventos & Lazer

## 📁 Backup do Projeto - 18/09/2025

Este é o backup completo do site da Chácara Sereníssima criado para apresentar a chácara, calcular preços e permitir reservas.

### 🎯 **O que já está implementado:**

#### ✅ **Frontend Completo (React + Tailwind + Shadcn/UI)**
- **Hero Section** - Logo, nome e call-to-actions
- **Galeria** - 5 fotos reais da chácara com lightbox
- **Sobre** - Informações sobre a chácara e tipos de eventos
- **Preços** - Sistema completo de preços:
  - Dias úteis: R$ 250/dia + R$ 150 limpeza
  - Fins de semana: R$ 500/dia + R$ 150 limpeza
  - Desconto automático de R$ 50 por dia adicional
- **Calendário** - Seleção de datas e cálculo automático de preços
- **Contato** - Links para Instagram e informações
- **Footer** - Navegação e informações adicionais
- **Design responsivo** com animações e efeitos

#### ✅ **Informações Atualizadas:**
- Instagram da Daniela: @dani.fcslove
- Instagram da chácara: @serenissimaeventoselazer
- Localização: R. Eugenia Rosa de Lima 87, São João da Boa Vista - SP
- Capacidade: 40 pessoas

#### 🔄 **Próximos Passos (Para amanhã):**
1. **Backend** - Implementar sistema de reservas real
2. **Banco de dados** - Salvar reservas e disponibilidade
3. **Calendário** - Integrar com dados reais de disponibilidade
4. **Melhorias** - Ajustes finais e testes

---

## 🚀 **Como Inicializar o Projeto:**

### **Pré-requisitos:**
- Node.js (versão 18+)
- Yarn
- Python 3.8+
- MongoDB (local ou remoto)

### **Passo 1: Extrair o arquivo**
```bash
unzip serenissima-chacara-backup.zip
cd serenissima-chacara-backup
```

### **Passo 2: Configurar Frontend**
```bash
cd frontend
yarn install
```

### **Passo 3: Configurar Backend**
```bash
cd ../backend
pip install -r requirements.txt
```

### **Passo 4: Inicializar (2 terminais)**

**Terminal 1 - Frontend:**
```bash
cd frontend
yarn start
# Acesse: http://localhost:3000
```

**Terminal 2 - Backend:**
```bash
cd backend
python server.py
# Roda em: http://localhost:8001
```

---

## 📂 **Estrutura do Projeto:**

```
📁 frontend/
├── 📁 src/
│   ├── 📁 components/
│   │   ├── Header.js          # Navegação
│   │   ├── Hero.js           # Seção principal
│   │   ├── Gallery.js        # Galeria de fotos
│   │   ├── About.js          # Sobre a chácara
│   │   ├── Pricing.js        # Preços
│   │   ├── Calendar.js       # Calendário e reservas
│   │   ├── Contact.js        # Contato
│   │   ├── Footer.js         # Rodapé
│   │   └── 📁 ui/            # Componentes Shadcn
│   ├── 📁 pages/
│   │   └── Home.js           # Página principal
│   ├── mock.js               # Dados temporários
│   └── App.js                # App principal
├── package.json              # Dependências
└── tailwind.config.js        # Configuração CSS

📁 backend/
├── server.py                 # Servidor FastAPI
├── requirements.txt          # Dependências Python
└── .env                      # Variáveis de ambiente
```

---

## 🎨 **Paleta de Cores Utilizada:**
- **Principal:** Rosa (#e11d48) e Pink (#db2777)
- **Neutros:** Branco, cinzas suaves
- **Acentos:** Verde para descontos, azul para informações

---

## 📝 **Funcionalidades Principais:**

### 💰 **Sistema de Preços**
- Cálculo automático baseado em:
  - Tipo de dia (útil/fim de semana)
  - Quantidade de dias
  - Descontos progressivos
  - Taxa de limpeza única

### 📅 **Calendário**
- Seleção de período
- Visualização de datas ocupadas
- Cálculo de preço em tempo real
- Interface intuitiva

### 🖼️ **Galeria**
- 5 fotos reais da chácara
- Lightbox com navegação
- Descrições para cada ambiente
- Design responsivo

### 📱 **Contato**
- Links diretos para Instagram
- Informações de localização
- Capacidade e horários
- Design atrativo

---

## 🔧 **Modificações Fáceis:**

### **Alterar Preços:**
Edite o arquivo `frontend/src/mock.js`:
```javascript
export const pricingData = {
  weekdays: {
    dailyRate: 250,      // Preço dias úteis
    cleaningFee: 150,    // Taxa limpeza
    discount: 50         // Desconto dia adicional
  },
  weekends: {
    dailyRate: 500,      // Preço fins de semana
    cleaningFee: 150,
    discount: 50
  }
};
```

### **Alterar Informações:**
Edite `chacaraInfo` no mesmo arquivo para:
- Capacidade
- Endereço
- Contatos
- Tipos de eventos

### **Alterar Fotos:**
Substitua as URLs no array `chacaraImages` em `mock.js`

---

## 🌟 **Status do Projeto:**
- **Design:** ✅ 100% Completo
- **Frontend:** ✅ 95% Funcional (pequeno ajuste no calendário)
- **Backend:** ⏳ Próxima etapa
- **Responsivo:** ✅ Totalmente responsivo
- **SEO Ready:** ✅ Estrutura preparada

---

## 📞 **Contatos do Projeto:**
- **Chácara:** @serenissimaeventoselazer
- **Daniela:** @dani.fcslove
- **Localização:** São João da Boa Vista - SP

**Projeto desenvolvido em 18/09/2025**
**Pronto para continuar amanhã! 🚀**