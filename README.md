# Sistema de Autenticação

Sistema completo de autenticação com React + Tailwind CSS no frontend e NestJS + Prisma no backend, seguindo princípios SOLID e DDD.

## Estrutura do Projeto

### Backend (NestJS + Prisma)
- **Domain**: Entidades e interfaces de repositório
- **Application**: Casos de uso e DTOs
- **Infrastructure**: Implementações de repositório e autenticação
- **Presentation**: Controllers

### Frontend (React + Tailwind)
- **Pages**: Login, Register, Dashboard
- **Components**: ProtectedRoute
- **Hooks**: useAuth para gerenciamento de estado
- **Services**: API client com Axios

## Como executar

### Backend
```bash
cd backend
npm install
npx prisma migrate dev
npm run start:dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Funcionalidades

- ✅ Registro de usuário
- ✅ Login com JWT
- ✅ Proteção de rotas
- ✅ Dashboard autenticado
- ✅ Logout
- ✅ Validação de dados
- ✅ Arquitetura DDD
- ✅ Princípios SOLID

## Tecnologias

**Backend:**
- NestJS
- Prisma ORM
- JWT
- bcryptjs
- SQLite

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- React Router
- Axios