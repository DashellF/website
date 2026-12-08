// index.js (full file, patched)

import {
    _ as $,
    m,
    q as g,
    s as l,
    d as k,
    r as S,
    L as P,
    o as D,
    v as x,
} from "./entry.js";

const initialScroller = document.getElementById("index-scroll");
const homepageContent = P(initialScroller.firstElementChild.outerHTML, 1);
let initialScrollTop = initialScroller.scrollTop;
initialScroller.addEventListener("scroll", () => {
    if (initialScroller.isConnected) initialScrollTop = initialScroller.scrollTop;
}, { passive: true });

const Qe = 30;

// footer + scroll hint fade + writeups view rotator
const Xe = k({
    __name: "index",
    setup() {
        const initialState = (() => {
            try {
                const sp = new URLSearchParams(window.location.search);
                const weird = sp.get("") === "writeups";
                const view = sp.get("view") || (weird ? "writeups" : null);
                const w = sp.get("w") || sp.get("writeup");
                return { view: view || (w ? "writeups" : null), w };
            } catch (_) {
                return { view: null, w: null };
            }
        })();

        const isWriteups = S(initialState.view === "writeups");
        const noAnim = S(initialState.view === "writeups");
        const WriteupsComponent = S(null);
        let writeupsPromise = null;

        const ensureWriteups = () => {
            if (WriteupsComponent.value) return Promise.resolve(WriteupsComponent.value);
            if (!writeupsPromise) {
                writeupsPromise = import("./writeups.js").then((module) => {
                    WriteupsComponent.value = module.default;
                    return module.default;
                });
            }
            return writeupsPromise;
        };

        const WriteupsHost = k({
            setup() {
                return () => WriteupsComponent.value ? x(WriteupsComponent.value) : l("div", { style: "display:none" });
            },
        });

        if (initialState.view === "writeups") ensureWriteups();

        // wired up in onMounted (D)
        let resetFooterInstant = () => {};
        // NEW: wired up in onMounted to prevent scroll-hint flicker on programmatic scroll
        let suppressScrollHint = (_ms) => {};

        const scrollIndexTop = () => {
            const indexScroller = document.getElementById("index-scroll");
            if (indexScroller && typeof indexScroller.scrollTop === "number") {
                indexScroller.scrollTop = 0;
            } else {
                window.scrollTo(0, 0);
            }
        };

        const ABOUT_NUDGE_PX = 0; //needed to adjust one time, keep.

        const scrollIndexToEl = (el, smooth) => {
            if (!el) return;

            const scroller = document.getElementById("index-scroll");

            if (scroller && scroller.contains(el)) {
                let top =
                    el.getBoundingClientRect().top -
                    scroller.getBoundingClientRect().top +
                    scroller.scrollTop;

                top = Math.max(0, top - ABOUT_NUDGE_PX);

                scroller.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
                return;
            }

            el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
        };

        const applyRotatorFallback = () => {
            const rot = document.querySelector(".view-rotator");
            const scene = (rot && rot.parentElement) || document.querySelector(".scene");
            if (!rot || !scene) return;

            scene.classList.add("scene");
            scene.classList.toggle("is-writeups", !!isWriteups.value);
            scene.classList.toggle("no-anim", !!noAnim.value);

            const depthRaw = getComputedStyle(scene).getPropertyValue("--depth").trim() || "50vw";

            let depthPx = window.innerWidth * 0.5;
            const n = parseFloat(depthRaw);
            if (Number.isFinite(n)) {
                if (depthRaw.endsWith("vw")) depthPx = window.innerWidth * (n / 100);
                else if (depthRaw.endsWith("px")) depthPx = n;
            }

            rot.style.transform = `rotateY(${isWriteups.value ? "90deg" : "0deg"})`;
        };

        const parseUrl = () => {
            const sp = new URLSearchParams(window.location.search);
            const weird = sp.get("") === "writeups";
            const view = sp.get("view") || (weird ? "writeups" : null);
            const w = sp.get("w") || sp.get("writeup");
            return { view: view || (w ? "writeups" : null), w };
        };

        const setUrl = (view, w) => {
            const url = new URL(window.location.href);
            if (view === "writeups") url.searchParams.set("view", "writeups");
            else url.searchParams.delete("view");
            if (w) url.searchParams.set("w", w);
            else url.searchParams.delete("w");
            history.pushState({}, "", url);
        };

        const replaceUrl = (view, w) => {
            const url = new URL(window.location.href);
            if (view === "writeups") url.searchParams.set("view", "writeups");
            else url.searchParams.delete("view");
            if (w) url.searchParams.set("w", w);
            else url.searchParams.delete("w");
            history.replaceState({}, "", url);
        };

        // UPDATED: writeups button ALWAYS goes to top of writeups scroll
        const goWriteups = (w) => {
            ensureWriteups();
            const writeupsSwitchButton = document.getElementById("writeups-switch");
            if (writeupsSwitchButton) writeupsSwitchButton.classList.add("hidden");

            const ws = document.getElementById("writeups-scroll");
            if (ws && typeof ws.scrollTop === "number") {
                ws.scrollTop = 0;
                if (typeof ws.scrollTo === "function") ws.scrollTo({ top: 0, behavior: "auto" });
                // do it again after the flip starts to be extra sure
                requestAnimationFrame(() => {
                    ws.scrollTop = 0;
                    if (typeof ws.scrollTo === "function") ws.scrollTo({ top: 0, behavior: "auto" });
                });
            }

            isWriteups.value = true;
            setUrl("writeups", w);
            applyRotatorFallback();
            requestAnimationFrame(() => applyRotatorFallback());

            if (w) {
                requestAnimationFrame(() => {
                    window.dispatchEvent(new CustomEvent("writeups:open", { detail: { id: w } }));
                });
            }
        };

        const goAboutMe = () => {
            // prevent footer from flashing on view swap
            resetFooterInstant();
            // NEW: prevent scroll-hint flicker while we programmatically scroll to About Me
            suppressScrollHint(1600);

            // close any open writeup card
            window.dispatchEvent(new CustomEvent("writeups:close"));

            isWriteups.value = false;
            replaceUrl(null, null);
            applyRotatorFallback();
            requestAnimationFrame(() => applyRotatorFallback());

            requestAnimationFrame(() => {
                const aboutMe = document.getElementById("about-me");
                if (aboutMe) scrollIndexToEl(aboutMe, true);
                else scrollIndexTop();
            });
        };

        D(() => {
            try {
                history.scrollRestoration = "manual";
            } catch (_) {}

            const indexScroller = document.getElementById("index-scroll");
            const hint = document.getElementById("scroll-text");
            const footer = document.getElementById("site-footer");
            const writeupsSwitch = document.getElementById("writeups-switch");
            const aboutMe = document.getElementById("about-me");

            const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

            const FOOTER_RANGE = 1200;
            const FOOTER_LERP = 0.025;

            let footerTarget = 0;
            let footerCurrent = 0;
            let animating = false;

            const getTop = () =>
                indexScroller && typeof indexScroller.scrollTop === "number" ?
                indexScroller.scrollTop :
                window.scrollY || 0;

            const getHeight = () => {
                if (indexScroller) return indexScroller.clientHeight;
                return window.innerHeight || document.documentElement.clientHeight;
            };

            const getScrollHeight = () =>
                indexScroller && typeof indexScroller.scrollHeight === "number" ?
                indexScroller.scrollHeight :
                document.documentElement.scrollHeight;

            const smoothstep = (t) => t * t * (3 - 2 * t);

            const animate = () => {
                if (!footer) return;

                footerCurrent = footerCurrent + (footerTarget - footerCurrent) * FOOTER_LERP;

                if (Math.abs(footerTarget - footerCurrent) < 0.0015) {
                    footerCurrent = footerTarget;
                }

                footer.style.setProperty("--reveal", String(footerCurrent));

                if (footerCurrent !== footerTarget) requestAnimationFrame(animate);
                else animating = false;
            };

            // instant hide (no lerp) — used when leaving/entering views
            resetFooterInstant = () => {
                if (!footer) return;
                footerTarget = 0;
                footerCurrent = 0;
                animating = false;
                footer.classList.add("footer-reveal");
                footer.style.setProperty("--reveal", "0");
            };

            // NEW: scroll-hint suppression window (prevents 1-frame flash on programmatic scroll)
            const now = () =>
                typeof performance !== "undefined" && typeof performance.now === "function" ?
                performance.now() :
                Date.now();

            let suppressHintUntil = 0;
            suppressScrollHint = (ms = 1200) => {
                suppressHintUntil = now() + ms;
                if (hint) hint.classList.add("hidden");
            };

            let raf = 0;
            const schedule = () => {
                if (raf) return;
                raf = requestAnimationFrame(() => {
                    raf = 0;
                    update();
                });
            };

            let nearAbout = false;

            if (aboutMe && indexScroller && "IntersectionObserver" in window) {
                const io = new IntersectionObserver(
                    (entries) => {
                        nearAbout = !!(entries && entries[0] && entries[0].isIntersecting);
                        schedule();
                    }, { root: indexScroller, threshold: 0.55 }
                );
                io.observe(aboutMe);
            }

            const fallbackNearAbout = () => {
                if (!aboutMe) return false;
                const r = aboutMe.getBoundingClientRect();
                const mid = r.top + r.height / 2;
                const screenMid = window.innerHeight / 2;
                return Math.abs(mid - screenMid) < 220;
            };

            const update = () => {
                if (hint) {
                    const top = getTop();
                    if (now() < suppressHintUntil) hint.classList.add("hidden");
                    else if (top > Qe) hint.classList.add("hidden");
                    else hint.classList.remove("hidden");
                }

                if (footer) {
                    footer.classList.add("footer-reveal");

                    const remaining = getScrollHeight() - (getTop() + getHeight());
                    const raw = clamp01(1 - remaining / FOOTER_RANGE);
                    footerTarget = smoothstep(raw);

                    if (!animating) {
                        animating = true;
                        requestAnimationFrame(animate);
                    }
                }

                if (writeupsSwitch) {
                    const ok = !isWriteups.value &&
                        (nearAbout || (!("IntersectionObserver" in window) && fallbackNearAbout()));
                    if (ok) writeupsSwitch.classList.remove("hidden");
                    else writeupsSwitch.classList.add("hidden");
                }
            };

            const initial = initialState;
            if (initial.view === "writeups") {
                applyRotatorFallback();
                requestAnimationFrame(() => {
                    noAnim.value = false;
                    applyRotatorFallback();
                    if (initial.w) {
                        window.dispatchEvent(new CustomEvent("writeups:open", { detail: { id: initial.w } }));
                    }
                });
            } else {
                applyRotatorFallback();
                requestAnimationFrame(() => {
                    if (indexScroller) indexScroller.scrollTop = initialScrollTop;
                    else window.scrollTo(0, 0);
                    applyRotatorFallback();
                });
            }

            window.addEventListener("popstate", () => {
                const s = parseUrl();
                isWriteups.value = s.view === "writeups";
                requestAnimationFrame(() => applyRotatorFallback());

                if (isWriteups.value && s.w) {
                    requestAnimationFrame(() => {
                        window.dispatchEvent(new CustomEvent("writeups:open", { detail: { id: s.w } }));
                    });
                }

                if (!isWriteups.value) {
                    // also avoid footer flash + ensure writeups are closed on back nav
                    resetFooterInstant();
                    window.dispatchEvent(new CustomEvent("writeups:close"));

                    requestAnimationFrame(() => {
                        scrollIndexTop();
                    });
                }

                schedule();
            });

            schedule();

            if (indexScroller) indexScroller.addEventListener("scroll", schedule, { passive: true });
            window.addEventListener(
                "resize",
                () => {
                    schedule();
                    requestAnimationFrame(() => applyRotatorFallback());
                }, { passive: true }
            );
        });

        return () => {
            const sceneClass =
                "scene" + (isWriteups.value ? " is-writeups" : "") + (noAnim.value ? " no-anim" : "");

            return (
                m(),
                g("div", { class: sceneClass }, [
                    l("div", { class: "view-rotator" }, [
                        l("section", { class: "view index-view" }, [
                            l("div", { id: "index-scroll", class: "view-scroll" }, [
                                homepageContent,
                            ]),
                        ]),
                        l("section", { class: "view writeups-view" }, [
                            l("div", { id: "writeups-scroll", class: "view-scroll" }, [
                                x(WriteupsHost),
                            ]),
                        ]),
                    ]),

                    l(
                        "div", {
                            id: "writeups-switch",
                            class: "hidden",
                            onMouseenter: ensureWriteups,
                            onClick: () => goWriteups(),
                        }, [
                            l("p", null, "writeups"),
                            l(
                                "svg", {
                                    width: "100%",
                                    height: "100%",
                                    viewBox: "0 0 10 10",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    id: "writeups-arrow",
                                }, [l("path", { d: "M5,2 L8,5 L5,8" })]
                            ),
                        ]
                    ),

                    l(
                        "div", {
                            id: "back-about",
                            onClick: () => goAboutMe(),
                        }, [
                            l(
                                "svg", {
                                    width: "100%",
                                    height: "100%",
                                    viewBox: "0 0 10 10",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    id: "back-arrow",
                                }, [l("path", { d: "M5,2 L2,5 L5,8" })]
                            ),
                            l("p", null, "about me"),
                        ]
                    ),
                ])
            );
        };
    },
});

const it = Xe;
export { it as default };
