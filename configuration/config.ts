import { createOpenRouter } from "@openrouter/ai-sdk-provider";

const getAgentModel = () => {
  const openrouterProvider = createOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
  });

  const openrouterModel_Id = process.env.OPENROUTER_DEFAULT_MODEL;

  return openrouterProvider(openrouterModel_Id);
};

export default getAgentModel();
