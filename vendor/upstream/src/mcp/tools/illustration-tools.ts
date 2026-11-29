import { z } from "zod";
import { principleErrorResponse, runGuidanceTool } from "./principle-tools";
import { CONTEXT_ARG, READ_ONLY_TOOL_ANNOTATIONS, mcpClientName, trackSearch, type RegisterToolDeps } from "./shared";

export function registerIllustrationTools({ server, provider, track, userId }: RegisterToolDeps): void {
  server.registerTool(
    "get-illustration-guide",
    {
      title: "Get Illustration Guide",
      description: `Load Better Design's guide for figures that explain a technical idea: an isometric drawing of a small machine whose working is the idea, instead of boxes and arrows. [BD-1143]

Use it when the user wants an illustration, diagram or explainer figure for docs, a blog post, a landing page or a launch, that shows how a system, algorithm or component works.

Topics:
- isometric-concept: pick a real object whose movement is the idea
- isometric-parts: the parts list, the detail and the tones, coloured by the design system
- isometric-camera-and-depth: the camera, shading by facing, painting far to near
- isometric-lines: every line ends on a part; no labels inside the drawing
- isometric-card-and-motion: the card, the live readout, motion and accessibility
- isometric-kit: install our kit and draw with it
- isometric-review: check the rendered figure against the guide

Call get-illustration-guide({ topic: "isometric-concept" }) first, or get-illustration-guide({}) for the index.`,
      inputSchema: z.object({
        topic: z.string().trim().min(1).max(120).optional()
          .describe("A topic or alias, for example isometric-concept or isometric-kit."),
        query: z.string().trim().min(1).max(500).optional()
          .describe("The figure or the problem in plain words."),
        maxTokens: z.number().min(500).max(50000).optional()
          .describe("Maximum tokens to return. Recommended: 5000-10000."),
        context: CONTEXT_ARG,
      }),
      annotations: READ_ONLY_TOOL_ANNOTATIONS,
    },
    async ({ topic, query, maxTokens, context }) => {
      const start = Date.now();
      try {
        const { response, capture } = await runGuidanceTool(
          provider,
          userId,
          mcpClientName(server),
          "illustration",
          "Illustration",
          "get-illustration-guide",
          { topic, query, maxTokens },
        );
        return trackSearch(track, "get-illustration-guide", { ...capture, context }, start, response);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return trackSearch(
          track,
          "get-illustration-guide",
          { query, topic, topResults: [], context },
          start,
          principleErrorResponse(message),
          true,
          message,
        );
      }
    },
  );
}
