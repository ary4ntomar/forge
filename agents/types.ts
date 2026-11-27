type AgentConfig = {
  workspaceRoot: string;
  maxFileSize: number;
  excludedPatterns: string[];
};

const excludedPattern = [".git", "node_modules", ".next", ".env*"];

export const defaultAgentConfig = ():AgentConfig => ({
  workspaceRoot: process.cwd(),
  maxFileSize: 1024 * 1024,
  excludedPatterns: excludedPattern,
});
