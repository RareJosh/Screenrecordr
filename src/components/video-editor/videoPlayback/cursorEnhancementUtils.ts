import type { RenderRect } from "@/lib/compositeLayout";
import type { CursorEnhancementSettings, CursorTelemetryPoint, ZoomFocus } from "../types";
import { smoothCursorFocus } from "./cursorFollowUtils";

const CURSOR_HIDE_DISTANCE = 0.006;
const CURSOR_SVG_SIZE = { width: 28, height: 36 };

export interface CursorPresentation {
	focus: ZoomFocus;
	opacity: number;
	scale: number;
	sizePx: { width: number; height: number };
	anchorPx: { x: number; y: number };
}

export interface WebcamAvoidanceTransform {
	translateX: number;
	translateY: number;
	scale: number;
}

function interpolateBetween(
	before: CursorTelemetryPoint,
	after: CursorTelemetryPoint,
	timeMs: number,
): ZoomFocus {
	const span = after.timeMs - before.timeMs;
	const t = span > 0 ? (timeMs - before.timeMs) / span : 0;
	return {
		cx: before.cx + (after.cx - before.cx) * t,
		cy: before.cy + (after.cy - before.cy) * t,
	};
}

export function interpolateCursorAtLoopAware(
	telemetry: CursorTelemetryPoint[],
	timeMs: number,
	totalMs: number,
	loopForPlayback: boolean,
): ZoomFocus | null {
	if (telemetry.length === 0) {
		return null;
	}

	const sorted = [...telemetry].sort((a, b) => a.timeMs - b.timeMs);
	const first = sorted[0];
	const last = sorted[sorted.length - 1];
	const normalizedTime = totalMs > 0 ? ((timeMs % totalMs) + totalMs) % totalMs : timeMs;

	if (normalizedTime <= first.timeMs) {
		if (!loopForPlayback || sorted.length < 2 || totalMs <= last.timeMs) {
			return { cx: first.cx, cy: first.cy };
		}

		const wrappedStart = { ...last, timeMs: last.timeMs };
		const wrappedEnd = { ...first, timeMs: first.timeMs + totalMs };
		return interpolateBetween(wrappedStart, wrappedEnd, normalizedTime + totalMs);
	}

	if (normalizedTime >= last.timeMs) {
		if (!loopForPlayback || sorted.length < 2 || totalMs <= last.timeMs) {
			return { cx: last.cx, cy: last.cy };
		}

		const wrappedEnd = { ...first, timeMs: first.timeMs + totalMs };
		return interpolateBetween(last, wrappedEnd, normalizedTime);
	}

	let lo = 0;
	let hi = sorted.length - 1;
	while (lo < hi - 1) {
		const mid = (lo + hi) >>> 1;
		if (sorted[mid].timeMs <= normalizedTime) {
			lo = mid;
		} else {
			hi = mid;
		}
	}

	return interpolateBetween(sorted[lo], sorted[hi], normalizedTime);
}

export function computeCursorPresentation({
	telemetry,
	timeMs,
	totalMs,
	settings,
	previousFocus,
	available,
}: {
	telemetry: CursorTelemetryPoint[];
	timeMs: number;
	totalMs: number;
	settings: CursorEnhancementSettings;
	previousFocus: ZoomFocus | null;
	available: boolean;
}): CursorPresentation | null {
	if (!available || !settings.enabled || telemetry.length === 0) {
		return null;
	}

	const rawFocus = interpolateCursorAtLoopAware(
		telemetry,
		timeMs,
		totalMs,
		settings.loopForPlayback,
	);
	if (!rawFocus) {
		return null;
	}

	const pastFocus = interpolateCursorAtLoopAware(
		telemetry,
		Math.max(0, timeMs - settings.idleDelayMs),
		totalMs,
		settings.loopForPlayback,
	);

	const movement = pastFocus
		? Math.hypot(rawFocus.cx - pastFocus.cx, rawFocus.cy - pastFocus.cy)
		: Number.POSITIVE_INFINITY;
	const opacity = settings.hideStatic && movement < CURSOR_HIDE_DISTANCE ? 0 : 1;
	const smoothedFocus = previousFocus
		? smoothCursorFocus(rawFocus, previousFocus, settings.smoothing)
		: rawFocus;

	return {
		focus: smoothedFocus,
		opacity,
		scale: settings.scale,
		sizePx: {
			width: CURSOR_SVG_SIZE.width * settings.scale,
			height: CURSOR_SVG_SIZE.height * settings.scale,
		},
		anchorPx: {
			x: 4 * settings.scale,
			y: 4 * settings.scale,
		},
	};
}

export function computeWebcamAvoidanceTransform({
	webcamRect,
	stageSize,
	cursorFocus,
	enabled,
}: {
	webcamRect: RenderRect | null;
	stageSize: { width: number; height: number };
	cursorFocus: ZoomFocus | null;
	enabled: boolean;
}): WebcamAvoidanceTransform {
	if (!enabled || !webcamRect || !cursorFocus) {
		return { translateX: 0, translateY: 0, scale: 1 };
	}

	const cursorX = cursorFocus.cx * stageSize.width;
	const cursorY = cursorFocus.cy * stageSize.height;
	const nearestX = Math.max(webcamRect.x, Math.min(cursorX, webcamRect.x + webcamRect.width));
	const nearestY = Math.max(webcamRect.y, Math.min(cursorY, webcamRect.y + webcamRect.height));
	const distance = Math.hypot(cursorX - nearestX, cursorY - nearestY);
	const threshold = Math.max(80, Math.min(webcamRect.width, webcamRect.height) * 0.8);

	if (distance >= threshold) {
		return { translateX: 0, translateY: 0, scale: 1 };
	}

	const centerX = webcamRect.x + webcamRect.width / 2;
	const centerY = webcamRect.y + webcamRect.height / 2;
	let dx = centerX - cursorX;
	let dy = centerY - cursorY;
	if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
		dx = 1;
		dy = 1;
	}

	const magnitude = Math.hypot(dx, dy) || 1;
	const proximity = (threshold - distance) / threshold;
	const scale = 1 - proximity * 0.14;
	const pushDistance = 26 + proximity * 42;
	const shiftedCenterX = centerX + (dx / magnitude) * pushDistance;
	const shiftedCenterY = centerY + (dy / magnitude) * pushDistance;
	const scaledWidth = webcamRect.width * scale;
	const scaledHeight = webcamRect.height * scale;
	const clampedCenterX = Math.max(
		scaledWidth / 2,
		Math.min(stageSize.width - scaledWidth / 2, shiftedCenterX),
	);
	const clampedCenterY = Math.max(
		scaledHeight / 2,
		Math.min(stageSize.height - scaledHeight / 2, shiftedCenterY),
	);

	return {
		translateX: clampedCenterX - centerX,
		translateY: clampedCenterY - centerY,
		scale,
	};
}

export function smoothAvoidanceTransform(
	previous: WebcamAvoidanceTransform,
	next: WebcamAvoidanceTransform,
	factor: number,
): WebcamAvoidanceTransform {
	return {
		translateX: previous.translateX + (next.translateX - previous.translateX) * factor,
		translateY: previous.translateY + (next.translateY - previous.translateY) * factor,
		scale: previous.scale + (next.scale - previous.scale) * factor,
	};
}

export function getSyntheticCursorDataUrl(): string {
	const svg = `
		<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36" fill="none">
			<path d="M4 3L4.5 26.5L10.3 20.5L14.2 31.8C14.5 32.7 15.5 33.1 16.4 32.8L19.3 31.8C20.2 31.5 20.6 30.4 20.2 29.5L16.1 18.7L24.6 18.5L4 3Z" fill="white"/>
			<path d="M4 3L4.5 26.5L10.3 20.5L14.2 31.8C14.5 32.7 15.5 33.1 16.4 32.8L19.3 31.8C20.2 31.5 20.6 30.4 20.2 29.5L16.1 18.7L24.6 18.5L4 3Z" stroke="rgba(10,14,20,0.9)" stroke-width="1.6" stroke-linejoin="round"/>
		</svg>
	`;
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function drawSyntheticCursor(
	ctx: CanvasRenderingContext2D,
	cursorImage: CanvasImageSource,
	presentation: CursorPresentation,
	stageSize: { width: number; height: number },
): void {
	if (presentation.opacity <= 0) {
		return;
	}

	const x = presentation.focus.cx * stageSize.width - presentation.anchorPx.x;
	const y = presentation.focus.cy * stageSize.height - presentation.anchorPx.y;
	ctx.save();
	ctx.globalAlpha = presentation.opacity;
	ctx.drawImage(cursorImage, x, y, presentation.sizePx.width, presentation.sizePx.height);
	ctx.restore();
}
