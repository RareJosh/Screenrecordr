import { Monitor, Video } from "lucide-react";
import type { RefObject } from "react";

interface SetupPreviewProps {
	source: ProcessedDesktopSource | null;
	webcamEnabled: boolean;
	webcamStream: MediaStream | null;
	videoRef: RefObject<HTMLVideoElement>;
	intentLabel: string;
}

export function SetupPreview({
	source,
	webcamEnabled,
	webcamStream,
	videoRef,
	intentLabel,
}: SetupPreviewProps) {
	return (
		<div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#11161f] shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(95,214,179,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(117,184,255,0.12),transparent_32%)]" />
			<div className="relative aspect-[16/10] overflow-hidden">
				{source?.thumbnail ? (
					<img
						src={source.thumbnail}
						alt={source.name}
						className="h-full w-full object-cover opacity-90"
					/>
				) : (
					<div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0d1219] text-white/55">
						<Monitor className="h-10 w-10" />
						<div className="text-center">
							<p className="text-sm font-medium text-white/80">Choose a screen or window</p>
							<p className="text-xs text-white/45">The live composition preview appears here.</p>
						</div>
					</div>
				)}

				<div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
					<div className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70 backdrop-blur-md">
						{intentLabel}
					</div>
					<div className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] text-white/70 backdrop-blur-md">
						{source?.name ?? "No source selected"}
					</div>
				</div>

				<div className="absolute bottom-5 right-5">
					<div className="relative h-40 w-28 overflow-hidden rounded-[24px] border border-white/15 bg-[#0a0d12] shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
						{webcamEnabled && webcamStream ? (
							<video
								ref={videoRef}
								autoPlay
								muted
								playsInline
								className="h-full w-full object-cover"
							/>
						) : (
							<div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/45">
								<Video className="h-6 w-6" />
								<span className="text-[11px]">Webcam off</span>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
