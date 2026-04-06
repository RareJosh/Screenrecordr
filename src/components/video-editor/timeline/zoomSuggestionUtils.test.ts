import { describe, expect, it } from "vitest";
import type { CursorTelemetryPoint, ZoomRegion } from "../types";
import { buildZoomSuggestions } from "./zoomSuggestionUtils";

function dwellRun(startMs: number, endMs: number, cx: number, cy: number): CursorTelemetryPoint[] {
	return [
		{ timeMs: startMs, cx, cy },
		{ timeMs: Math.round((startMs + endMs) / 2), cx: cx + 0.004, cy: cy + 0.004 },
		{ timeMs: endMs, cx: cx + 0.005, cy: cy + 0.005 },
	];
}

describe("buildZoomSuggestions", () => {
	it("returns suggestions for clear dwell moments", () => {
		const telemetry = [
			...dwellRun(0, 700, 0.2, 0.3),
			{ timeMs: 1100, cx: 0.7, cy: 0.75 },
			...dwellRun(1300, 2100, 0.72, 0.78),
		];

		const result = buildZoomSuggestions({
			cursorTelemetry: telemetry,
			totalMs: 4000,
			defaultDurationMs: 600,
			existingZoomRegions: [],
		});

		expect(result.status).toBe("ok");
		if (result.status === "ok") {
			expect(result.suggestions.length).toBeGreaterThan(0);
			expect(result.suggestions[0]?.span.end).toBeGreaterThan(
				result.suggestions[0]?.span.start ?? 0,
			);
		}
	});

	it("returns no-slots when dwell moments overlap existing zoom regions", () => {
		const telemetry = dwellRun(1000, 1800, 0.5, 0.55);
		const existingZoomRegions: ZoomRegion[] = [
			{ id: "zoom-1", startMs: 900, endMs: 1900, depth: 3, focus: { cx: 0.5, cy: 0.5 } },
		];

		const result = buildZoomSuggestions({
			cursorTelemetry: telemetry,
			totalMs: 3000,
			defaultDurationMs: 700,
			existingZoomRegions,
		});

		expect(result.status).toBe("no-slots");
	});

	it("returns no-cursor when telemetry is too short", () => {
		const result = buildZoomSuggestions({
			cursorTelemetry: [{ timeMs: 0, cx: 0.5, cy: 0.5 }],
			totalMs: 2000,
			defaultDurationMs: 500,
			existingZoomRegions: [],
		});

		expect(result.status).toBe("no-cursor");
	});
});
