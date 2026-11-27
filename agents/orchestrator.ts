import { isCancel, text } from "@clack/prompts";
import chalk from "chalk";
import { defaultAgentConfig } from "./types";

export async function runAgentMode() {
  console.log(chalk.bold("\n🤖Agent Mode\n"));

  const goal = await text({
    message: "What would you like the agent to do ?",
    placeholder:
      "Describe a bug to fix, a feature to build, or a file to refactor...",
  });

  if (isCancel(goal) || !goal.trim()) return;

  const config = defaultAgentConfig();
}
