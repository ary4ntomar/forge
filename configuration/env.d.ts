declare module "bun" {
  interface Env {
    OPENROUTER_API_KEY: string;
    OPENROUTER_DEFAULT_MODEL: string;
  }
}
