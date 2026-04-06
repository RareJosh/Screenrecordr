import { AppWindow, ArrowRight, MonitorUp, Rows3, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { MdCheck } from "react-icons/md";
import { useScopedT } from "@/contexts/I18nContext";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import styles from "./SourceSelector.module.css";

interface DesktopSource {
	id: string;
	name: string;
	thumbnail: string | null;
	display_id: string;
	appIcon: string | null;
}

export function SourceSelector() {
	const t = useScopedT("launch");
	const tc = useScopedT("common");
	const [sources, setSources] = useState<DesktopSource[]>([]);
	const [selectedSource, setSelectedSource] = useState<DesktopSource | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function fetchSources() {
			setLoading(true);
			try {
				const rawSources = await window.electronAPI.getSources({
					types: ["screen", "window"],
					thumbnailSize: { width: 320, height: 180 },
					fetchWindowIcons: true,
				});
				setSources(
					rawSources.map((source) => ({
						id: source.id,
						name:
							source.id.startsWith("window:") && source.name.includes(" — ")
								? source.name.split(" — ")[1] || source.name
								: source.name,
						thumbnail: source.thumbnail,
						display_id: source.display_id,
						appIcon: source.appIcon,
					})),
				);
			} catch (error) {
				console.error("Error loading sources:", error);
			} finally {
				setLoading(false);
			}
		}
		fetchSources();
	}, []);

	const screenSources = sources.filter((s) => s.id.startsWith("screen:"));
	const windowSources = sources.filter((s) => s.id.startsWith("window:"));

	const handleSourceSelect = (source: DesktopSource) => setSelectedSource(source);
	const handleShare = async () => {
		if (selectedSource) await window.electronAPI.selectSource(selectedSource);
	};

	if (loading) {
		return (
			<div className={`min-h-screen ${styles.shell}`}>
				<div className="flex min-h-screen items-center justify-center px-6">
					<div className="text-center">
						<div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5FD6B3]/14 text-[#5FD6B3]">
							<Sparkles className="h-5 w-5 animate-pulse" />
						</div>
						<div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-b-2 border-[#5FD6B3]" />
						<p className="text-xs tracking-[0.14em] text-white/50 uppercase">
							{t("sourceSelector.loading")}
						</p>
					</div>
				</div>
			</div>
		);
	}

	const renderSourceCard = (source: DesktopSource) => {
		const isSelected = selectedSource?.id === source.id;
		return (
			<button
				key={source.id}
				type="button"
				className={`${styles.sourceCard} ${isSelected ? styles.selected : ""} p-3 text-left`}
				onClick={() => handleSourceSelect(source)}
			>
				<div className="relative mb-3">
					<img
						src={source.thumbnail || ""}
						alt={source.name}
						className="w-full aspect-video object-cover rounded-xl"
					/>
					{isSelected && (
						<div className="absolute -top-2 -right-2">
							<div className={styles.checkBadge}>
								<MdCheck size={12} className="text-white" />
							</div>
						</div>
					)}
				</div>
				<div className="space-y-3">
					<div className="flex items-center gap-2">
						{source.appIcon ? (
							<img src={source.appIcon} alt="" className={`${styles.icon} flex-shrink-0`} />
						) : source.id.startsWith("screen:") ? (
							<MonitorUp className="h-3.5 w-3.5 flex-shrink-0 text-[#5FD6B3]" />
						) : (
							<AppWindow className="h-3.5 w-3.5 flex-shrink-0 text-[#5FD6B3]" />
						)}
						<div className={`${styles.name} truncate`}>{source.name}</div>
					</div>
					<div className="flex items-center justify-between rounded-xl border border-white/8 bg-black/20 px-3 py-2 transition-all duration-200 group-hover:border-[#5FD6B3]/25 group-hover:bg-[#5FD6B3]/10">
						<p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/48">
							{isSelected ? "Selected" : "Use this source"}
						</p>
						<div
							className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${isSelected ? "bg-[#5FD6B3] text-black" : "bg-white text-black"}`}
						>
							<ArrowRight className="h-3.5 w-3.5" />
						</div>
					</div>
				</div>
			</button>
		);
	};

	return (
		<div className={`min-h-screen flex flex-col ${styles.shell}`}>
			<div className="flex flex-col gap-6 px-6 pb-4 pt-6">
				<div className="flex items-start justify-between gap-6">
					<div className="space-y-3">
						<div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
							<Rows3 className="h-3.5 w-3.5" />
							Source picker
						</div>
						<div className="space-y-2">
							<h1 className="text-3xl font-semibold text-white">Choose your source</h1>
							<p className="max-w-[26rem] text-sm leading-6 text-white/58">
								Pick the screen or window you want in the composition preview. This should feel like
								a confident next step, not a utility popover.
							</p>
						</div>
					</div>
					<div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-right">
						<p className="text-[11px] uppercase tracking-[0.14em] text-white/40">Selection</p>
						<p className="mt-1 text-sm font-medium text-white/92">
							{selectedSource?.name ?? "Nothing selected yet"}
						</p>
					</div>
				</div>

				<div className="flex-1 flex flex-col w-full">
					<Tabs
						defaultValue={screenSources.length === 0 ? "windows" : "screens"}
						className="flex-1 flex flex-col"
					>
						<TabsList className="grid grid-cols-2 mb-4 h-12 bg-white/5 rounded-full border border-white/10 p-1">
							<TabsTrigger
								value="screens"
								className="data-[state=active]:bg-white data-[state=active]:text-black text-zinc-400 rounded-full text-sm py-2 transition-all"
							>
								{t("sourceSelector.screens", { count: String(screenSources.length) })}
							</TabsTrigger>
							<TabsTrigger
								value="windows"
								className="data-[state=active]:bg-white data-[state=active]:text-black text-zinc-400 rounded-full text-sm py-2 transition-all"
							>
								{t("sourceSelector.windows", { count: String(windowSources.length) })}
							</TabsTrigger>
						</TabsList>
						<div className="flex-1 min-h-0">
							<TabsContent value="screens" className="h-full mt-0">
								<div
									className={`grid grid-cols-2 gap-4 h-[340px] overflow-y-auto pr-1 auto-rows-min ${styles.sourceGridScroll}`}
								>
									{screenSources.map(renderSourceCard)}
								</div>
							</TabsContent>
							<TabsContent value="windows" className="h-full mt-0">
								<div
									className={`grid grid-cols-2 gap-4 h-[340px] overflow-y-auto pr-1 auto-rows-min ${styles.sourceGridScroll}`}
								>
									{windowSources.map(renderSourceCard)}
								</div>
							</TabsContent>
						</div>
					</Tabs>
				</div>
			</div>
			<div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-5">
				<Button
					variant="ghost"
					onClick={() => window.close()}
					className="h-11 rounded-full border border-white/10 bg-white/5 px-5 text-sm text-zinc-300 hover:text-white hover:bg-white/10"
				>
					{tc("actions.cancel")}
				</Button>
				<Button
					onClick={handleShare}
					disabled={!selectedSource}
					className="h-11 rounded-full bg-[#5FD6B3] px-5 text-sm font-semibold text-black hover:bg-[#72E3C2] disabled:opacity-30 disabled:bg-zinc-700 disabled:text-white/50"
				>
					Use selected source
				</Button>
			</div>
		</div>
	);
}
