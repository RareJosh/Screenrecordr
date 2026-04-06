import { LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export type PostRecordFlowStatus = "hidden" | "ready" | "analyzing" | "suggestions" | "empty";

interface PostRecordSuggestionTrayProps {
	status: PostRecordFlowStatus;
	suggestionCount: number;
	onKeepAll: () => void;
	onReview: () => void;
	onDiscard: () => void;
	onDismissEmpty: () => void;
}

export function PostRecordSuggestionTray({
	status,
	suggestionCount,
	onKeepAll,
	onReview,
	onDiscard,
	onDismissEmpty,
}: PostRecordSuggestionTrayProps) {
	if (status === "hidden") {
		return null;
	}

	return (
		<div className="pointer-events-none absolute inset-x-0 top-5 z-20 flex justify-center px-4">
			<div className="pointer-events-auto w-full max-w-[540px] rounded-[28px] border border-white/10 bg-[rgba(10,14,20,0.88)] p-4 shadow-[0_28px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-5">
				<div className="flex items-start gap-3">
					<div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#5FD6B3]/16 text-[#5FD6B3]">
						{status === "analyzing" ? (
							<LoaderCircle className="h-5 w-5 animate-spin" />
						) : (
							<Sparkles className="h-5 w-5" />
						)}
					</div>
					<div className="min-w-0 flex-1 space-y-1.5">
						{status === "ready" ? (
							<>
								<p className="text-sm font-medium text-white">Recording ready</p>
								<p className="text-sm leading-6 text-white/58">
									Screenrecordr is preparing a few zoom suggestions before you start editing.
								</p>
							</>
						) : null}
						{status === "analyzing" ? (
							<>
								<p className="text-sm font-medium text-white">Analyzing key moments</p>
								<p className="text-sm leading-6 text-white/58">
									The editor is ready. Smart zoom suggestions will slide in as soon as they are
									prepared.
								</p>
							</>
						) : null}
						{status === "suggestions" ? (
							<>
								<p className="text-sm font-medium text-white">Suggested zooms are ready</p>
								<p className="text-sm leading-6 text-white/58">
									We found {suggestionCount} likely moments worth emphasizing. Keep them all, review
									them in the timeline, or discard them.
								</p>
								<div className="flex flex-wrap gap-3 pt-3">
									<Button
										type="button"
										onClick={onKeepAll}
										className="h-11 rounded-full bg-white px-5 text-sm font-semibold text-black hover:bg-white/90"
									>
										Keep all
									</Button>
									<Button
										type="button"
										variant="ghost"
										onClick={onReview}
										className="h-11 rounded-full border border-white/10 bg-white/5 px-5 text-sm text-white/80 hover:bg-white/10 hover:text-white"
									>
										Review
									</Button>
									<Button
										type="button"
										variant="ghost"
										onClick={onDiscard}
										className="h-11 rounded-full border border-white/10 bg-white/5 px-5 text-sm text-white/65 hover:bg-white/10 hover:text-white"
									>
										Discard
									</Button>
								</div>
							</>
						) : null}
						{status === "empty" ? (
							<>
								<p className="text-sm font-medium text-white">No suggestions this time</p>
								<p className="text-sm leading-6 text-white/58">
									We did not find strong cursor dwell moments worth auto-zooming. You can keep
									editing normally and add zooms manually if you want.
								</p>
								<div className="pt-3">
									<Button
										type="button"
										variant="ghost"
										onClick={onDismissEmpty}
										className="h-11 rounded-full border border-white/10 bg-white/5 px-5 text-sm text-white/80 hover:bg-white/10 hover:text-white"
									>
										Keep editing
									</Button>
								</div>
							</>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
}
