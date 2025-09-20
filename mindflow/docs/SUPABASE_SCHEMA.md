# Supabase Schema for Mindflow

Este documento descreve a estrutura do banco de dados do Mindflow no Supabase.

## Tabela: `users`

Armazena as informações dos usuários. A autenticação é gerenciada pelo Supabase Auth, e esta tabela armazena metadados adicionais.

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    full_name TEXT,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Tabela: `user_routines`

Define as rotinas que o usuário escolheu (Casa, Trabalho, Estudo).

```sql
CREATE TYPE routine_type AS ENUM ('Casa', 'Trabalho', 'Estudo');

CREATE TABLE user_routines (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    routine routine_type NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, routine)
);
```

## Tabela: `checklists`

Armazena os checklists personalizáveis para cada rotina e período do dia.

```sql
CREATE TYPE period_of_day AS ENUM ('Manhã', 'Tarde', 'Noite');

CREATE TABLE checklists (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    routine routine_type NOT NULL,
    period period_of_day NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Tabela: `tasks`

Armazena as tarefas dentro de cada checklist.

```sql
CREATE TYPE task_frequency AS ENUM ('Diária', 'Semanal', 'Mensal');
CREATE TYPE task_priority AS ENUM ('Urgente e Importante', 'Importante mas não Urgente', 'Urgente mas não Importante', 'Não Urgente e não Importante');

CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    checklist_id BIGINT REFERENCES checklists(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    is_completed BOOLEAN DEFAULT FALSE,
    due_date DATE,
    frequency task_frequency,
    priority task_priority,
    is_suggested BOOLEAN DEFAULT FALSE, -- Indica se foi uma sugestão da IA
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Tabela: `motivational_phrases`

Armazena frases motivacionais adaptadas para cada tipo de rotina.

```sql
CREATE TABLE motivational_phrases (
    id BIGSERIAL PRIMARY KEY,
    phrase TEXT NOT NULL,
    routine routine_type, -- Pode ser NULL para frases genéricas
    author TEXT
);
```

## Tabela: `pomodoro_sessions`

Armazena o histórico de sessões de foco do usuário.

```sql
CREATE TABLE pomodoro_sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    duration_minutes INT NOT NULL,
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ,
    related_task_id BIGINT REFERENCES tasks(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Tabela: `feedback`

Armazena o feedback enviado pelos usuários.

```sql
CREATE TYPE feedback_type AS ENUM ('Bug', 'Sugestão', 'Elogio', 'Dúvida');

CREATE TABLE feedback (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type feedback_type NOT NULL,
    content TEXT NOT NULL,
    status TEXT DEFAULT 'Recebido',
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```
