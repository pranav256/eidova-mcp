import type { JsonValue } from "../guards";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { DataProvider } from "./data-provider";
import {
  createTracking,
  type ToolUsageContext,
  type McpAuthContext,
} from "./tools/shared";
import { registerPrincipleTools } from "./tools/principle-tools";
import { registerComprehensionTools } from "./tools/comprehension-tools";
import { registerIconTools } from "./tools/icon-tools";
import { registerDesignSystemTools } from "./tools/design-system-tools";
import { registerDesignConfigTools } from "./tools/design-config-tools";
import { registerJigTools } from "./tools/jig-tools";
import { registerExtractTools } from "./tools/extract-tools";
import { registerIllustrationTools } from "./tools/illustration-tools";
import { registerPreviewResource } from "./tools/preview-resource";
import { registerInspectionTools } from "./tools/inspection-tools";
import { registerInspectionResource } from "./tools/inspection-resource";
import { registerDashboardReviewTools } from "./tools/dashboard-review-tools";
import { registerWidgetTools } from "./tools/widget-tools";
import { registerFeatureMapTools } from "./tools/feature-map-tools";
import { registerTeamRulesTools } from "./tools/team-rules-tools";
import { registerVideoTools } from "./tools/video-tools";
import { registerStoreListingTools } from "./tools/store-listing-tools";

export type { ToolUsageContext, McpAuthContext };

export interface ToolRegistrationOptions {
  enableShopifyKit?: boolean;
}

export function registerAllTools(
  server: McpServer,
  provider: DataProvider,
  onToolUsage?: (
    tool: string,
    params: Record<string, JsonValue | undefined>,
    context: ToolUsageContext,
  ) => void,
  authContext?: McpAuthContext,
  options: ToolRegistrationOptions = {},
  apiFetch: typeof fetch = globalThis.fetch,
  userId?: string,
): void {
  const { track, tracked } = createTracking(server, onToolUsage);
  const deps = {
    server,
    provider,
    track,
    tracked,
    authContext,
    apiFetch,
    userId,
  };

  registerPrincipleTools(deps, options);
  registerVideoTools(deps);
  registerWidgetTools(deps);
  registerComprehensionTools(deps);
  registerDashboardReviewTools(deps);
  registerIconTools(deps);
  registerDesignSystemTools(deps);
  registerDesignConfigTools(deps);
  registerJigTools(deps);
  registerStoreListingTools(deps);
  registerExtractTools(deps);
  registerIllustrationTools(deps);
  registerInspectionTools(deps);
  registerFeatureMapTools(deps);
  registerTeamRulesTools(deps);
  registerPreviewResource(deps);
  registerInspectionResource(deps);
}
