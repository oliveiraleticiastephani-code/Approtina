export function WelcomeHeader() {
  // Em uma futura implementação, o nome do usuário será dinâmico.
  const userName = "Usuário";

  return (
    <div className="text-left mb-8">
      <h1 className="text-3xl font-bold text-gray-800">Bom dia, {userName}!</h1>
      <p className="text-gray-500 mt-1">Aqui está o seu resumo de hoje. Tenha um ótimo dia!</p>
    </div>
  );
}
