import { describe, expect, it } from "vitest";
import { shouldCreateWindowOnActivate } from "./electronStartup";

describe("shouldCreateWindowOnActivate", () => {
	it("refuses to create a window before Electron is ready", () => {
		expect(shouldCreateWindowOnActivate(false, 0)).toBe(false);
	});

	it("creates a window after readiness when none are open", () => {
		expect(shouldCreateWindowOnActivate(true, 0)).toBe(true);
	});

	it("does not create a duplicate window when one already exists", () => {
		expect(shouldCreateWindowOnActivate(true, 1)).toBe(false);
	});
});
