import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CbSM5tQP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHONE_DISPLAY = "248-762-8101";
var PHONE_TEL = "+12487628101";
var EMAIL = "glenn.tinyenginerepair@gmail.com";
var MAPS_URL = "https://www.google.com/maps/search/?api=1&query=1845+Peppermill+Rd+Lapeer+MI+48446";
var LISTING_URL = "https://business.google.com/create";
var STORAGE_KEY = "tinys-work-note";
var NAV = [
	{
		href: "#services",
		label: "Services"
	},
	{
		href: "#estimate",
		label: "Estimate"
	},
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#about",
		label: "About"
	},
	{
		href: "#contact",
		label: "Contact"
	},
	{
		href: "#pricing",
		label: "Pricing"
	},
	{
		href: "#social",
		label: "Social"
	}
];
var RIDES = [
	"Golf carts",
	"Snowmobiles",
	"Dirt bikes",
	"Four-wheelers",
	"Three-wheelers"
];
var YARD = [
	"Generators",
	"Pressure washers",
	"Chainsaws",
	"Brush cutters",
	"Trimmers",
	"Push mowers",
	"Riding mowers"
];
var EQUIPMENT = [
	...RIDES,
	...YARD,
	"Similar outdoor power equipment"
];
var PROBLEMS = [
	"Won't start",
	"Runs rough",
	"Needs a tune-up",
	"Damaged",
	"Not sure"
];
var STANDARDS = [
	{
		title: "New parts",
		detail: "Quoted before they are ordered."
	},
	{
		title: "It runs",
		detail: "Tested before you pick it up."
	},
	{
		title: "Drop-off",
		detail: "You bring it in. There is no pickup."
	}
];
var PRICES = [
	{
		item: "Drop-off",
		price: "Required"
	},
	{
		item: "Pickup",
		price: "Not offered"
	},
	{
		item: "Finished equipment",
		price: "You pick it up"
	},
	{
		item: "New parts",
		price: "Quoted before they are ordered"
	},
	{
		item: "Tune-up, blade, chain, carb, or seasonal service",
		price: "Call for estimate"
	},
	{
		item: "Engine work and anything that depends on condition",
		price: "Call for estimate"
	}
];
var BIO = "Tiny Engine Repair. New parts, careful repairs. Golf carts, snowmobiles, dirt bikes, four-wheelers, three-wheelers, generators, pressure washers, chainsaws, brush cutters, trimmers, and mowers. Drop the equipment off at the shop. Call 248-762-8101.";
var EMPTY_NOTE = {
	equipment: "",
	problem: "",
	name: "",
	callback: "",
	email: "",
	detail: ""
};
function draftMessage(note) {
	const lines = [
		"Tiny Engine Repair — what needs work",
		`Equipment: ${note.equipment}`,
		`Problem: ${note.problem || "Not sure"}`
	];
	if (note.name.trim()) lines.push(`Name: ${note.name.trim()}`);
	if (note.callback.trim()) lines.push(`Call back: ${note.callback.trim()}`);
	if (note.email.trim()) lines.push(`Email: ${note.email.trim()}`);
	if (note.detail.trim()) lines.push(`Note: ${note.detail.trim()}`);
	return lines.join("\n");
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#top",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-surface focus:px-3 focus:py-2",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Services, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Estimate, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Proof, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Social, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/photos/logo.jpg",
							alt: "",
							width: 1024,
							height: 1024,
							className: "size-14 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl tracking-wide",
								children: "Tiny Engine Repair"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: "New parts, careful repairs."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "1845 Peppermill Rd, Lapeer. Drop-off only."
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${PHONE_TEL}`,
						className: "inline-flex min-h-11 items-center font-display text-2xl tracking-wide text-accent",
						children: PHONE_DISPLAY
					})]
				})
			})
		]
	});
}
function SiteHeader() {
	const links = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: item.href,
		className: "shrink-0 py-1 text-sm font-semibold tracking-wide text-muted hover:text-ink",
		children: item.label
	}, item.href)) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 bg-bg/95 backdrop-blur-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/photos/logo.jpg",
							alt: "",
							width: 1024,
							height: 1024,
							className: "size-12 shrink-0 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate font-display text-lg tracking-wide",
							children: "TINY ENGINE REPAIR"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Page",
						className: "ml-4 hidden min-w-0 flex-1 items-center gap-5 lg:flex",
						children: links
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${PHONE_TEL}`,
						className: "ml-auto inline-flex min-h-11 shrink-0 items-center rounded-shop bg-accent px-3 font-display text-base tracking-wide text-accent-fg lg:ml-0",
						children: PHONE_DISPLAY
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Page sections",
				className: "flex gap-x-5 overflow-x-auto px-4 pb-2.5 lg:hidden",
				children: links
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-0.5 bg-accent" })
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "mx-auto grid max-w-6xl items-start gap-x-12 gap-y-8 px-4 py-10 lg:grid-cols-[17rem_1fr] lg:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/photos/logo.jpg",
				alt: "Tiny Engine Repair logo",
				width: 1024,
				height: 1024,
				className: "w-48 justify-self-center rounded-full lg:row-span-2 lg:w-full lg:self-center"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm tracking-widest text-accent",
						children: "SMALL ENGINES"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-5xl leading-none tracking-tight md:text-7xl",
						children: "Tiny Engine Repair"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-2xl",
						children: "New parts, careful repairs."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted",
						children: "Lapeer shop. Drop the equipment off. No pickup."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${PHONE_TEL}`,
						className: "mt-6 inline-flex min-h-12 items-center rounded-shop bg-accent px-5 font-display text-2xl tracking-wide text-accent-fg",
						children: PHONE_DISPLAY
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Survey, {})
		]
	});
}
function Survey() {
	const baseId = (0, import_react.useId)();
	const [note, setNote] = (0, import_react.useState)(EMPTY_NOTE);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				setNote({
					...EMPTY_NOTE,
					...parsed
				});
			}
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(note));
	}, [note, ready]);
	function update(key, value) {
		setNote((current) => ({
			...current,
			[key]: value
		}));
		setError("");
	}
	function send() {
		if (!note.equipment) {
			setError("Pick the equipment first.");
			return;
		}
		const message = draftMessage(note);
		setDraft(message);
		setCopied(false);
		window.location.href = `sms:${PHONE_TEL}?body=${encodeURIComponent(message)}`;
	}
	async function copyDraft() {
		if (!draft) return;
		try {
			await navigator.clipboard.writeText(draft);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "panel rounded-shop border border-line bg-surface p-5 sm:p-6",
		onSubmit: (event) => {
			event.preventDefault();
			send();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl tracking-wide",
				children: "What equipment needs work?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					"Short note. It opens as a text to ",
					PHONE_DISPLAY,
					". We still call for the estimate."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: `${baseId}-equipment`,
				className: "mt-4 block text-sm font-semibold",
				children: "Equipment"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				id: `${baseId}-equipment`,
				value: note.equipment,
				onChange: (event) => update("equipment", event.target.value),
				className: "mt-1 h-12 w-full rounded-shop border border-line bg-bg px-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "Choose equipment"
				}), EQUIPMENT.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: item,
					children: item
				}, item))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-semibold",
					children: "What’s wrong"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: PROBLEMS.map((problem) => {
						const on = note.problem === problem;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": on,
							onClick: () => update("problem", on ? "" : problem),
							className: on ? "min-h-11 rounded-shop bg-primary px-3 text-sm font-semibold text-primary-fg" : "min-h-11 rounded-shop border border-line bg-bg px-3 text-sm font-semibold",
							children: problem
						}, problem);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					id: `${baseId}-name`,
					label: "Name",
					value: note.name,
					onChange: (value) => update("name", value),
					autoComplete: "name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					id: `${baseId}-callback`,
					label: "Your phone",
					value: note.callback,
					onChange: (value) => update("callback", value),
					autoComplete: "tel",
					inputMode: "tel"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					id: `${baseId}-email`,
					label: "Email, if you want it on the job",
					value: note.email,
					onChange: (value) => update("email", value),
					autoComplete: "email",
					inputMode: "email"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: `${baseId}-detail`,
				className: "mt-3 block text-sm font-semibold",
				children: "Anything else"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: `${baseId}-detail`,
				value: note.detail,
				onChange: (event) => update("detail", event.target.value),
				rows: 3,
				className: "mt-1 w-full rounded-shop border border-line bg-bg px-3 py-2"
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-3 text-sm font-semibold text-accent",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-shop bg-primary px-4 font-display text-lg tracking-wide text-primary-fg",
				children: "Text this to the shop"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: `tel:${PHONE_TEL}`,
				className: "mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm font-semibold",
				children: ["Or call ", PHONE_DISPLAY]
			}),
			draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 border-t border-line pt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"If a text didn’t open, copy this and send it to ",
							PHONE_DISPLAY,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						readOnly: true,
						value: draft,
						rows: 6,
						className: "mt-2 w-full rounded-shop border border-line bg-bg px-3 py-2 text-sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: copyDraft,
						className: "mt-2 inline-flex min-h-11 items-center rounded-shop border border-line px-4 text-sm font-semibold",
						children: copied ? "Copied" : "Copy note"
					})
				]
			}) : null
		]
	});
}
function Field({ id, label, value, onChange, autoComplete, inputMode }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		htmlFor: id,
		className: "block text-sm font-semibold",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		id,
		value,
		autoComplete,
		inputMode,
		onChange: (event) => onChange(event.target.value),
		className: "mt-1 h-12 w-full rounded-shop border border-line bg-bg px-3"
	})] });
}
function Services() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "services",
		className: "border-t border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl tracking-tight md:text-5xl",
				children: "What we work on"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-10 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentList, {
					title: "Rides",
					items: RIDES
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentList, {
					title: "Yard and power",
					items: YARD
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted",
					children: "And similar outdoor power equipment."
				})] })]
			})]
		})
	});
}
function EquipmentList({ title, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "font-display text-sm tracking-widest text-accent",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-3 divide-y divide-line border-y border-line",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "py-3 font-display text-2xl tracking-wide",
			children: item
		}, item))
	})] });
}
function Estimate() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "estimate",
		className: "border-y-2 border-accent bg-surface text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl leading-none tracking-tight md:text-6xl",
					children: "Call for an estimate."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-md text-lg",
					children: "Local service. Two weeks to one month for the estimate and the labor, depending on condition."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: `tel:${PHONE_TEL}`,
					className: "mt-6 inline-flex min-h-12 items-center rounded-shop bg-accent px-5 font-display text-xl tracking-wide text-accent-fg",
					children: ["Call ", PHONE_DISPLAY]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "divide-y divide-line border-y border-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Estimate wait",
						detail: "Two weeks to one month"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "Labor wait",
						detail: "Same window, depending on condition"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
						term: "How to start",
						detail: "Call. Say what the equipment is."
					})
				]
			})]
		})
	});
}
function Fact({ term, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm font-semibold tracking-wide text-muted",
			children: term
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-display text-2xl tracking-wide",
			children: detail
		})]
	});
}
function Proof() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "work",
		className: "mx-auto max-w-6xl px-4 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl tracking-tight md:text-5xl",
				children: "Proof of work"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-muted",
				children: "A job is done when the parts are new, the equipment runs, and it is back where it belongs."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-10 grid gap-8 md:grid-cols-3",
				children: STANDARDS.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-t-2 border-accent pt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-sm tracking-widest text-muted",
							children: ["0", index + 1]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-3xl tracking-wide",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-xs text-muted",
							children: item.detail
						})
					]
				}, item.title))
			})
		]
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "border-y border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "max-w-3xl font-display text-4xl leading-none tracking-tight md:text-6xl",
					children: "Drop the equipment off at the shop."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-lg",
					children: "There is no pickup. Bring it to 1845 Peppermill Rd. When the work is done, you pick it up."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-10 grid gap-8 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl tracking-wide",
							children: "Drop-off"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted",
							children: "Required. We do not come get it."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl tracking-wide",
							children: "Shop"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted",
							children: "1845 Peppermill Rd, Lapeer."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl tracking-wide text-accent",
							children: "Pickup"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted",
							children: "Not offered. You collect it when it’s done."
						})] })
					]
				})
			]
		})
	});
}
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "contact",
		className: "mx-auto max-w-6xl px-4 py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-4xl tracking-tight md:text-5xl",
			children: "Contact"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-8 divide-y divide-line border-y border-line",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					term: "Google Business Profile",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: MAPS_URL,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-accent underline decoration-accent/50 underline-offset-4",
						children: "Search Tiny Engine Repair"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
					term: "Free listing",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: LISTING_URL,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-accent underline decoration-accent/50 underline-offset-4",
						children: "Claim the free Google Business Profile"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "The listing itself doesn’t cost anything."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					term: "Owner",
					children: "Glenn Jacovetti, Owner / Mechanic"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					term: "Phone",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${PHONE_TEL}`,
						className: "font-display text-2xl tracking-wide text-accent",
						children: PHONE_DISPLAY
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					term: "Email",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${EMAIL}`,
						className: "text-accent underline decoration-accent/50 underline-offset-4",
						children: EMAIL
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					term: "Address",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: MAPS_URL,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-accent underline decoration-accent/50 underline-offset-4",
						children: "1845 Peppermill Rd, Lapeer, MI 48446"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					term: "Location",
					children: "Lapeer shop. Equipment must be dropped off. No pickup."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					term: "Hours",
					children: "By appointment. Estimate and labor wait two weeks to one month, depending on condition."
				})
			]
		})]
	});
}
function Row({ term, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm font-semibold tracking-wide text-muted",
			children: term
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children })]
	});
}
function Pricing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "pricing",
		className: "border-t border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl tracking-tight md:text-5xl",
					children: "Pricing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-muted",
					children: "Parts and labor are quoted before work starts. Equipment is dropped off at the shop. There is no pickup. If the price depends on condition, the line says call for an estimate."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 divide-y divide-line border-y border-line",
					children: PRICES.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.item }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl tracking-wide sm:text-right",
							children: row.price
						})]
					}, row.item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 max-w-2xl text-sm text-muted",
					children: [
						"A tune-up usually covers the plug, filter, fuel, blade or chain, and a test run. The number still depends on parts and how long the equipment has sat. Call ",
						PHONE_DISPLAY,
						"."
					]
				})
			]
		})
	});
}
function Social() {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [url, setUrl] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setUrl(window.location.href);
	}, []);
	const shareText = `${BIO}`;
	async function copyBio() {
		try {
			await navigator.clipboard.writeText(BIO);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}
	async function shareNative() {
		if (typeof navigator !== "undefined" && typeof navigator.share === "function") try {
			await navigator.share({
				title: "Tiny Engine Repair",
				text: BIO,
				url
			});
			return;
		} catch {}
		window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${shareText} ${url}`)}`, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "social",
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[16rem_1fr] md:items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/photos/logo.jpg",
				alt: "",
				width: 1024,
				height: 1024,
				className: "w-40 rounded-full"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl tracking-tight md:text-5xl",
					children: "Social"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-xl tracking-wide",
					children: "New parts, careful repairs."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-sm leading-relaxed text-muted",
					children: BIO
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `tel:${PHONE_TEL}`,
							className: "inline-flex min-h-11 items-center rounded-shop bg-accent px-4 font-semibold text-accent-fg",
							children: "Call"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `sms:${PHONE_TEL}?body=${encodeURIComponent("Hi Tiny Engine Repair — I have equipment that needs work.")}`,
							className: "inline-flex min-h-11 items-center rounded-shop border border-line bg-surface px-4 font-semibold",
							children: "Text"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: LISTING_URL,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex min-h-11 items-center rounded-shop border border-line bg-surface px-4 font-semibold",
							children: "Free Google listing"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex min-h-11 items-center rounded-shop border border-line bg-surface px-4 font-semibold",
							children: "Share on Facebook"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: shareNative,
							className: "inline-flex min-h-11 items-center rounded-shop border border-line bg-surface px-4 font-semibold",
							children: "Share"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: copyBio,
							className: "inline-flex min-h-11 items-center rounded-shop border border-line bg-surface px-4 font-semibold",
							children: copied ? "Bio copied" : "Copy bio"
						})
					]
				})
			] })]
		})
	});
}
var SplitComponent = HomePage;
export { SplitComponent as component };
