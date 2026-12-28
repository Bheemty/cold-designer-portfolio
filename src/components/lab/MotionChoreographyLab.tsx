"use client";

import {
  useState,
  useRef,
  useLayoutEffect,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Check, RotateCcw, AlertTriangle, Inbox } from "lucide-react";
import { sound } from "@/lib/sounds";

type QueueStatus = "review" | "approved" | "blocked";
type FilterTab = "all" | QueueStatus;
type DatasetMode = "demo" | "worst" | "empty";

interface TriageItem {
  id: string;
  owner: string;
  initials: string;
  role: string | null;
  email: string;
  title: string;
  surface: string;
  comments: number;
  status: QueueStatus;
  accentHue: string;
}

const DEMO_ITEMS: TriageItem[] = [
  {
    id: "tr-1",
    owner: "Amara Nwosu",
    initials: "AN",
    role: "Product Designer",
    email: "amara@medesy.health",
    title: "Confirm WhatsApp triage handoff copy",
    surface: "MEDesy Mobile Flow",
    comments: 4,
    status: "review",
    accentHue: "#027a9e",
  },
  {
    id: "tr-2",
    owner: "Daniel Park",
    initials: "DP",
    role: "Frontend Engineer",
    email: "dpark@9jatrip.ng",
    title: "Verify QR boarding pass contrast in light mode",
    surface: "9jaTrip Checkout",
    comments: 2,
    status: "approved",
    accentHue: "#0e8a5e",
  },
  {
    id: "tr-3",
    owner: "Maya Chen",
    initials: "MC",
    role: "Design Systems",
    email: "maya@greall.co",
    title: "Lock semantic button focus-visible ring tokens",
    surface: "Core Token Library",
    comments: 7,
    status: "review",
    accentHue: "#b45309",
  },
  {
    id: "tr-4",
    owner: "Lucas Weber",
    initials: "LW",
    role: "QA Specialist",
    email: "lucas@spot.design",
    title: "Fix mobile modal scroll lock on Safari iOS",
    surface: "Spot Feedback Sheet",
    comments: 5,
    status: "blocked",
    accentHue: "#be123c",
  },
];

const WORST_CASE_ITEMS: TriageItem[] = [
  {
    id: "wc-1",
    owner: "Aleksandra Wiśniewska-Kowalczyk",
    initials: "AW",
    role: "Principal Cross-Platform Experience Architect & Accessibility Lead",
    email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    title:
      "Audit multi-region internationalized checkout summary & unbreakable reference codes (REF-2026-WEST-AFRICA-TRANSIT-0094827164)",
    surface: "Internationalized Enterprise Billing & Settlement Matrix",
    comments: 1284,
    status: "review",
    accentHue: "#027a9e",
  },
  {
    id: "wc-2",
    owner: "Jo",
    initials: "J",
    role: null,
    email: "j@x.io",
    title: "Fix 1-item pluralization label",
    surface: "Core UI",
    comments: 1,
    status: "approved",
    accentHue: "#0e8a5e",
  },
  {
    id: "wc-3",
    owner: "Chukwuemeka Oluwatobiloba Adeyemi-Bello",
    initials: "CA",
    role: "",
    email: "chukwuemeka.ol.adeyemi-bello+staging-qa@internal-sandbox.org",
    title: "Verify RTL & non-Latin glyphs: 日本語 · العربية · Português 🎉",
    surface: "Localization QA",
    comments: 0,
    status: "blocked",
    accentHue: "#be123c",
  },
];

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "review", label: "Review" },
  { id: "approved", label: "Approved" },
  { id: "blocked", label: "Blocked" },
];

const STATUS_META: Record<QueueStatus, { label: string; dot: string; bg: string; fg: string }> = {
  review: {
    label: "Review",
    dot: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.12)",
    fg: "#fbbf24",
  },
  approved: {
    label: "Approved",
    dot: "#10b981",
    bg: "rgba(16, 185, 129, 0.12)",
    fg: "#34d399",
  },
  blocked: {
    label: "Blocked",
    dot: "#f43f5e",
    bg: "rgba(244, 63, 94, 0.12)",
    fg: "#fb7185",
  },
};

export default function MotionChoreographyLab({ soundEnabled = true }: { soundEnabled?: boolean }) {
  const [datasetMode, setDatasetMode] = useState<DatasetMode>("demo");
  const [itemsByMode, setItemsByMode] = useState<Record<DatasetMode, TriageItem[]>>({
    demo: DEMO_ITEMS,
    worst: WORST_CASE_ITEMS,
    empty: [],
  });
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [toast, setToast] = useState<{
    message: string;
    itemId: string;
    prevStatus: QueueStatus;
    mode: DatasetMode;
  } | null>(null);
  const toastTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sliding active tab thumb (GPU transform only — zero layout shift)
  const tabBarRef = useRef<HTMLDivElement>(null);
  const tabBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumbStyle, setThumbStyle] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
    ready: boolean;
  }>({
    x: 0,
    y: 0,
    w: 0,
    h: 0,
    ready: false,
  });

  // Single-track pointer-follow glide highlight (Lumen-Glide pattern)
  const listRef = useRef<HTMLDivElement>(null);
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const [glide, setGlide] = useState<{ y: number; h: number; visible: boolean }>({
    y: 0,
    h: 0,
    visible: false,
  });

  const items = itemsByMode[datasetMode];

  const counts = useMemo(() => {
    const c = { all: items.length, review: 0, approved: 0, blocked: 0 };
    for (const it of items) c[it.status]++;
    return c;
  }, [items]);

  const filtered = useMemo(
    () => (activeTab === "all" ? items : items.filter((it) => it.status === activeTab)),
    [items, activeTab]
  );

  const measureTab = useCallback(() => {
    const bar = tabBarRef.current;
    const btn = tabBtnRefs.current[activeTab];
    if (!bar || !btn) return;
    const barRect = bar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setThumbStyle({
      x: btnRect.left - barRect.left + bar.scrollLeft,
      y: btnRect.top - barRect.top + bar.scrollTop,
      w: btnRect.width,
      h: btnRect.height,
      ready: true,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    measureTab();
  }, [measureTab, counts, datasetMode]);

  useEffect(() => {
    window.addEventListener("resize", measureTab);
    return () => window.removeEventListener("resize", measureTab);
  }, [measureTab]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleRowHover = (el: HTMLElement | null, id: string | null) => {
    if (!el || !id || !listRef.current) {
      setHoveredRowId(null);
      setGlide((prev) => ({ ...prev, visible: false }));
      return;
    }
    const listRect = listRef.current.getBoundingClientRect();
    const rowRect = el.getBoundingClientRect();
    setHoveredRowId(id);
    setGlide({
      y: rowRect.top - listRect.top,
      h: rowRect.height,
      visible: true,
    });
  };

  const triggerToast = (payload: {
    message: string;
    itemId: string;
    prevStatus: QueueStatus;
    mode: DatasetMode;
  }) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(payload);
    toastTimerRef.current = setTimeout(() => setToast(null), 4500);
  };

  const cycleStatus = (item: TriageItem, nextStatus: QueueStatus) => {
    const prevStatus = item.status;
    if (prevStatus === nextStatus) return;
    const mode = datasetMode;
    setItemsByMode((prev) => ({
      ...prev,
      [mode]: prev[mode].map((row) => (row.id === item.id ? { ...row, status: nextStatus } : row)),
    }));
    if (soundEnabled) {
      if (nextStatus === "approved") sound.playChime(620, 0.16);
      else sound.playClick();
    }
    triggerToast({
      message: `Marked "${item.owner.split(" ")[0]}" as ${STATUS_META[nextStatus].label}`,
      itemId: item.id,
      prevStatus,
      mode,
    });
  };

  const undoToast = () => {
    if (!toast) return;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    const { itemId, prevStatus, mode } = toast;
    setItemsByMode((prev) => ({
      ...prev,
      [mode]: prev[mode].map((row) => (row.id === itemId ? { ...row, status: prevStatus } : row)),
    }));
    if (soundEnabled) sound.playPop();
    setToast(null);
  };

  const resetAll = () => {
    setItemsByMode({ demo: DEMO_ITEMS, worst: WORST_CASE_ITEMS, empty: [] });
    setActiveTab("all");
    setToast(null);
    if (soundEnabled) sound.playPop();
  };

  return (
    <section aria-labelledby="exp5-title" className="mb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/[0.08] pb-4 mb-10 gap-4">
        <div>
          <div className="font-mono-code text-xs text-[#a9ddf0] uppercase tracking-wider mb-1">
            EXPERIMENT 05 // GLIDE &amp; EDGE-CASE QUEUE
          </div>
          <h2 id="exp5-title" className="font-display text-3xl font-bold text-[#f2f1ec] mb-2">
            Pointer-Glide Motion &amp; Worst-Case Resilience
          </h2>
          <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] text-[#a9ddf0]">
            <span className="rounded bg-white/[0.04] border border-white/[0.08] px-2 py-0.5">
              Skills: d3motion-updated &middot; emil-design-eng &middot; break-ui &middot; fix-layout-shift
            </span>
          </div>
          <p className="font-mono-code text-xs text-[#89919d] mt-2.5 max-w-2xl leading-relaxed">
            <span className="text-[#f2f1ec] font-medium">Design Rationale:</span> One single GPU highlight tracks hover across rows without reflow; numeric badges use{" "}
            <span className="text-[#a9ddf0]">tabular-nums</span> to stay jitter-free; and the{" "}
            <strong className="text-[#f2f1ec]">Worst case</strong> toggle stress-tests unbreakable emails, long names, missing roles, 1-item pluralization, and empty states.
          </p>
        </div>

        {/* Stress-Test Toggle (break-ui pattern) */}
        <div
          role="group"
          aria-label="Dataset stress test switcher"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.12] bg-[#11141b] p-1 font-mono-code text-xs shrink-0"
        >
          {(
            [
              ["demo", "Demo data"],
              ["worst", "Worst case"],
              ["empty", "Empty"],
            ] as [DatasetMode, string][]
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setDatasetMode(mode);
                setGlide((prev) => ({ ...prev, visible: false }));
                if (soundEnabled) sound.playPop();
              }}
              aria-pressed={datasetMode === mode}
              className={`rounded-full px-3.5 py-1.5 cursor-pointer transition-[background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                datasetMode === mode
                  ? "bg-[#a9ddf0] text-[#090b0f] font-semibold"
                  : "text-[#89919d] hover:text-[#f2f1ec]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Queue Card */}
      <div className="relative rounded-3xl border border-white/[0.08] bg-[#11141b] p-4 sm:p-8 shadow-2xl">
        {/* Top Bar: Sliding Tab Strip + Reset */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-4 border-b border-white/[0.08]">
          <div
            ref={tabBarRef}
            role="tablist"
            aria-label="Filter release triage queue"
            className="relative flex flex-nowrap items-center overflow-x-auto no-scrollbar rounded-full border border-white/[0.08] bg-[#090b0f] p-1 font-mono-code text-xs max-w-full"
          >
            {/* GPU Sliding Thumb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 rounded-full bg-[#a9ddf0]/15 border border-[#a9ddf0]/40 motion-reduce:transition-none"
              style={{
                width: `${thumbStyle.w}px`,
                height: `${thumbStyle.h}px`,
                transform: `translate3d(${thumbStyle.x}px, ${thumbStyle.y}px, 0)`,
                opacity: thumbStyle.ready ? 1 : 0,
                transition: thumbStyle.ready
                  ? "transform 220ms cubic-bezier(0.23, 1, 0.32, 1), width 220ms cubic-bezier(0.23, 1, 0.32, 1), height 220ms cubic-bezier(0.23, 1, 0.32, 1), opacity 140ms ease"
                  : "none",
              }}
            />

            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabBtnRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setGlide((prev) => ({ ...prev, visible: false }));
                    if (soundEnabled) sound.playClick();
                  }}
                  className={`relative z-10 inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2 sm:px-3.5 py-1.5 text-[11px] sm:text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    isSelected ? "text-[#a9ddf0] font-semibold" : "text-[#89919d] hover:text-[#f2f1ec]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums text-[10px] opacity-80 min-w-[1.4ch] text-center">
                    {counts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono-code text-xs text-[#89919d] hover:text-[#f2f1ec] hover:border-white/25 cursor-pointer transition-[color,border-color] duration-150"
          >
            <RotateCcw size={12} className="shrink-0" />
            <span>Reset queue</span>
          </button>
        </div>

        {/* Rows Container with Single-Track Glide Highlight */}
        <div
          ref={listRef}
          onMouseLeave={() => handleRowHover(null, null)}
          className="relative min-h-[240px]"
        >
          {/* Floating Single-Track Glide Layer (desktop pointer only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute left-0 right-0 top-0 rounded-2xl bg-white/[0.035] border border-white/[0.07] motion-reduce:transition-none"
            style={{
              height: `${glide.h}px`,
              transform: `translateY(${glide.y}px)`,
              opacity: glide.visible ? 1 : 0,
              transition:
                "transform 190ms cubic-bezier(0.23, 1, 0.32, 1), height 190ms cubic-bezier(0.23, 1, 0.32, 1), opacity 140ms ease",
            }}
          />

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#89919d] mb-4">
                <Inbox size={20} />
              </div>
              <p className="font-display text-lg font-semibold text-[#f2f1ec] mb-1">
                No items in this view
              </p>
              <p className="font-mono-code text-xs text-[#89919d] max-w-sm">
                {datasetMode === "empty"
                  ? "Empty state verified — zero layout collapse, clean exit back to demo data."
                  : `Nothing currently marked "${activeTab}". Switch tabs or reset the queue.`}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((item) => {
                const meta = STATUS_META[item.status];
                const commentLabel = item.comments === 1 ? "1 note" : `${item.comments.toLocaleString()} notes`;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={(e) => handleRowHover(e.currentTarget, item.id)}
                    className={`relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-4 transition-[border-color] duration-150 ${
                      hoveredRowId === item.id ? "border-white/[0.14]" : "border-white/[0.06]"
                    }`}
                  >
                    {/* Left: Avatar (shrink-0!) + Text Column (min-w-0!) */}
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      <div
                        className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-display text-xs font-bold text-[#f2f1ec] border border-white/[0.12]"
                        style={{ backgroundColor: item.accentHue }}
                        aria-hidden="true"
                      >
                        {item.initials}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                          <span className="font-display text-sm sm:text-[15px] font-semibold text-[#f2f1ec] break-words">
                            {item.owner}
                          </span>
                          <span className="font-mono-code text-[11px] text-[#89919d] truncate max-w-full">
                            {item.role || "Role unassigned"}
                          </span>
                        </div>

                        <p className="text-xs sm:text-[13px] text-[#f2f1ec]/90 font-normal leading-snug break-words">
                          {item.title}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-code text-[11px] text-[#89919d] min-w-0">
                          <span className="break-all">{item.email}</span>
                          <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
                          <span className="truncate max-w-full">{item.surface}</span>
                          <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
                          <span className="tabular-nums shrink-0">{commentLabel}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Status pill + Fast reversible actions (shrink-0!) */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 pl-[54px] sm:pl-0">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono-code text-[11px] font-medium shrink-0"
                        style={{ backgroundColor: meta.bg, color: meta.fg }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: meta.dot }}
                        />
                        {meta.label}
                      </span>

                      <button
                        type="button"
                        onClick={() => cycleStatus(item, "approved")}
                        disabled={item.status === "approved"}
                        aria-label={`Approve ${item.owner}`}
                        className="inline-flex items-center justify-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 font-mono-code text-[11px] text-[#f2f1ec] hover:border-[#10b981] hover:text-[#34d399] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
                      >
                        <Check size={12} className="shrink-0" />
                        <span>Approve</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => cycleStatus(item, "blocked")}
                        disabled={item.status === "blocked"}
                        aria-label={`Flag ${item.owner} as blocked`}
                        className="inline-flex items-center justify-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.03] px-3 py-1.5 font-mono-code text-[11px] text-[#89919d] hover:border-[#f43f5e] hover:text-[#fb7185] active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
                      >
                        <AlertTriangle size={12} className="shrink-0" />
                        <span>Block</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Localized Undo Toast (GPU transform + opacity, never scale(0)!) */}
        <div
          aria-live="polite"
          className={`mt-5 flex items-center justify-between gap-4 rounded-2xl border border-[#a9ddf0]/25 bg-[#090b0f] px-4 py-3 font-mono-code text-xs transition-[opacity,transform,visibility] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
            toast
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 translate-y-1 invisible pointer-events-none"
          }`}
        >
          <span className="text-[#f2f1ec] truncate">{toast?.message || "Ready"}</span>
          <button
            type="button"
            tabIndex={toast ? 0 : -1}
            onClick={undoToast}
            className="shrink-0 rounded-full border border-[#a9ddf0]/40 bg-[#a9ddf0]/15 px-3 py-1 font-semibold text-[#a9ddf0] hover:bg-[#a9ddf0] hover:text-[#090b0f] cursor-pointer transition-[background-color,color] duration-150"
          >
            Undo
          </button>
        </div>
      </div>
    </section>
  );
}
