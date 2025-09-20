# Mindflow 🧘‍♀️✨

O Mindflow é um assistente pessoal projetado para ajudar você a organizar seu dia a dia com foco, leveza e disciplina. Nosso objetivo é transformar a maneira como você lida com suas tarefas, promovendo um equilíbrio saudável entre produtividade e bem-estar.

## 🎯 Propósito

Vivemos em um mundo acelerado, onde a sobrecarga de informações e responsabilidades é constante. O Mindflow nasceu para ser um refúgio e uma ferramenta de organização que respeita seu ritmo. Ele não é apenas um app de tarefas, mas um companheiro que o ajuda a:

- **Construir rotinas sustentáveis**: Sem a pressão da produtividade tóxica.
- **Manter o foco**: Com ferramentas como o método Pomodoro e ambientes sonoros.
- **Cuidar de si mesmo**: Com lembretes de autocuidado e o modo "Desacelera".
- **Aprender e evoluir**: Com pílulas de conhecimento sobre neurociência e desenvolvimento pessoal.

## ✨ Principais Funcionalidades

O Mindflow se adapta à sua vida, permitindo que você escolha entre rotinas de **Casa**, **Trabalho** e **Estudo**.

### 🏡 Casa
- **Checklists personalizáveis**: Manhã, tarde e noite.
- **Sugestões inteligentes**: Tarefas diárias, semanais e mensais.
- **Microtarefas de jantar**: Com sugestões de receitas rápidas.
- **Lista de compras inteligente**: Gerada por IA com base no seu perfil.
- **Modo Foco (Pomodoro)**: Para manter a concentração nas tarefas domésticas.
- **Frases motivacionais**: Focadas em bem-estar e autocuidado.

### 💼 Trabalho
- **Planejamento de metas**: Com microtarefas para facilitar a execução.
- **Checklists por período**: Para organizar o fluxo de trabalho.
- **IA generativa**: Para criar agendas personalizadas e eficientes.
- **Modo Foco com bloqueio de distrações**: Para imersão total.
- **Relatórios de produtividade**: Para acompanhar seu progresso.

### 📚 Estudo
- **Organização por disciplina**: Para um aprendizado mais estruturado.
- **Checklists inteligentes**: Para guiar suas sessões de estudo.
- **Timer com ciclos de concentração**: Pomodoro ou 50/10.
- **Relatórios por matéria**: Para visualizar seu avanço.

### 🌙 Modo “Desacelera”
Um espaço para relaxar e recarregar as energias com:
- Meditação guiada e exercícios de respiração.
- Sugestões de atividades físicas leves (caminhada, ioga).
- Playlists e sons ambientes relaxantes.
- Recomendações de livros, filmes e séries.

### 🎵 Integração Musical
Conecte sua conta do **Spotify** ou **YouTube Music** e desfrute de playlists selecionadas para cada momento do seu dia.

## 🛠️ Tecnologias Utilizadas

O Mindflow é construído com tecnologias modernas, pensado para ser escalável, seguro e eficiente.
- **Frontend**: Next.js com React e TypeScript.
- **Backend e Banco de Dados**: Supabase (PostgreSQL, Autenticação, Storage).
- **Estilização**: Tailwind CSS.
- **IA Generativa**: Integração com modelos de linguagem para personalização de rotinas e sugestões.
- **UI/UX**: Design leve e intuitivo, inspirado em filosofias minimalistas. (Aqui podemos incluir "Lovable" ou outra biblioteca de componentes que venha a ser usada).

## 🚀 Como Rodar o Projeto Localmente

Para executar o Mindflow em seu ambiente de desenvolvimento, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/mindflow.git
    cd mindflow
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Crie um arquivo `.env.local` na raiz do projeto e adicione as chaves do seu projeto Supabase:
    ```
    NEXT_PUBLIC_SUPABASE_URL=URL_DO_SEU_PROJETO_SUPABASE
    NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_SUPABASE
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

    Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

## 🤝 Como Contribuir

O Mindflow é um projeto de código aberto e adoraríamos receber sua ajuda! Se você tem ideias para novas funcionalidades, encontrou um bug ou quer melhorar a documentação, siga os passos:

1.  **Faça um Fork** do projeto.
2.  **Crie uma Branch** para sua modificação (`git checkout -b feature/sua-feature`).
3.  **Faça o Commit** de suas mudanças (`git commit -m 'Adiciona nova feature'`).
4.  **Faça o Push** da Branch (`git push origin feature/sua-feature`).
5.  **Abra um Pull Request**.

## 📂 Estrutura de Pastas e Arquivos

A estrutura do projeto é organizada da seguinte forma:

```
mindflow/
├── public/           # Arquivos estáticos (imagens, fontes)
├── src/
│   ├── app/          # Rotas e páginas da aplicação (App Router)
│   ├── components/   # Componentes reutilizáveis (botões, modais)
│   ├── lib/          # Funções utilitárias, integrações com APIs (Supabase, IA)
│   ├── styles/       # Estilos globais e configurações de tema
│   └── types/        # Definições de tipos TypeScript
├── .env.local        # Variáveis de ambiente (não versionado)
├── next.config.ts    # Configurações do Next.js
└── package.json      # Dependências e scripts do projeto
```

## 🧠 Sistema de Feedback Inteligente

Temos um sistema de feedback que utiliza IA para analisar as sugestões e problemas reportados pelos usuários. Isso nos ajuda a priorizar melhorias e a evoluir o Mindflow de forma contínua. Você pode acessá-lo no menu de configurações do app.

## 📜 Licença e Créditos

Este projeto está licenciado sob a **Licença MIT**.

Criado com ❤️ por **Leticia** e colaboradores da comunidade open source.
