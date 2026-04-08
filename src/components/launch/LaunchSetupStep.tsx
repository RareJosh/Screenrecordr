import { ArrowLeft, LoaderCircle, Mic, Monitor, RefreshCw, Video, Volume2 } from "lucide-react";
import { AudioLevelMeter } from "@/components/ui/audio-level-meter";
import { Button } from "@/components/ui/button";

interface LaunchSetupStepProps {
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
	onBack: () => void;
	onOpenSourceSelector: () => Promise<void>;
	onStartRecording: () => Promise<void>;
	onContinueWithoutWebcam: () => void;
	onClearWebcamError: () => void;
	recording: boolean;
}

function ToggleChip({
	label,
	active,
	icon: Icon,
	onClick,
}: {
	label: string;
	active: boolean;
	icon: typeof Mic;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`flex h-14 items-center gap-3 rounded-[18px] border px-4 transition-all ${
				active
					? "border-[#5FD6B3]/45 bg-[#5FD6B3]/12 text-white"
					: "border-white/10 bg-white/[0.04] text-white/70 hover:border-white/20 hover:bg-white/[0.06]"
			}`}
		>
			<div
				className={`flex h-8 w-8 items-center justify-center rounded-xl ${active ? "bg-[#5FD6B3]/18 text-[#5FD6B3]" : "bg-black/20 text-white/55"}`}
			>
				<Icon className="h-4 w-4" />
			</div>
			<div className="min-w-0 text-left">
				<p className="text-sm font-medium leading-none">{label}</p>
				<p className="mt-1 text-[11px] leading-none text-white/45">{active ? "On" : "Off"}</p>
			</div>
		</button>
	);
}

export function LaunchSetupStep({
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
	onBack,
	onOpenSourceSelector,
	onStartRecording,
	onContinueWithoutWebcam,
	onClearWebcamError,
	recording,
}: LaunchSetupStepProps) {
	return (
		<div className="mx-auto flex w-full max-w-[1080px] flex-col gap-4 pt-2">
			<div className="flex items-center justify-between gap-3">
				<Button
					type="button"
					variant="ghost"
					onClick={onBack}
					className="h-11 rounded-full border border-white/10 bg-white/5 px-4 text-white/78 hover:bg-white/10 hover:text-white"
				>
					<ArrowLeft className="h-4 w-4" />
					Back
				</Button>
				<div>
					<h2 className="text-[28px] font-semibold leading-tight text-white sm:text-[32px]">
						Check your setup, then hit record.
					</h2>
				</div>
			</div>

			<div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(19,24,33,0.98),rgba(10,12,16,0.98))] p-4 shadow-[0_36px_90px_rgba(0,0,0,0.4)]">
				<div className="grid gap-3 lg:grid-cols-[1.3fr_repeat(3,0.8fr)_auto]">
					<button
						type="button"
						onClick={() => void onOpenSourceSelector()}
						className="flex h-14 items-center justify-between gap-4 rounded-[18px] border border-white/10 bg-white/[0.04] px-4 text-left transition-all hover:border-white/20 hover:bg-white/[0.06]"
					>
						<div className="flex min-w-0 items-center gap-3">
							<div className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/20 text-[#5FD6B3]">
								<Monitor className="h-4 w-4" />
							</div>
							<div className="min-w-0">
								<p className="text-sm font-medium text-white">
									{selectedSource ? selectedSource.name : "Choose source"}
								</p>
								<p className="mt-1 text-[11px] text-white/45">
									{selectedSource ? "Display or window selected" : "Pick a display or window"}
								</p>
							</div>
						</div>
						<div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
							{sourceStatus === "refreshing" ? (
								<LoaderCircle className="h-4 w-4 animate-spin" />
							) : (
								<RefreshCw className="h-4 w-4" />
							)}
						</div>
					</button>

					<ToggleChip
						label="Camera"
						active={webcamEnabled}
						icon={Video}
						onClick={() => {
							void (async () => {
								onClearWebcamError();
								if (webcamEnabled) {
									await setWebcamEnabled(false);
									return;
								}
								await setWebcamEnabled(true);
							})();
						}}
					/>

					<ToggleChip
						label="Microphone"
						active={microphoneEnabled}
						icon={Mic}
						onClick={() => setMicrophoneEnabled(!microphoneEnabled)}
					/>

					<ToggleChip
						label="System audio"
						active={systemAudioEnabled}
						icon={Volume2}
						onClick={() => setSystemAudioEnabled(!systemAudioEnabled)}
					/>

					<Button
						type="button"
						onClick={() => void onStartRecording()}
						disabled={recording}
						className="h-14 rounded-[18px] bg-[#5FD6B3] px-6 text-sm font-semibold text-black shadow-[0_20px_50px_rgba(95,214,179,0.22)] hover:bg-[#72E3C2]"
					>
						Start recording
					</Button>
				</div>

				<div className="mt-3 grid gap-3 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr_auto]">
					<div className="rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75">
						{sourceError ? (
							<span className="text-[#ffd0d0]">{sourceError}</span>
						) : selectedSource ? (
							<span>{selectedSource.name}</span>
						) : (
							<span className="text-white/45">No source selected yet</span>
						)}
					</div>

					<div className="rounded-[18px] border border-white/10 bg-black/20 px-3 py-3">
						{webcamEnabled ? (
							<select
								value={webcamDeviceId || selectedCameraId}
								onChange={(e) => {
									setSelectedCameraId(e.target.value);
									setWebcamDeviceId(e.target.value);
								}}
								className="h-9 w-full rounded-xl border border-white/10 bg-[#121821] px-3 text-xs text-white outline-none"
								disabled={isCameraDevicesLoading || cameraDevices.length === 0}
							>
								{cameraDevices.map((device) => (
									<option key={device.deviceId} value={device.deviceId}>
										{device.label}
									</option>
								))}
							</select>
						) : (
							<p className="flex h-9 items-center text-xs text-white/45">No camera</p>
						)}
					</div>

					<div className="rounded-[18px] border border-white/10 bg-black/20 px-3 py-3">
						{microphoneEnabled ? (
							<div className="space-y-2">
								<select
									value={microphoneDeviceId || selectedMicId}
									onChange={(e) => {
										setSelectedMicId(e.target.value);
										setMicrophoneDeviceId(e.target.value);
									}}
									className="h-9 w-full rounded-xl border border-white/10 bg-[#121821] px-3 text-xs text-white outline-none"
								>
									{micDevices.map((device) => (
										<option key={device.deviceId} value={device.deviceId}>
											{device.label}
										</option>
									))}
								</select>
								<AudioLevelMeter level={audioLevel} className="h-2 w-full" />
							</div>
						) : (
							<p className="flex h-9 items-center text-xs text-white/45">No microphone</p>
						)}
					</div>

					<div className="rounded-[18px] border border-white/10 bg-black/20 px-3 py-3 text-xs text-white/55">
						<div className="flex h-9 items-center">
							{systemAudioEnabled ? "System audio on" : "System audio off"}
						</div>
					</div>

					<div className="rounded-[18px] border border-white/10 bg-black/20 px-3 py-3 text-xs text-white/45">
						<div className="flex h-9 items-center justify-end">Ready when you are</div>
					</div>
				</div>

				{webcamError ? (
					<div className="mt-3 flex items-center justify-between gap-3 rounded-[18px] border border-[#FFB46A]/35 bg-[#FFB46A]/10 px-4 py-3">
						<p className="text-xs text-white/75">{webcamError}</p>
						<div className="flex items-center gap-2">
							<Button
								type="button"
								onClick={() => {
									void (async () => {
										onClearWebcamError();
										await setWebcamEnabled(true);
									})();
								}}
								className="h-9 rounded-full bg-white px-4 text-xs font-semibold text-black hover:bg-white/90"
							>
								Retry webcam
							</Button>
							<Button
								type="button"
								variant="ghost"
								onClick={onContinueWithoutWebcam}
								className="h-9 rounded-full border border-white/10 bg-white/5 px-4 text-xs text-white/78 hover:bg-white/10 hover:text-white"
							>
								Continue without webcam
							</Button>
						</div>
					</div>
				) : null}

				{cameraDevicesError && !webcamError ? (
					<p className="mt-3 text-xs text-white/45">{cameraDevicesError}</p>
				) : null}
			</div>
		</div>
	);
}
