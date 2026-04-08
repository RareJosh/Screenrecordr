import path from "node:path";
import { fileURLToPath } from "node:url";
import { BrowserWindow, ipcMain, screen } from "electron";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const APP_ROOT = path.join(__dirname, "..");
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
const RENDERER_DIST = path.join(APP_ROOT, "dist");
const HEADLESS = process.env["HEADLESS"] === "true";

let hudOverlayWindow: BrowserWindow | null = null;

type HudOverlayMode = "launcher" | "setup" | "recording";

function getHudOverlayWindowLayout(mode: HudOverlayMode, workArea: Electron.Rectangle) {
	if (mode === "setup") {
		const width = Math.min(1080, Math.max(980, Math.floor(workArea.width * 0.7)));
		const height = 420;
		return {
			width,
			height,
			minWidth: 980,
			minHeight: 420,
			x: Math.floor(workArea.x + (workArea.width - width) / 2),
			y: Math.floor(workArea.y + (workArea.height - height) / 2),
		};
	}

	if (mode === "recording") {
		const width = 920;
		const height = 380;
		return {
			width,
			height,
			minWidth: 860,
			minHeight: 340,
			x: Math.floor(workArea.x + (workArea.width - width) / 2),
			y: Math.floor(workArea.y + (workArea.height - height) / 2),
		};
	}

	const width = Math.min(1080, Math.max(980, Math.floor(workArea.width * 0.72)));
	const height = 540;
	return {
		width,
		height,
		minWidth: 980,
		minHeight: 520,
		x: Math.floor(workArea.x + (workArea.width - width) / 2),
		y: Math.floor(workArea.y + (workArea.height - height) / 2),
	};
}

ipcMain.on("hud-overlay-hide", () => {
	if (hudOverlayWindow && !hudOverlayWindow.isDestroyed()) {
		hudOverlayWindow.minimize();
	}
});

export function createHudOverlayWindow(): BrowserWindow {
	const primaryDisplay = screen.getPrimaryDisplay();
	const { workArea } = primaryDisplay;
	const layout = getHudOverlayWindowLayout("launcher", workArea);

	const win = new BrowserWindow({
		width: layout.width,
		height: layout.height,
		minWidth: layout.minWidth,
		minHeight: layout.minHeight,
		x: layout.x,
		y: layout.y,
		frame: false,
		title: "Screenrecordr",
		transparent: false,
		resizable: true,
		alwaysOnTop: false,
		skipTaskbar: false,
		hasShadow: true,
		backgroundColor: "#08090B",
		show: !HEADLESS,
		webPreferences: {
			preload: path.join(__dirname, "preload.mjs"),
			nodeIntegration: false,
			contextIsolation: true,
			backgroundThrottling: false,
		},
	});

	win.webContents.on("did-finish-load", () => {
		win?.webContents.send("main-process-message", new Date().toLocaleString());
	});

	hudOverlayWindow = win;

	win.on("closed", () => {
		if (hudOverlayWindow === win) {
			hudOverlayWindow = null;
		}
	});

	if (VITE_DEV_SERVER_URL) {
		win.loadURL(VITE_DEV_SERVER_URL + "?windowType=hud-overlay");
	} else {
		win.loadFile(path.join(RENDERER_DIST, "index.html"), {
			query: { windowType: "hud-overlay" },
		});
	}

	return win;
}

export function updateHudOverlayWindowMode(window: BrowserWindow, mode: HudOverlayMode) {
	const { workArea } = screen.getPrimaryDisplay();
	const layout = getHudOverlayWindowLayout(mode, workArea);
	window.setMinimumSize(layout.minWidth, layout.minHeight);
	window.setBounds(
		{
			x: layout.x,
			y: layout.y,
			width: layout.width,
			height: layout.height,
		},
		true,
	);
}

export function createEditorWindow(): BrowserWindow {
	const isMac = process.platform === "darwin";

	const win = new BrowserWindow({
		width: 1200,
		height: 800,
		minWidth: 800,
		minHeight: 600,
		...(isMac && {
			titleBarStyle: "hiddenInset",
			trafficLightPosition: { x: 12, y: 12 },
		}),
		transparent: false,
		resizable: true,
		alwaysOnTop: false,
		skipTaskbar: false,
		title: "Screenrecordr",
		backgroundColor: "#000000",
		show: !HEADLESS,
		webPreferences: {
			preload: path.join(__dirname, "preload.mjs"),
			nodeIntegration: false,
			contextIsolation: true,
			webSecurity: false,
			backgroundThrottling: false,
		},
	});

	// Maximize the window by default
	win.maximize();

	win.webContents.on("did-finish-load", () => {
		win?.webContents.send("main-process-message", new Date().toLocaleString());
	});

	if (VITE_DEV_SERVER_URL) {
		win.loadURL(VITE_DEV_SERVER_URL + "?windowType=editor");
	} else {
		win.loadFile(path.join(RENDERER_DIST, "index.html"), {
			query: { windowType: "editor" },
		});
	}

	return win;
}

export function createSourceSelectorWindow(): BrowserWindow {
	const { width, height } = screen.getPrimaryDisplay().workAreaSize;
	const windowWidth = 860;
	const windowHeight = 640;

	const win = new BrowserWindow({
		width: windowWidth,
		height: windowHeight,
		minWidth: windowWidth,
		minHeight: windowHeight,
		maxWidth: windowWidth,
		maxHeight: windowHeight,
		x: Math.round((width - windowWidth) / 2),
		y: Math.round((height - windowHeight) / 2),
		frame: false,
		resizable: false,
		alwaysOnTop: true,
		transparent: true,
		backgroundColor: "#00000000",
		webPreferences: {
			preload: path.join(__dirname, "preload.mjs"),
			nodeIntegration: false,
			contextIsolation: true,
		},
	});

	if (VITE_DEV_SERVER_URL) {
		win.loadURL(VITE_DEV_SERVER_URL + "?windowType=source-selector");
	} else {
		win.loadFile(path.join(RENDERER_DIST, "index.html"), {
			query: { windowType: "source-selector" },
		});
	}

	return win;
}
