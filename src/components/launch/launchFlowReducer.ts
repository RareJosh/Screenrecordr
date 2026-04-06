export type LaunchIntent = "tutorial" | "course" | "update" | "demo";

export type LaunchStep = "intent" | "setup";

export interface LaunchFlowState {
	step: LaunchStep;
	selectedIntent: LaunchIntent | null;
	selectedSource: ProcessedDesktopSource | null;
	sourceStatus: "idle" | "refreshing";
	sourceError: string | null;
	webcamError: string | null;
}

export type LaunchFlowAction =
	| { type: "intent-selected"; intent: LaunchIntent }
	| { type: "back-to-intents" }
	| { type: "source-refreshing" }
	| { type: "source-updated"; source: ProcessedDesktopSource | null }
	| { type: "source-error"; message: string }
	| { type: "clear-source-error" }
	| { type: "webcam-error"; message: string }
	| { type: "clear-webcam-error" };

export const initialLaunchFlowState: LaunchFlowState = {
	step: "intent",
	selectedIntent: null,
	selectedSource: null,
	sourceStatus: "idle",
	sourceError: null,
	webcamError: null,
};

export function launchFlowReducer(
	state: LaunchFlowState,
	action: LaunchFlowAction,
): LaunchFlowState {
	switch (action.type) {
		case "intent-selected":
			return {
				...state,
				step: "setup",
				selectedIntent: action.intent,
				sourceError: null,
				webcamError: null,
			};
		case "back-to-intents":
			return {
				...state,
				step: "intent",
				sourceError: null,
				webcamError: null,
			};
		case "source-refreshing":
			return {
				...state,
				sourceStatus: "refreshing",
			};
		case "source-updated":
			return {
				...state,
				selectedSource: action.source,
				sourceStatus: "idle",
				sourceError: action.source ? null : state.sourceError,
			};
		case "source-error":
			return {
				...state,
				sourceStatus: "idle",
				sourceError: action.message,
			};
		case "clear-source-error":
			return {
				...state,
				sourceError: null,
			};
		case "webcam-error":
			return {
				...state,
				webcamError: action.message,
			};
		case "clear-webcam-error":
			return {
				...state,
				webcamError: null,
			};
		default:
			return state;
	}
}
