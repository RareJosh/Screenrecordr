import { Languages, Minus, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { BsPauseCircle, BsPlayCircle, BsRecordCircle } from "react-icons/bs";
import { FaRegStopCircle } from "react-icons/fa";
import { useI18n, useScopedT } from "@/contexts/I18nContext";
import { type Locale, SUPPORTED_LOCALES } from "@/i18n/config";
import { getLocaleName } from "@/i18n/loader";
import { useAudioLevelMeter } from "../../hooks/useAudioLevelMeter";
import { useCameraDevices } from "../../hooks/useCameraDevices";
import { useMicrophoneDevices } from "../../hooks/useMicrophoneDevices";
import { useScreenRecorder } from "../../hooks/useScreenRecorder";
import { Button } from "../ui/button";
import { LaunchIntentStep } from "./LaunchIntentStep";
import { LaunchSetupStep } from "./LaunchSetupStep";
import styles from "./LaunchWindow.module.css";
import { initialLaunchFlowState, type LaunchIntent, launchFlowReducer } from "./launchFlowReducer";

function intentSummary(intent: LaunchIntent | null) {
	switch (intent) {
		case "tutorial":
			return "Tutorial";
		case "course":
			return "Course lesson";
		case "update":
			return "Team update";
		case "demo":
			return "Product demo";
		default:
			return "Recording";
	}
}

export function LaunchWindow() {
	const { locale, setLocale } = useI18n();
	const t = useScopedT("launch");
	const [flowState, dispatch] = useReducer(launchFlowReducer, initialLaunchFlowState);
	const [previewStream, setPreviewStream] = useState<MediaStream | null>(null);
	const previewVideoRef = useRef<HTMLVideoElement>(null);

	const {
		recording,
		paused,
		elapsedSeconds,
		toggleRecording,
		togglePaused,
		restartRecording,
		cancelRecording,
		microphoneEnabled,
		setMicrophoneEnabled,
		microphoneDeviceId,
		setMicrophoneDeviceId,
		systemAudioEnabled,
		setSystemAudioEnabled,
		webcamEnabled,
		setWebcamEnabled,
		webcamDeviceId,
		setWebcamDeviceId,
	} = useScreenRecorder();

	const { level } = useAudioLevelMeter({
		enabled: microphoneEnabled && !recording,
		deviceId: microphoneDeviceId,
	});

	const {
		devices: micDevices,
		selectedDeviceId: selectedMicId,
		setSelectedDeviceId: setSelectedMicId,
	} = useMicrophoneDevices(microphoneEnabled);

	const {
		devices: cameraDevices,
		selectedDeviceId: selectedCameraId,
		setSelectedDeviceId: setSelectedCameraId,
		isLoading: isCameraDevicesLoading,
		error: cameraDevicesError,
	} = useCameraDevices(webcamEnabled);

	useEffect(() => {
		if (selectedMicId && selectedMicId !== "default") {
			setMicrophoneDeviceId(selectedMicId);
		}
	}, [selectedMicId, setMicrophoneDeviceId]);

	useEffect(() => {
		if (selectedCameraId) {
			setWebcamDeviceId(selectedCameraId);
		}
	}, [selectedCameraId, setWebcamDeviceId]);

	const refreshSelectedSource = useCallback(async () => {
		dispatch({ type: "source-refreshing" });
		const source = await window.electronAPI.getSelectedSource();
		dispatch({ type: "source-updated", source });
		return source;
	}, []);

	useEffect(() => {
		if (flowState.step !== "setup" || recording) {
			return;
		}

		void refreshSelectedSource();

		const handleFocus = () => {
			void refreshSelectedSource();
		};

		window.addEventListener("focus", handleFocus);
		return () => window.removeEventListener("focus", handleFocus);
	}, [flowState.step, recording, refreshSelectedSource]);

	useEffect(() => {
		if (!previewVideoRef.current) return;
		previewVideoRef.current.srcObject = previewStream;
	}, [previewStream]);

	useEffect(() => {
		let cancelled = false;

		async function loadPreviewStream() {
			if (flowState.step !== "setup" || recording || !webcamEnabled) {
				setPreviewStream((current) => {
					current?.getTracks().forEach((track) => track.stop());
					return null;
				});
				return;
			}

			try {
				const stream = await navigator.mediaDevices.getUserMedia({
					audio: false,
					video: webcamDeviceId
						? {
								deviceId: { exact: webcamDeviceId },
								width: { ideal: 1280 },
								height: { ideal: 720 },
								frameRate: { ideal: 30, max: 30 },
							}
						: {
								width: { ideal: 1280 },
								height: { ideal: 720 },
								frameRate: { ideal: 30, max: 30 },
							},
				});

				if (cancelled) {
					stream.getTracks().forEach((track) => track.stop());
					return;
				}

				dispatch({ type: "clear-webcam-error" });
				setPreviewStream((current) => {
					current?.getTracks().forEach((track) => track.stop());
					return stream;
				});
			} catch (error) {
				if (cancelled) return;
				await setWebcamEnabled(false);
				setPreviewStream((current) => {
					current?.getTracks().forEach((track) => track.stop());
					return null;
				});
				dispatch({
					type: "webcam-error",
					message:
						error instanceof Error
							? error.message
							: "Screenrecordr could not start the webcam preview.",
				});
			}
		}

		void loadPreviewStream();

		return () => {
			cancelled = true;
			setPreviewStream((current) => {
				current?.getTracks().forEach((track) => track.stop());
				return null;
			});
		};
	}, [flowState.step, recording, webcamEnabled, webcamDeviceId, setWebcamEnabled]);

	const openSourceSelector = async () => {
		dispatch({ type: "clear-source-error" });
		await window.electronAPI.openSourceSelector();
		window.setTimeout(() => {
			void refreshSelectedSource();
		}, 250);
	};

	const openVideoFile = async () => {
		const result = await window.electronAPI.openVideoFilePicker();
		if (result.canceled || !result.success || !result.path) return;
		await window.electronAPI.setCurrentVideoPath(result.path);
		await window.electronAPI.switchToEditor();
	};

	const openProjectFile = async () => {
		const result = await window.electronAPI.loadProjectFile();
		if (result.canceled || !result.success) return;
		await window.electronAPI.switchToEditor();
	};

	const handleStartRecording = async () => {
		dispatch({ type: "clear-source-error" });
		const selectedSource = await refreshSelectedSource();
		if (!selectedSource) {
			dispatch({
				type: "source-error",
				message: "Choose a screen or window before you start recording.",
			});
			return;
		}

		void toggleRecording();
	};

	const handleContinueWithoutWebcam = () => {
		void setWebcamEnabled(false);
		dispatch({ type: "clear-webcam-error" });
	};

	const handleSetWebcamEnabled = async (enabled: boolean) => {
		if (!enabled) {
			dispatch({ type: "clear-webcam-error" });
			return setWebcamEnabled(false);
		}

		dispatch({ type: "clear-webcam-error" });
		const didEnable = await setWebcamEnabled(true);
		if (!didEnable) {
			dispatch({
				type: "webcam-error",
				message:
					"Screenrecordr could not enable the webcam. Check camera permissions and try again.",
			});
		}
		return didEnable;
	};

	const sendHudOverlayHide = () => {
		window.electronAPI?.hudOverlayHide?.();
	};

	const sendHudOverlayClose = () => {
		window.electronAPI?.hudOverlayClose?.();
	};

	const selectedIntentLabel = useMemo(
		() => intentSummary(flowState.selectedIntent),
		[flowState.selectedIntent],
	);

	return (
		<div className="min-h-screen bg-[#08090B] text-white">
			<div className={`flex min-h-screen flex-col ${styles.electronDrag}`}>
				<header className="flex items-center justify-between px-5 py-4 text-sm text-white/70">
					<div className={`flex items-center gap-3 ${styles.electronNoDrag}`}>
						<div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-semibold text-white">
							SR
						</div>
						<div>
							<p className="text-sm font-medium text-white">Screenrecordr</p>
							<p className="text-xs text-white/45">Softorino preview build</p>
						</div>
					</div>

					<div className={`flex items-center gap-2 ${styles.electronNoDrag}`}>
						<div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white/70">
							<Languages size={14} />
							<select
								value={locale}
								onChange={(e) => setLocale(e.target.value as Locale)}
								className="bg-transparent text-xs font-medium outline-none"
							>
								{SUPPORTED_LOCALES.map((loc) => (
									<option key={loc} value={loc} className="bg-[#121821] text-white">
										{getLocaleName(loc)}
									</option>
								))}
							</select>
						</div>
						<button
							type="button"
							onClick={sendHudOverlayHide}
							className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
							title={t("tooltips.hideHUD")}
						>
							<Minus size={16} />
						</button>
						<button
							type="button"
							onClick={sendHudOverlayClose}
							className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white"
							title={t("tooltips.closeApp")}
						>
							<X size={16} />
						</button>
					</div>
				</header>

				<main className={`flex-1 px-5 pb-5 pt-2 sm:px-8 sm:pb-8 ${styles.electronNoDrag}`}>
					<div className="mx-auto max-w-[1320px] rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(19,24,33,0.98),rgba(10,12,16,0.98))] p-6 shadow-[0_60px_160px_rgba(0,0,0,0.48)] sm:p-8 xl:p-10">
						{recording ? (
							<div className="flex min-h-[640px] items-center justify-center px-4">
								<div className="w-full max-w-[760px] rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-7 text-center shadow-[0_40px_120px_rgba(0,0,0,0.42)] sm:p-8">
									<div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300">
										<BsRecordCircle className="h-4 w-4 animate-pulse" />
										Recording live
									</div>
									<div className="space-y-3">
										<h1 className="text-4xl font-semibold text-white sm:text-5xl">
											{selectedIntentLabel}
										</h1>
										<p className="text-sm text-white/56 sm:text-base">
											Keep this nearby for a quick pause or stop. The rest of the screen can stay
											focused on the thing you are recording.
										</p>
									</div>
									<div className="my-8 rounded-[28px] border border-white/10 bg-black/25 px-8 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
										<div className="text-[11px] uppercase tracking-[0.18em] text-white/42">
											Elapsed time
										</div>
										<div className="mt-2 text-6xl font-semibold tabular-nums text-white sm:text-7xl">
											{new Date(elapsedSeconds * 1000).toISOString().slice(14, 19)}
										</div>
									</div>
									<div className="flex flex-wrap items-center justify-center gap-3">
										<Button
											type="button"
											onClick={togglePaused}
											variant="ghost"
											className="h-12 rounded-full border border-white/10 bg-white/5 px-5 text-white/78 hover:bg-white/10 hover:text-white"
										>
											{paused ? (
												<BsPlayCircle className="h-4 w-4" />
											) : (
												<BsPauseCircle className="h-4 w-4" />
											)}
											{paused ? "Resume" : "Pause"}
										</Button>
										<Button
											type="button"
											onClick={restartRecording}
											variant="ghost"
											className="h-12 rounded-full border border-white/10 bg-white/5 px-5 text-white/78 hover:bg-white/10 hover:text-white"
										>
											Restart
										</Button>
										<Button
											type="button"
											onClick={cancelRecording}
											variant="ghost"
											className="h-12 rounded-full border border-white/10 bg-white/5 px-5 text-white/78 hover:bg-white/10 hover:text-white"
										>
											Cancel
										</Button>
										<Button
											type="button"
											onClick={toggleRecording}
											className="h-12 rounded-full bg-[#FF6A6A] px-6 text-sm font-semibold text-white hover:bg-[#ff7878]"
										>
											<FaRegStopCircle className="h-4 w-4" />
											Stop recording
										</Button>
									</div>
								</div>
							</div>
						) : flowState.step === "intent" ? (
							<LaunchIntentStep
								onSelectIntent={(intent) => dispatch({ type: "intent-selected", intent })}
								onOpenVideoFile={openVideoFile}
								onOpenProjectFile={openProjectFile}
							/>
						) : flowState.selectedIntent ? (
							<LaunchSetupStep
								selectedIntent={flowState.selectedIntent}
								selectedSource={flowState.selectedSource}
								sourceStatus={flowState.sourceStatus}
								sourceError={flowState.sourceError}
								webcamError={flowState.webcamError}
								microphoneEnabled={microphoneEnabled}
								setMicrophoneEnabled={setMicrophoneEnabled}
								microphoneDeviceId={microphoneDeviceId}
								setMicrophoneDeviceId={setMicrophoneDeviceId}
								micDevices={micDevices}
								selectedMicId={selectedMicId}
								setSelectedMicId={setSelectedMicId}
								audioLevel={level}
								systemAudioEnabled={systemAudioEnabled}
								setSystemAudioEnabled={setSystemAudioEnabled}
								webcamEnabled={webcamEnabled}
								setWebcamEnabled={handleSetWebcamEnabled}
								webcamDeviceId={webcamDeviceId}
								setWebcamDeviceId={setWebcamDeviceId}
								cameraDevices={cameraDevices}
								selectedCameraId={selectedCameraId}
								setSelectedCameraId={setSelectedCameraId}
								isCameraDevicesLoading={isCameraDevicesLoading}
								cameraDevicesError={cameraDevicesError}
								previewStream={previewStream}
								previewVideoRef={previewVideoRef}
								onBack={() => dispatch({ type: "back-to-intents" })}
								onOpenSourceSelector={openSourceSelector}
								onStartRecording={handleStartRecording}
								onContinueWithoutWebcam={handleContinueWithoutWebcam}
								onClearWebcamError={() => dispatch({ type: "clear-webcam-error" })}
								recording={recording}
							/>
						) : null}
					</div>
				</main>
			</div>
		</div>
	);
}
