const base = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const ChevronLeft = () => (<svg {...base}><path d="M15 5l-7 7 7 7" /></svg>);
export const ChevronRight = () => (<svg {...base}><path d="M9 5l7 7-7 7" /></svg>);
export const Close = () => (<svg {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const ArrowUp = () => (<svg {...base} width={14} height={14} strokeWidth={1.5}><path d="M12 19V5M6 11l6-6 6 6" /></svg>);
export const Download = () => (<svg {...base} width={16} height={16} strokeWidth={1.5}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
