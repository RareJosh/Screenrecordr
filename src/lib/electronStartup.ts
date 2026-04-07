export function shouldCreateWindowOnActivate(appReady: boolean, openWindowCount: number) {
	return appReady && openWindowCount === 0;
}
