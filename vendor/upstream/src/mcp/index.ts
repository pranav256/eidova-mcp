import type { JsonValue } from "../guards";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { declareAdvertisedSchemaDialect } from "./advertised-schema";
import type { DataProvider } from "./data-provider";
import { registerAllTools, type ToolUsageContext, type McpAuthContext } from "./tools";

export interface CreateMcpServerOptions {
  provider: DataProvider;
  name: string;
  version: string;
  instructions: string;
  onToolUsage?: (
    tool: string,
    params: Record<string, JsonValue | undefined>,
    context: ToolUsageContext,
  ) => void;
  authContext?: McpAuthContext;
  enableShopifyKit?: boolean;
  apiFetch: typeof fetch;
  userId?: string;
}

export function createMcpServer(options: CreateMcpServerOptions): McpServer {
  const { provider, name, version, instructions, onToolUsage, authContext, enableShopifyKit = false, apiFetch, userId } = options;
  const server = new McpServer({ name, version }, { instructions });
  declareAdvertisedSchemaDialect(server);
  registerAllTools(server, provider, onToolUsage, authContext, { enableShopifyKit }, apiFetch, userId);
  return server;
}
