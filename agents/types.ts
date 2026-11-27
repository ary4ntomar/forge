type AgentConfig = {
  workspaceRoot: string;
  maxFileSize: number;
  excludedPatterns: string[];
};

export type ActionLog = {
  status: ActionStatus;
  path: string;
  type: ActionType;
};

export type ActionType = "file_create" | "file_modify" | "file_delete";

export type ActionStatus = "pending" | "executed" | "approved" | "rejected";

const excludedPattern = [".git", "node_modules", ".next", ".env*"];

export const defaultAgentConfig = (): AgentConfig => ({
  workspaceRoot: process.cwd(),
  maxFileSize: 1024 * 1024,
  excludedPatterns: excludedPattern,
});
