# Mural de Feedback

Sistema completo de autenticação com mural de feedback anônimo, sistema de moderação e interface moderna. Desenvolvido com React + Tailwind CSS no frontend e NestJS + Prisma no backend, seguindo princípios SOLID e DDD.

## 🚀 Funcionalidades

### 🔐 Autenticação
- ✅ Registro de usuário com validação
- ✅ Login com JWT e persistência
- ✅ Proteção de rotas
- ✅ Dashboard personalizado
- ✅ Logout com redirecionamento
- ✅ Sistema de roles (user/moderator)

### 💬 Mural de Feedback
- ✅ Postagens anônimas
- ✅ Sistema de comentários anônimos
- ✅ Visualização em tempo real
- ✅ Interface responsiva
- ✅ Validação de conteúdo
- ✅ Busca por palavras-chave
- ✅ Filtros (Todos, Fixados, Recentes)
- ✅ Combinação de busca + filtros
- ✅ Paginação personalizável (10, 20, 50 itens)

### 🛡️ Sistema de Moderação
- ✅ Usuário moderador pré-configurado
- ✅ Fixar/desfixar postagens e comentários
- ✅ Excluir postagens e comentários
- ✅ Identificação visual do moderador
- ✅ Mensagens informativas para conteúdo fixado
- ✅ Ordenação inteligente (fixados primeiro)

### 🎨 Interface e UX
- ✅ Design moderno com shadcn/ui
- ✅ Mensagens de erro personalizadas com emojis
- ✅ Estados de loading
- ✅ Navegação intuitiva
- ✅ Métricas individuais por usuário

### 📊 Sistema de Métricas
- ✅ Contador de feedbacks por usuário
- ✅ Contador de comentários por usuário
- ✅ Dashboard personalizado com métricas individuais
- ✅ Atualização em tempo real das métricas

## 🚀 Como executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Opção 1: Rodar tudo junto
```bash
npm install
npm run install:all  # Instala dependências
npm run dev          # Roda frontend + backend
```

### Opção 2: Rodar separadamente

#### Backend
```bash
cd backend
npm install
npx prisma db push
npm run prisma:seed  # Cria usuário moderador
npm run start:dev    
```

#### Frontend
```bash
cd frontend
npm install
npm run dev          
```

### 3. Acessar aplicação
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## 👤 Usuários de Teste

### Moderador (pré-configurado)
- **Email**: `moderador@gmail.com`
- **Senha**: `moderador123`
- **Poderes**: Fixar/excluir posts e comentários

### Usuário comum
- Registre-se normalmente pelo sistema
- Acesso ao mural de feedback

## 🛠️ Tecnologias

### Backend
- **NestJS** - Framework Node.js
- **Prisma ORM** - Database toolkit
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **SQLite** - Banco de dados
- **TypeScript** - Tipagem estática

### Frontend
- **React 18** - Biblioteca UI
- **Vite** - Build tool
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Styling
- **shadcn/ui** - Componentes UI
- **TanStack Query** - State management
- **React Router** - Roteamento
- **Axios** - HTTP client


## 🔍 Sistema de Busca e Filtros

### Funcionalidades de Busca
- **Busca por texto**: Digite palavras-chave para encontrar feedbacks específicos
- **Filtro "Todos"**: Exibe todos os feedbacks (padrão)
- **Filtro "Fixados"**: Mostra apenas feedbacks fixados pelo moderador
- **Filtro "Recentes"**: Exibe feedbacks dos últimos 7 dias
- **Filtro por data**: Selecione período personalizado com data início/fim
- **Combinação**: Use busca + filtro simultaneamente
- **Limpar filtros**: Botão para resetar busca e filtros

### Como usar
1. **Buscar**: Digite no campo "Buscar feedbacks..."
2. **Filtrar**: Clique nos botões "Fixados" ou "Recentes"
3. **Data personalizada**: Clique em "Por Data" e selecione o período
4. **Combinar**: Use busca + filtro ao mesmo tempo
5. **Resetar**: Clique em "Todos" ou "Limpar filtros"

## 📄 Sistema de Paginação

### Funcionalidades
- **Itens por página**: Escolha entre 10, 20 ou 50 feedbacks por página
- **Navegação**: Botões Anterior/Próxima para navegar entre páginas
- **Números de página**: Acesso direto às páginas (máximo 5 visíveis)
- **Contador**: Mostra quantos itens estão sendo exibidos do total
- **Integração**: Funciona com todos os filtros e busca

### Como usar
1. **Alterar quantidade**: Use o seletor "Itens por página"
2. **Navegar**: Clique em "Anterior"/"Próxima" ou nos números
3. **Visualizar**: Veja o contador de itens na parte inferior

## 📊 Sistema de Métricas

### Funcionalidades
- **Métricas individuais**: Cada usuário vê apenas suas próprias métricas
- **Contador de feedbacks**: Número total de feedbacks criados pelo usuário
- **Contador de comentários**: Número total de comentários feitos pelo usuário
- **Atualização automática**: Métricas se atualizam em tempo real
- **Dashboard personalizado**: Cada usuário tem sua própria visão das contribuições

### Como funciona
1. **Rastreamento**: Sistema rastreia automaticamente feedbacks e comentários por usuário
2. **Privacidade**: Cada usuário vê apenas suas próprias métricas
3. **Tempo real**: Contadores se atualizam imediatamente após ações
4. **Dashboard**: Acesse suas métricas na página principal após login

## 🔧 Scripts Disponíveis

### Raiz do projeto
```bash
npm run dev          # Roda frontend + backend
npm run install:all  # Instala todas dependências
```

### Backend
```bash
npm run start:dev    # Desenvolvimento
npm run build        # Build produção
npm run start        # Produção
npm run prisma:seed  # Executar seed
```

### Frontend
```bash
npm run dev          # Desenvolvimento
npm run build        # Build produção
npm run preview      # Preview do build
```







