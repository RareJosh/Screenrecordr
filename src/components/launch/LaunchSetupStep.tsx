import { ArrowLeft, LoaderCircle, Mic, Monitor, RefreshCw, Video, Volume2 } from "lucide-react";
import type { ReactNode, RefObject } from "react";
import { AudioLevelMeter } from "@/components/ui/audio-level-meter";
import { Button } from "@/components/ui/button";
import type { LaunchIntent } from "./launchFlowReducer";
import { SetupPreview } from "./SetupPreview";

const INTENT_LABELS: Record<LaunchIntent, string> = {
	tutorial: "Tutorial",
	course: "Course lesson",
	update: "Team update",
	demo: "Product demo",
};

interface LaunchSetupStepProps {
	selectedIntent: LaunchIntent;
	selectedSource: ProcessedDesktopSource | null;
	sourceStatus: "idle" | "refreshing";
	sourceError: string | null;
	webcamError: string | null;
	microphoneEnabled: boolean;
	setMicrophoneEnabled: (enabled: boolean) => void;
	microphoneDeviceId?: string;
	setMicrophoneDeviceId: (deviceId: string | undefined) => void;
	micDevices: Array<{ deviceId: string; label: string }>;
	selectedMicId: string;
	setSelectedMicId: (deviceId: string) => void;
	audioLevel: number;
	systemAudioEnabled: boolean;
	setSystemAudioEnabled: (enabled: boolean) => void;
	webcamEnabled: boolean;
	setWebcamEnabled: (enabled: boolean) => Promise<boolean>;
	webcamDeviceId?: string;
	setWebcamDeviceId: (deviceId: string | undefined) => void;
	cameraDevices: Array<{ deviceId: string; label: string }>;
	selectedCameraId: string;
	setSelectedCameraId: (deviceId: string) => void;
	isCameraDevicesLoading: boolean;
	cameraDevicesError: string | null;
	previewStream: MediaStream | null;
	previewVideoRef: RefObject<HTMLVideoElement>;
	onBack: () => void;
	onOpenSourceSelector: () => Promise<void>;
	onStartRecording: () => Promise<void>;
	onContinueWithoutWebcam: () => void;
	onClearWebcamError: () => void;
	recording: boolean;
}

function ToggleCard({
	label,
	description,
	icon: Icon,
	enabled,
	onToggle,
	children,
}: {
	label: string;
	description: string;
	icon: typeof Mic;
	enabled: boolean;
	onToggle: () => void;
	children?: ReactNode;
}) {
	return (
		<div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
			<div className="flex items-start justify-between gap-4">
				<div className="space-y-1">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/25 text-[#5FD6B3]">
							<Icon className="h-4.5 w-4.5" />
						</div>
						<div>
							<p className="text-sm font-medium text-white">{label}</p>
							<p className="text-xs text-white/50">{description}</p>
						</div>
					</div>
				</div>
				<button
					type="button"
					onClick={onToggle}
					className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${enabled ? "bg-[#5FD6B3]" : "bg-white/10"}`}
				>
					<span
						className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`}
					/>
				</button>
			</div>
			{children ? <div className="mt-3">{children}</div> : null}
		</div>
	);
}

export function LaunchSetupStep({
	selectedIntent,
	selectedSource,
	sourceStatus,
	sourceError,
	webcamError,
	microphoneEnabled,
	setMicrophoneEnabled,
	microphoneDeviceId,
	setMicrophoneDeviceId,
	micDevices,
	selectedMicId,
	setSelectedMicId,
	audioLevel,
	systemAudioEnabled,
	setSystemAudioEnabled,
	webcamEnabled,
	setWebcamEnabled,
	webcamDeviceId,
	setWebcamDeviceId,
	cameraDevices,
	selectedCameraId,
	setSelectedCameraId,
	isCameraDevicesLoading,
	cameraDevicesError,
	previewStream,
	previewVideoRef,
	onBack,
	onOpenSourceSelector,
	onStartRecording,
	onContinueWithoutWebcam,
	onClearWebcamError,
	recording,
}: LaunchSetupStepProps) {
	return (
		<div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr] xl:items-start">
			<div className="space-y-5">
				<div className="flex items-center justify-between gap-4">
					<Button
						type="button"
						variant="ghost"
						onClick={onBack}
						className="h-11 rounded-full border border-white/10 bg-white/5 px-4 text-white/78 hover:bg-white/10 hover:text-white"
					>
						<ArrowLeft className="h-4 w-4" />
						Back
					</Button>
					<div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60">
						{INTENT_LABELS[selectedIntent]}
					</div>
				</div>

				<div className="space-y-1.5">
					<h2 className="text-3xl font-semibold text-white sm:text-4xl">
						Check your setup, then hit record.
					</h2>
					<p className="max-w-[34rem] text-sm leading-6 text-white/56 sm:text-base">
						Make sure the composition looks right, then start.
					</p>
				</div>

				<SetupPreview
					source={selectedSource}
					webcamEnabled={webcamEnabled}
					webcamStream={previewStream}
					videoRef={previewVideoRef}
					intentLabel={INTENT_LABELS[selectedIntent]}
				/>
			</div>

			<div className="space-y-3 rounded-[32px] border border-white/10 bg-[#11161f]/92 p-4 shadow-[0_32px_90px_rgba(0,0,0,0.42)] sm:p-5">
				<div className="space-y-3 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
					<div className="flex items-start justify-between gap-4">
						<div className="space-y-1">
							<div className="flex items-center gap-3">
								<div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/25 text-[#5FD6B3]">
									<Monitor className="h-4.5 w-4.5" />
								</div>
								<div>
									<p className="text-sm font-medium text-white">Source</p>
									<p className="text-xs text-white/50">
										{selectedSource
											? "Screen or window selected"
											: "Choose what you want to record"}
									</p>
								</div>
							</div>
						</div>
						<Button
							type="button"
							onClick={() => void onOpenSourceSelector()}
							variant="ghost"
							className="h-10 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white/80 hover:bg-white/10 hover:text-white"
						>
							{sourceStatus === "refreshing" ? (
								<LoaderCircle className="h-4 w-4 animate-spin" />
							) : (
								<RefreshCw className="h-4 w-4" />
							)}
							{selectedSource ? "Change source" : "Choose source"}
						</Button>
					</div>

					{selectedSource ? (
						<div className="rounded-2xl border border-white/10 bg-black/20 p-3">
							<p className="text-sm font-medium text-white">{selectedSource.name}</p>
							<p className="mt-1 text-xs text-white/45">Selected and ready for recording.</p>
						</div>
					) : (
						<div className="rounded-2xl border border-dashed border-white/12 bg-black/15 p-4">
							<p className="text-sm font-medium text-white">No source selected yet</p>
							<p className="mt-1 text-xs leading-5 text-white/50">
								Choose a screen or window before recording.
							</p>
						</div>
					)}

					{sourceError ? (
						<div className="rounded-2xl border border-[#FF6A6A]/35 bg-[#FF6A6A]/10 px-4 py-3 text-sm text-[#ffd0d0]">
							{sourceError}
						</div>
					) : null}
				</div>

				<ToggleCard
					label="System audio"
					description="Capture the app or screen audio when available."
					icon={Volume2}
					enabled={systemAudioEnabled}
					onToggle={() => setSystemAudioEnabled(!systemAudioEnabled)}
				/>

				<ToggleCard
					label="Microphone"
					description="Keep your voice in the recording."
					icon={Mic}
					enabled={microphoneEnabled}
					onToggle={() => setMicrophoneEnabled(!microphoneEnabled)}
				>
					{microphoneEnabled ? (
						<div className="space-y-3">
							<select
								value={microphoneDeviceId || selectedMicId}
								onChange={(e) => {
									setSelectedMicId(e.target.value);
									setMicrophoneDeviceId(e.target.value);
								}}
								className="h-11 w-full rounded-2xl border border-white/10 bg-black/20 px-3 text-sm text-white outline-none"
							>
								{micDevices.map((device) => (
									<option key={device.deviceId} value={device.deviceId} className="bg-[#121821]">
										{device.label}
									</option>
								))}
							</select>
							<div className="flex items-center gap-3 text-xs text-white/55">
								<span>Input level</span>
								<AudioLevelMeter level={audioLevel} className="h-2 w-20" />
							</div>
						</div>
					) : null}
				</ToggleCard>

				<ToggleCard
					label="Webcam"
					description="Show your face live in the composition preview."
					icon={Video}
					enabled={webcamEnabled}
					onToggle={() => {
						void (async () => {
							onClearWebcamError();
							if (webcamEnabled) {
								await setWebcamEnabled(false);
								return;
							}
							const enabled = await setWebcamEnabled(true);
							if (!enabled) {
								onClearWebcamError();
							}
						})();
					}}
				>
					{webcamEnabled ? (
						<div className="space-y-3">
							<select
								value={webcamDeviceId || selectedCameraId}
								onChange={(e) => {
									setSelectedCameraId(e.target.value);
									setWebcamDeviceId(e.target.value);
								}}
								className="h-11 w-full rounded-2xl border border-white/10 bg-black/20 px-3 text-sm text-white outline-none"
								disabled={isCameraDevicesLoading || cameraDevices.length === 0}
							>
								{cameraDevices.map((device) => (
									<option key={device.deviceId} value={device.deviceId} className="bg-[#121821]">
										{device.label}
									</option>
								))}
							</select>
							<p className="text-xs text-white/50">
								{isCameraDevicesLoading
									? "Searching for cameras..."
									: cameraDevicesError
										? cameraDevicesError
										: previewStream
											? "Live preview is ready."
											: "The preview appears here once the camera is ready."}
							</p>
						</div>
					) : null}
				</ToggleCard>

				{webcamError ? (
					<div className="space-y-3 rounded-3xl border border-[#FFB46A]/35 bg-[#FFB46A]/10 p-4">
						<div>
							<p className="text-sm font-medium text-white">Webcam unavailable right now</p>
							<p className="mt-1 text-xs leading-5 text-white/60">{webcamError}</p>
						</div>
						<div className="flex flex-wrap gap-3">
							<Button
								type="button"
								onClick={() => {
									void (async () => {
										onClearWebcamError();
										await setWebcamEnabled(true);
									})();
								}}
								className="h-11 rounded-full bg-white text-black hover:bg-white/90"
							>
								Retry webcam
							</Button>
							<Button
								type="button"
								variant="ghost"
								onClick={onContinueWithoutWebcam}
								className="h-11 rounded-full border border-white/10 bg-white/5 px-4 text-white/78 hover:bg-white/10 hover:text-white"
							>
								Continue without webcam
							</Button>
						</div>
					</div>
				) : null}

				<div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-xs leading-5 text-white/48">
						Screenrecordr re-checks your source before recording starts.
					</p>
					<Button
						type="button"
						onClick={() => void onStartRecording()}
						disabled={recording}
						className="h-14 rounded-full bg-[#5FD6B3] px-7 text-sm font-semibold text-black shadow-[0_20px_50px_rgba(95,214,179,0.24)] hover:bg-[#72E3C2]"
					>
						Start recording
					</Button>
				</div>
			</div>
		</div>
	);
}
