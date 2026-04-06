import { describe, expect, it } from "vitest";
import {
	initialLaunchFlowState,
	type LaunchFlowState,
	launchFlowReducer,
} from "./launchFlowReducer";

function reduce(state: LaunchFlowState, action: Parameters<typeof launchFlowReducer>[1]) {
	return launchFlowReducer(state, action);
}

describe("launchFlowReducer", () => {
	it("moves from intent step to setup when an intent is selected", () => {
		const next = reduce(initialLaunchFlowState, { type: "intent-selected", intent: "tutorial" });

		expect(next.step).toBe("setup");
		expect(next.selectedIntent).toBe("tutorial");
		expect(next.sourceError).toBeNull();
	});

	it("keeps source errors sticky until cleared or a valid source is selected", () => {
		const withError = reduce(initialLaunchFlowState, {
			type: "source-error",
			message: "Choose a source",
		});

		const withoutSource = reduce(withError, { type: "source-updated", source: null });
		expect(withoutSource.sourceError).toBe("Choose a source");

		const withSource = reduce(withoutSource, {
			type: "source-updated",
			source: {
				id: "screen:1",
				name: "Display 1",
				display_id: "1",
				thumbnail: null,
				appIcon: null,
			},
		});

		expect(withSource.sourceError).toBeNull();
		expect(withSource.selectedSource?.name).toBe("Display 1");
	});

	it("clears transient state when going back to intents", () => {
		const dirtyState = reduce(
			reduce(initialLaunchFlowState, { type: "intent-selected", intent: "demo" }),
			{ type: "webcam-error", message: "Camera blocked" },
		);

		const back = reduce(dirtyState, { type: "back-to-intents" });

		expect(back.step).toBe("intent");
		expect(back.selectedIntent).toBe("demo");
		expect(back.sourceError).toBeNull();
		expect(back.webcamError).toBeNull();
	});
});
