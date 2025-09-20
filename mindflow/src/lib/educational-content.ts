export interface Tip {
  id: number;
  title: string;
  content: string;
}

export const educationalTips: Tip[] = [
  {
    id: 1,
    title: 'Como o Cérebro Cria Hábitos',
    content: 'Ao repetir uma rotina, seu cérebro cria caminhos neurais mais fortes, as sinapses. Isso torna a tarefa automática e exige menos esforço mental. A consistência é a chave!',
  },
  {
    id: 2,
    title: 'Disciplina Leve e Sustentável',
    content: 'Em vez de se forçar, comece com micro-hábitos. Uma tarefa de 2 minutos é mais fácil de iniciar e, com o tempo, você constrói o momentum para hábitos maiores.',
  },
  {
    id: 3,
    title: 'O Importante vs. O Urgente',
    content: 'Use a Matriz de Eisenhower: se uma tarefa é importante e urgente, faça agora. Se é importante mas não urgente, agende. Delegue o que for urgente mas não importante.',
  },
  {
    id: 4,
    title: 'Microgerenciamento do Tempo',
    content: 'Divida grandes tarefas em blocos de 25 minutos (Pomodoros). Isso ajuda a manter o foco e a ter uma sensação de progresso constante, evitando a procrastinação.',
  },
  {
    id: 5,
    title: 'Foco Sem Sobrecarga',
    content: 'Nosso cérebro não é multitarefa. Alterne entre períodos de foco intenso e descanso. Isso recupera sua energia mental e melhora a qualidade do seu trabalho.',
  },
  {
    id: 6,
    title: 'Equilíbrio é Produtividade',
    content: 'Produtividade não é sobre fazer mais, mas sobre fazer o que importa com bem-estar. O descanso não é um luxo, é uma parte essencial do processo criativo e produtivo.',
  },
];

export const getRandomTip = (): Tip => {
  return educationalTips[Math.floor(Math.random() * educationalTips.length)];
};
