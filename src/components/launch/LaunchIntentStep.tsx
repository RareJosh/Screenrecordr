import { ArrowRight, Clapperboard, GraduationCap, MessagesSquare, PlaySquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LaunchIntent } from "./launchFlowReducer";

const INTENT_META: Array<{
	intent: LaunchIntent;
	icon: typeof GraduationCap;
	label: string;
	description: string;
}> = [
	{
		intent: "tutorial",
		icon: GraduationCap,
		label: "Tutorial",
		description: "Explain a product clearly with your screen, voice, and face in one take.",
	},
	{
		intent: "course",
		icon: Clapperboard,
		label: "Course lesson",
		description: "Record a focused lesson with your webcam visible the whole time.",
	},
	{
		intent: "update",
		icon: MessagesSquare,
		label: "Team update",
		description: "Send a polished async update instead of a rushed screen recording.",
	},
	{
		intent: "demo",
		icon: PlaySquare,
		label: "Product demo",
		description: "Walk through a product or feature with a clean, presentation-ready view.",
	},
];

interface LaunchIntentStepProps {
	onSelectIntent: (intent: LaunchIntent) => void;
	onOpenVideoFile: () => void;
	onOpenProjectFile: () => void;
}

export function LaunchIntentStep({
	onSelectIntent,
	onOpenVideoFile,
	onOpenProjectFile,
}: LaunchIntentStepProps) {
	return (
		<div className="flex flex-col gap-6 pt-1">
			<section className="space-y-5">
				<div>
					<h1 className="text-[40px] font-semibold leading-[0.98] text-white sm:text-5xl xl:text-[54px]">
						What do you want to record?
					</h1>
				</div>

				<div className="grid gap-4 lg:grid-cols-4">
					{INTENT_META.map(({ intent, icon: Icon, label, description }) => (
						<button
							key={intent}
							type="button"
							onClick={() => onSelectIntent(intent)}
							className="group relative flex min-h-[208px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-5 text-left shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5FD6B3]/45 hover:bg-[linear-gradient(180deg,rgba(95,214,179,0.12),rgba(255,255,255,0.04))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5FD6B3]/70"
							aria-label={`Record a ${label.toLowerCase()}`}
						>
							<div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top_left,rgba(95,214,179,0.18),transparent_55%)] opacity-60 transition-opacity duration-200 group-hover:opacity-100" />
							<div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black/20 text-[#5FD6B3] transition-colors duration-200 group-hover:bg-[#5FD6B3]/15">
								<Icon className="h-5 w-5" />
							</div>
							<div className="relative space-y-3.5">
								<div className="space-y-2.5">
									<h2 className="text-xl font-semibold text-white">{label}</h2>
									<p className="text-sm leading-6 text-white/58">{description}</p>
								</div>
								<div className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/20 px-4 py-2.5 transition-all duration-200 group-hover:border-[#5FD6B3]/25 group-hover:bg-[#5FD6B3]/10">
									<p className="text-sm font-medium text-white/90">Select</p>
									<div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-all duration-200 group-hover:bg-[#5FD6B3]">
										<ArrowRight className="h-4 w-4" />
									</div>
								</div>
							</div>
						</button>
					))}
				</div>
			</section>

			<section>
				<div className="flex flex-wrap items-center gap-3 pt-0.5">
					<Button
						type="button"
						variant="ghost"
						onClick={onOpenProjectFile}
						className="h-11 rounded-full border border-white/10 bg-white/5 px-5 text-sm text-white/78 hover:bg-white/10 hover:text-white"
					>
						Open project
					</Button>
					<Button
						type="button"
						variant="ghost"
						onClick={onOpenVideoFile}
						className="h-11 rounded-full border border-white/10 bg-white/5 px-5 text-sm text-white/78 hover:bg-white/10 hover:text-white"
					>
						Import recording
					</Button>
				</div>
			</section>
		</div>
	);
}
