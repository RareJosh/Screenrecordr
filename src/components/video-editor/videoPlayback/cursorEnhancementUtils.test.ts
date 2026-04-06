import { describe, expect, it } from "vitest";
import { DEFAULT_CURSOR_ENHANCEMENTS } from "../types";
import {
	computeCursorPresentation,
	computeWebcamAvoidanceTransform,
	interpolateCursorAtLoopAware,
} from "./cursorEnhancementUtils";

describe("interpolateCursorAtLoopAware", () => {
	it("wraps from the end of telemetry back to the first sample when looping is enabled", () => {
		const telemetry = [
			{ timeMs: 100, cx: 0.2, cy: 0.2 },
			{ timeMs: 900, cx: 0.8, cy: 0.8 },
		];

		const result = interpolateCursorAtLoopAware(telemetry, 980, 1000, true);

		expect(result?.cx).toBeGreaterThan(0.2);
		expect(result?.cx).toBeLessThan(0.8);
		expect(result?.cy).toBeGreaterThan(0.2);
		expect(result?.cy).toBeLessThan(0.8);
	});
});

describe("computeCursorPresentation", () => {
	it("hides the synthetic cursor when it has stayed almost still beyond the idle window", () => {
		const telemetry = [
			{ timeMs: 0, cx: 0.4, cy: 0.4 },
			{ timeMs: 1200, cx: 0.401, cy: 0.401 },
		];

		const result = computeCursorPresentation({
			telemetry,
			timeMs: 1200,
			totalMs: 1201,
			settings: DEFAULT_CURSOR_ENHANCEMENTS,
			previousFocus: null,
			available: true,
		});

		expect(result?.opacity).toBe(0);
	});
});

describe("computeWebcamAvoidanceTransform", () => {
	it("moves and slightly shrinks the webcam when the cursor approaches it", () => {
		const result = computeWebcamAvoidanceTransform({
			webcamRect: { x: 700, y: 400, width: 220, height: 140 },
			stageSize: { width: 1280, height: 720 },
			cursorFocus: { cx: 0.67, cy: 0.63 },
			enabled: true,
		});

		expect(result.scale).toBeLessThan(1);
		expect(Math.abs(result.translateX) + Math.abs(result.translateY)).toBeGreaterThan(0);
	});
});
