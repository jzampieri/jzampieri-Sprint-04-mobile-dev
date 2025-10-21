#  Valoriza — Mobile App (React Native + Firebase)

**Valoriza** é um assistente financeiro inteligente que une **educação financeira** e **inteligência artificial** para ajudar pessoas a controlarem seus hábitos e investirem de forma consciente. Este projeto foi desenvolvido como parte do **CP3 — Mobile Development and IoT**, utilizando **React Native (Expo)** e **Firebase (Firestore)**.

---

##  Funcionalidades

* **CRUD Completo de Metas (Goals)** — criação, edição, listagem e exclusão via Firestore.
* **Listagem de Transações (Transactions)** — simulação de dados do Open Finance.
* **Alertas de Risco (Alerts)** — criação e exclusão de alertas comportamentais.
* **Educação Financeira (Education)** — exibição de conteúdos financeiros personalizados.
* **Validação de Erros** — feedback claro ao usuário com validações via Zod.
* **Navegação fluida** — tabs e stack integradas com React Navigation.
* **Resiliência** — cache local e reconexão automática com React Query.

---

##  Tecnologias Utilizadas

* **React Native (Expo)**
* **TypeScript**
* **Firebase Firestore**
* **React Query**
* **React Navigation (Tabs + Stack)**
* **Zod (Validação de formulários)**

---

##  Arquitetura do Projeto

```
valoriza-app/
├── src/
│   ├── hooks/              # Hooks (Goals, Transactions, Alerts)
│   ├── screens/            # Telas principais do app
│   ├── components/         # Componentes reutilizáveis
│   ├── services/           # Firebase e Firestore
│   ├── utils/              # Validações e formatações
│   ├── theme/              # Cores e estilos globais
│   ├── routes/             # Configuração de navegação
│   └── App.tsx             # Raiz da aplicação
├── .env                    # Credenciais Firebase
├── package.json
├── app.json
└── README.md
```

---

##  Estrutura do Firestore

Crie as coleções abaixo no Firestore:

### `transactions`

```json
{
  "date": "2025-10-01T10:00:00Z",
  "description": "Mercado",
  "amount": -250.45,
  "category": "Mercado"
}
```

### `goals`

```json
{
  "title": "Reserva de Emergência",
  "amount": 3000,
  "deadline": "2025-12-31"
}
```

### `alerts` (criada automaticamente pelo app)

```json
{
  "level": "high",
  "message": "Padrão de gasto impulsivo detectado em Entretenimento"
}
```

### `education` *(opcional)*

```json
{
  "title": "Planejamento Financeiro 50-30-20",
  "url": "https://blog.exemplo.com/planejamento",
  "tag": "planejamento"
}
```

---

##  Executando o Projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/<usuario>/valoriza-app.git
cd valoriza-app
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar Firebase

Crie um projeto no [Firebase Console](https://console.firebase.google.com) e habilite o **Firestore**.
Depois, crie um arquivo `.env` na raiz com as chaves:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
EXPO_PUBLIC_FIREBASE_APP_ID=...
```

### 4. Rodar o app

```bash
npx expo start
```

* Pressione **a** para abrir no Android Emulator
* Pressione **i** para abrir no iOS Simulator

---


