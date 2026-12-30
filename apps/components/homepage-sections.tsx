import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Reveal } from "@/components/reveal";
import { articlePath, articles as editorialArticles, productPath } from "@/lib/site-content";
function ArrowIcon() {
    return /*#__PURE__*/ _jsx("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 20 20",
        className: "button-arrow",
        children: /*#__PURE__*/ _jsx("path", {
            d: "M3.5 10h12m-5-5 5 5-5 5",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.8",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        })
    });
}
export function TrustedBrandsSection() {
    const brands = [
        {
            name: "Skyward Airlines",
            src: "/images/skyward-airlines-logo.png",
            href: "https://skywardairlines.com/",
            className: "trusted-skyward"
        },
        {
            name: "Kenya Association of Air Operators",
            src: "/images/kaao-logo.avif",
            href: "https://kaao.co.ke/",
            className: "trusted-kaao"
        },
        {
            name: "Aero Club of East Africa",
            src: "/images/aeroclub-east-africa-logo.png",
            href: "https://aeroclubea.com/",
            className: "trusted-aeroclub"
        }
    ];
    const renderBrand = (brand: (typeof brands)[number], duplicate = false)=>/*#__PURE__*/ _jsx("a", {
            className: `trusted-logo ${brand.className}`,
            href: brand.href,
            target: "_blank",
            rel: "noreferrer",
            "aria-label": duplicate ? undefined : brand.name,
            tabIndex: duplicate ? -1 : undefined,
            children: /*#__PURE__*/ _jsx("img", {
                src: brand.src,
                alt: duplicate ? "" : brand.name
            })
        }, `${brand.name}-${duplicate ? "copy" : "main"}`);
    return /*#__PURE__*/ _jsx("section", {
        className: "trusted-brands",
        "aria-label": "Trusted by aviation brands",
        children: /*#__PURE__*/ _jsxs("div", {
            className: "trusted-inner",
            children: [
                /*#__PURE__*/ _jsx("p", {
                    children: "Trusted by brands bringing aviation together"
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "trusted-logo-window",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "trusted-logo-track",
                        children: [
                            /*#__PURE__*/ _jsx("div", {
                                className: "trusted-logo-group",
                                children: brands.map((brand)=>renderBrand(brand))
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "trusted-logo-group",
                                "aria-hidden": "true",
                                children: brands.map((brand)=>renderBrand(brand, true))
                            })
                        ]
                    })
                })
            ]
        })
    });
}
const eventFlow = [
    {
        number: "01",
        title: "Event setup",
        body: "Shape the event details, venue, dates and look.",
        status: "Available",
        tone: "available"
    },
    {
        number: "02",
        title: "Registration",
        body: "Give guests a path to register for the event.",
        status: "In development",
        tone: "planned"
    },
    {
        number: "03",
        title: "Participation",
        body: "Prepare people or ticket numbers for the draw.",
        status: "Available",
        tone: "available"
    },
    {
        number: "04",
        title: "Live engagement",
        body: "Bring the room into the draw and reveal.",
        status: "Raffle available",
        tone: "available"
    },
    {
        number: "05",
        title: "Post-event review",
        body: "Return to results, redraws and exports.",
        status: "Available",
        tone: "available"
    }
];
export function PlatformSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "platform-section content-section",
        id: "platform",
        "aria-labelledby": "platform-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "platform-intro",
                children: [
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-kicker",
                        children: "One raffle workflow"
                    }),
                    /*#__PURE__*/ _jsxs("h2", {
                        className: "section-heading",
                        id: "platform-heading",
                        children: [
                            "From event setup to ",
                            /*#__PURE__*/ _jsx("span", {
                                children: "the final record."
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "The current app takes organisers from raffle setup and participant preparation through the room-wide reveal and post-event review. Broader event tools are in development."
                    }),
                    /*#__PURE__*/ _jsxs("a", {
                        className: "text-link",
                        href: "#products",
                        children: [
                            "Explore the product ecosystem ",
                            /*#__PURE__*/ _jsx(ArrowIcon, {})
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ _jsx(Reveal, {
                className: "event-flow",
                children: eventFlow.map((step, index)=>/*#__PURE__*/ _jsxs("article", {
                        className: "event-flow-step",
                        children: [
                            /*#__PURE__*/ _jsx("span", {
                                className: "event-flow-icon",
                                "aria-hidden": "true",
                                children: step.number
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "event-flow-copy",
                                children: [
                                    /*#__PURE__*/ _jsxs("span", {
                                        className: "event-flow-count",
                                        children: [
                                            "STEP ",
                                            step.number
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("h3", {
                                        children: step.title
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        children: step.body
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: `product-status status-${step.tone}`,
                                        children: step.status
                                    })
                                ]
                            }),
                            index < eventFlow.length - 1 && /*#__PURE__*/ _jsx("span", {
                                className: "event-flow-connector",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ _jsx("i", {})
                            })
                        ]
                    }, step.number))
            })
        ]
    });
}
const products = [
    {
        id: "event-management",
        number: "01",
        title: "Event Management",
        body: "Set event details and manage the raffle workflow around them.",
        status: "Available",
        tone: "available",
        href: productPath("event-management"),
        icon: "EM"
    },
    {
        id: "ticketing-registration",
        number: "02",
        title: "Ticketing & Registration",
        body: "Public registration, ticketing and check-in are planned.",
        status: "In development",
        tone: "planned",
        href: productPath("ticketing-registration"),
        icon: "TR"
    },
    {
        id: "fundraising",
        number: "03",
        title: "Fundraising",
        body: "Campaign and contribution workflows are planned for the platform.",
        status: "In development",
        tone: "planned",
        href: productPath("fundraising"),
        icon: "FR"
    },
    {
        id: "auctions",
        number: "04",
        title: "Auctions",
        body: "Auction catalogues, bidding and handover records are planned.",
        status: "In development",
        tone: "planned",
        href: productPath("auctions"),
        icon: "AU"
    },
    {
        id: "raffles-prize-draws",
        number: "05",
        title: "Raffles & Prize Draws",
        body: "Prepare entries and prizes, set rules and present a live draw.",
        status: "Available",
        tone: "available",
        href: productPath("raffles-prize-draws"),
        icon: "RD"
    },
    {
        id: "audience-engagement",
        number: "06",
        title: "Audience Engagement",
        body: "Polls, questions and surveys are planned beyond the raffle display.",
        status: "In development",
        tone: "planned",
        href: productPath("audience-engagement"),
        icon: "AE"
    }
];
export function ProductEcosystemSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "products-section content-section",
        id: "products",
        "aria-labelledby": "products-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "products-intro",
                children: [
                    /*#__PURE__*/ _jsxs("div", {
                        children: [
                            /*#__PURE__*/ _jsx("p", {
                                className: "section-kicker",
                                children: "Explore the platform"
                            }),
                            /*#__PURE__*/ _jsxs("h2", {
                                className: "section-heading",
                                id: "products-heading",
                                children: [
                                    "The pieces of a ",
                                    /*#__PURE__*/ _jsx("span", {
                                        children: "better event."
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "The current app covers event raffle operations. Other product areas shown here are in development."
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "product-grid",
                children: products.map((product)=>/*#__PURE__*/ _jsx(Reveal, {
                        className: "product-card-wrap",
                        children: /*#__PURE__*/ _jsxs("article", {
                            className: "product-card",
                            id: `product-${product.id}`,
                            children: [
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "product-card-top",
                                    children: [
                                        /*#__PURE__*/ _jsx("span", {
                                            className: "product-icon",
                                            "aria-hidden": "true",
                                            children: product.icon
                                        }),
                                        /*#__PURE__*/ _jsx("span", {
                                            className: `product-status status-${product.tone}`,
                                            children: product.status
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("span", {
                                    className: "product-number",
                                    children: [
                                        "PRODUCT ",
                                        product.number
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("h3", {
                                    children: product.title
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    children: product.body
                                }),
                                /*#__PURE__*/ _jsxs("a", {
                                    href: product.href,
                                    className: "product-link",
                                    children: [
                                        "Explore product ",
                                        /*#__PURE__*/ _jsx(ArrowIcon, {})
                                    ]
                                })
                            ]
                        })
                    }, product.id))
            })
        ]
    });
}
const workflow = [
    {
        number: "01",
        title: "Set up the raffle",
        body: "Add event details, branding and draw status."
    },
    {
        number: "02",
        title: "Load the entries",
        body: "Add participants or import names and ticket numbers."
    },
    {
        number: "03",
        title: "Prepare prizes",
        body: "Set prize details, quantities, rounds and eligibility rules."
    },
    {
        number: "04",
        title: "Run the live draw",
        body: "Operate the draw and present it on a separate audience display."
    },
    {
        number: "05",
        title: "Review results",
        body: "Verify winners, record voids and export the draw records."
    }
];
export function WorkflowSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "workflow-section content-section",
        id: "how-it-works",
        "aria-labelledby": "workflow-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "workflow-intro",
                children: [
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-kicker",
                        children: "From planning to post-event"
                    }),
                    /*#__PURE__*/ _jsxs("h2", {
                        className: "section-heading",
                        id: "workflow-heading",
                        children: [
                            "A clear flow, ",
                            /*#__PURE__*/ _jsx("span", {
                                children: "all the way through."
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "These steps describe the raffle workflow available in the current app. Registration and broader event workflows are still being developed."
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "workflow-grid workflow-grid-five",
                children: workflow.map((step)=>/*#__PURE__*/ _jsx(Reveal, {
                        className: "workflow-card-wrap",
                        children: /*#__PURE__*/ _jsxs("article", {
                            className: "workflow-card",
                            children: [
                                /*#__PURE__*/ _jsx("span", {
                                    className: "workflow-number",
                                    children: step.number
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "workflow-rule"
                                }),
                                /*#__PURE__*/ _jsx("h3", {
                                    children: step.title
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    children: step.body
                                })
                            ]
                        })
                    }, step.number))
            })
        ]
    });
}
const solutions = [
    {
        id: "agms",
        number: "01",
        title: "Annual General Meetings",
        body: "Prepare attendee records and event activities around an AGM.",
        href: "/solutions/annual-general-meetings/"
    },
    {
        id: "conferences",
        number: "02",
        title: "Conferences & Events",
        body: "Plan the live prize draw around the event programme.",
        href: "/solutions/conferences-events/"
    },
    {
        id: "corporate",
        number: "03",
        title: "Corporate Events",
        body: "Set up a branded staff or client prize draw.",
        href: "/solutions/corporate-events/"
    },
    {
        id: "fundraising",
        number: "04",
        title: "Fundraising Events",
        body: "Run the raffle activity with clear prize and winner records.",
        href: "/solutions/fundraising-events/"
    }
];
export function SolutionsSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "solutions-section content-section",
        id: "solutions",
        "aria-labelledby": "solutions-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "solutions-heading-row",
                children: [
                    /*#__PURE__*/ _jsxs("div", {
                        children: [
                            /*#__PURE__*/ _jsx("p", {
                                className: "section-kicker",
                                children: "Built for different event formats"
                            }),
                            /*#__PURE__*/ _jsxs("h2", {
                                className: "section-heading",
                                id: "solutions-heading",
                                children: [
                                    "The same tools, ",
                                    /*#__PURE__*/ _jsx("span", {
                                        children: "many kinds of rooms."
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "Raffora's current product can prepare and present a prize draw for these event formats. Other event workflows remain in development."
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "solutions-grid",
                children: solutions.map((solution)=>/*#__PURE__*/ _jsx(Reveal, {
                        className: "solution-card-wrap",
                        children: /*#__PURE__*/ _jsxs("article", {
                            className: "solution-card",
                            id: `solution-${solution.id}`,
                            children: [
                                /*#__PURE__*/ _jsx("span", {
                                    className: "solution-number",
                                    children: solution.number
                                }),
                                /*#__PURE__*/ _jsx("h3", {
                                    children: solution.title
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    children: solution.body
                                }),
                                /*#__PURE__*/ _jsxs("a", {
                                    href: solution.href,
                                    className: "solution-link",
                                    children: [
                                        "Explore solution ",
                                        /*#__PURE__*/ _jsx("span", {
                                            "aria-hidden": "true",
                                            children: "↗"
                                        })
                                    ]
                                })
                            ]
                        })
                    }, solution.id))
            })
        ]
    });
}
export function ProductExperienceSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "experience-section content-section",
        id: "product-experience",
        "aria-labelledby": "experience-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "experience-copy",
                children: [
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-kicker",
                        children: "Product experience"
                    }),
                    /*#__PURE__*/ _jsxs("h2", {
                        className: "section-heading",
                        id: "experience-heading",
                        children: [
                            "The operator view and ",
                            /*#__PURE__*/ _jsx("span", {
                                children: "the audience screen."
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "The operator view helps the team manage the draw. A separate audience display puts the prize, event identity and winner reveal on the big screen."
                    }),
                    /*#__PURE__*/ _jsxs("ul", {
                        className: "feature-list",
                        children: [
                            /*#__PURE__*/ _jsxs("li", {
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "feature-check",
                                        children: "✓"
                                    }),
                                    /*#__PURE__*/ _jsxs("span", {
                                        children: [
                                            /*#__PURE__*/ _jsx("strong", {
                                                children: "Plan rounds and prizes"
                                            }),
                                            "Arrange the draw before the event begins."
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("li", {
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "feature-check",
                                        children: "✓"
                                    }),
                                    /*#__PURE__*/ _jsxs("span", {
                                        children: [
                                            /*#__PURE__*/ _jsx("strong", {
                                                children: "Keep the audience view clear"
                                            }),
                                            "Project the live draw without exposing the operator controls."
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("li", {
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "feature-check",
                                        children: "✓"
                                    }),
                                    /*#__PURE__*/ _jsxs("span", {
                                        children: [
                                            /*#__PURE__*/ _jsx("strong", {
                                                children: "Review the draw record"
                                            }),
                                            "Return to results, redraws and event exports afterwards."
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ _jsx(Reveal, {
                className: "experience-preview-wrap",
                children: /*#__PURE__*/ _jsxs("div", {
                    className: "experience-preview",
                    role: "img",
                    "aria-label": "Illustrative live audience display for an annual gathering raffle",
                    children: [
                        /*#__PURE__*/ _jsxs("div", {
                            className: "experience-screen-top",
                            children: [
                                /*#__PURE__*/ _jsxs("span", {
                                    children: [
                                        /*#__PURE__*/ _jsx("i", {}),
                                        " LIVE AUDIENCE DISPLAY"
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("span", {
                                    children: "ILLUSTRATIVE SCREEN"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "experience-screen",
                            children: [
                                /*#__PURE__*/ _jsx("span", {
                                    className: "experience-screen-kicker",
                                    children: "ANNUAL GATHERING \xb7 GRAND FINALE"
                                }),
                                /*#__PURE__*/ _jsx("span", {
                                    className: "experience-screen-star",
                                    "aria-hidden": "true",
                                    children: "✳"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    children: "THE WINNER IS"
                                }),
                                /*#__PURE__*/ _jsxs("h3", {
                                    children: [
                                        "Ticket ",
                                        /*#__PURE__*/ _jsx("span", {
                                            children: "0842"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("span", {
                                    className: "experience-prize",
                                    children: "WEEKEND ESCAPE"
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "experience-progress",
                                    children: /*#__PURE__*/ _jsx("i", {})
                                }),
                                /*#__PURE__*/ _jsx("span", {
                                    className: "experience-screen-foot",
                                    children: "A moment made for the whole room"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "experience-caption",
                            children: [
                                /*#__PURE__*/ _jsx("span", {
                                    children: "Sample event: Annual gathering"
                                }),
                                /*#__PURE__*/ _jsx("span", {
                                    children: "Illustrative screen"
                                })
                            ]
                        })
                    ]
                })
            })
        ]
    });
}
export function TrustSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "trust-section content-section",
        id: "trust",
        "aria-labelledby": "trust-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "trust-heading",
                id: "security",
                children: [
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-kicker",
                        children: "Trust and security preview"
                    }),
                    /*#__PURE__*/ _jsxs("h2", {
                        className: "section-heading",
                        id: "trust-heading",
                        children: [
                            "Clear rules. ",
                            /*#__PURE__*/ _jsx("span", {
                                children: "Useful records."
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "Raffora makes the raffle workflow easier to follow. The broader organisation security model is still being built."
                    })
                ]
            }),
            /*#__PURE__*/ _jsxs("div", {
                className: "trust-columns",
                children: [
                    /*#__PURE__*/ _jsxs(Reveal, {
                        className: "trust-column trust-current",
                        children: [
                            /*#__PURE__*/ _jsx("span", {
                                className: "trust-column-label",
                                children: "CURRENT RAFFLE APP"
                            }),
                            /*#__PURE__*/ _jsxs("article", {
                                className: "trust-point",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "trust-symbol",
                                        "aria-hidden": "true",
                                        children: "01"
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                children: "Random selection"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                children: "Eligible entries are selected with browser cryptographic randomness when the draw runs."
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("article", {
                                className: "trust-point",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "trust-symbol",
                                        "aria-hidden": "true",
                                        children: "02"
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                children: "Rules set before the draw"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                children: "Organisers can configure repeat-winner and eligibility settings ahead of time."
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("article", {
                                className: "trust-point",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "trust-symbol",
                                        "aria-hidden": "true",
                                        children: "03"
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                children: "Results available to review"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                children: "Saved draw records include linked SHA-256 values and an integrity check."
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsxs(Reveal, {
                        className: "trust-column trust-roadmap",
                        children: [
                            /*#__PURE__*/ _jsx("span", {
                                className: "trust-column-label",
                                children: "PLATFORM FOUNDATION IN DEVELOPMENT"
                            }),
                            /*#__PURE__*/ _jsxs("article", {
                                className: "trust-point",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "trust-symbol",
                                        "aria-hidden": "true",
                                        children: "04"
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                children: "Organisation workspaces"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                children: "Separate company workspaces are part of the full platform architecture."
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("article", {
                                className: "trust-point",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "trust-symbol",
                                        "aria-hidden": "true",
                                        children: "05"
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                children: "Role-based access"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                children: "Staff roles and controlled access are planned for the multi-organisation platform."
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("article", {
                                className: "trust-point",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "trust-symbol",
                                        "aria-hidden": "true",
                                        children: "06"
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                children: "Operational records"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                children: "Server-managed event and administrative records are planned for a production release."
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("p", {
                className: "trust-note",
                children: "Browser draw records support review and do not replace independent auditing."
            })
        ]
    });
}
export function ResourcesSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "resources-section content-section",
        id: "insights",
        "aria-labelledby": "resources-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "resources-heading-row",
                children: [
                    /*#__PURE__*/ _jsxs("div", {
                        children: [
                            /*#__PURE__*/ _jsx("p", {
                                className: "section-kicker",
                                children: "Insights for organisers"
                            }),
                            /*#__PURE__*/ _jsxs("h2", {
                                className: "section-heading",
                                id: "resources-heading",
                                children: [
                                    "Guides for ",
                                    /*#__PURE__*/ _jsx("span", {
                                        children: "event teams."
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsxs("a", {
                        className: "text-link resources-all-link",
                        href: "/blog/",
                        children: [
                            "View all insights ",
                            /*#__PURE__*/ _jsx(ArrowIcon, {})
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "resource-grid",
                children: editorialArticles.slice(0, 3).map((article, index)=>/*#__PURE__*/ _jsx(Reveal, {
                        className: "resource-card-wrap",
                        children: /*#__PURE__*/ _jsxs("article", {
                            className: "resource-card",
                            children: [
                                /*#__PURE__*/ _jsxs("div", {
                                    className: `resource-art ${[
                                        "article-event",
                                        "article-live",
                                        "article-list"
                                    ][index]}`,
                                    "aria-hidden": "true",
                                    children: [
                                        /*#__PURE__*/ _jsx("span", {}),
                                        /*#__PURE__*/ _jsx("i", {}),
                                        /*#__PURE__*/ _jsx("b", {})
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "resource-card-copy",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "resource-meta",
                                            children: [
                                                /*#__PURE__*/ _jsx("span", {
                                                    children: article.category
                                                }),
                                                /*#__PURE__*/ _jsx("span", {
                                                    children: "EDITORIAL DRAFT"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("h3", {
                                            children: article.title
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            children: article.excerpt
                                        }),
                                        /*#__PURE__*/ _jsxs("a", {
                                            className: "resource-read",
                                            href: articlePath(article.slug),
                                            children: [
                                                "Read article ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    "aria-hidden": "true",
                                                    children: "↗"
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    }, article.slug))
            })
        ]
    });
}
const faqs = [
    {
        question: "How does Raffora choose a winner?",
        answer: "Raffora selects a winner from the eligible entries using browser cryptographic randomness. The draw requires a browser with secure random number support."
    },
    {
        question: "Can a winner be chosen in advance?",
        answer: "The draw selects an entry from the configured eligible pool when the operator runs it. Organisers can void a result and record a reason for a redraw. This browser-based workflow is not independent certification."
    },
    {
        question: "Can I show the draw on a large screen?",
        answer: "Yes. Raffora has a separate audience display for a projector, LED wall or other event screen, with event branding, prize details and winner reveals."
    },
    {
        question: "Are registration and ticketing available today?",
        answer: "The current Raffora app supports raffle setup, participant entry/import, prizes, draw rounds and results. Public registration and ticketing are part of the wider platform roadmap."
    },
    {
        question: "Does the draw record provide independent certification?",
        answer: "No. Raffora keeps draw records and offers an integrity check for linked SHA-256 records, but this is not independent auditing or certification."
    }
];
export function FaqSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "faq-section content-section",
        id: "faqs",
        "aria-labelledby": "faq-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "faq-intro",
                children: [
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-kicker",
                        children: "Good to know"
                    }),
                    /*#__PURE__*/ _jsxs("h2", {
                        className: "section-heading",
                        id: "faq-heading",
                        children: [
                            "A few things you ",
                            /*#__PURE__*/ _jsx("span", {
                                children: "might ask."
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "More about the live draw, its setup and the platform roadmap."
                    })
                ]
            }),
            /*#__PURE__*/ _jsx(Reveal, {
                className: "faq-list",
                children: faqs.map((faq, index)=>/*#__PURE__*/ _jsxs("details", {
                        className: "faq-item",
                        open: index === 0,
                        children: [
                            /*#__PURE__*/ _jsxs("summary", {
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        children: faq.question
                                    }),
                                    /*#__PURE__*/ _jsx("i", {
                                        "aria-hidden": "true"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                children: faq.answer
                            })
                        ]
                    }, faq.question))
            })
        ]
    });
}
export function PricingSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "pricing-section content-section",
        id: "pricing",
        "aria-labelledby": "pricing-heading",
        children: [
            /*#__PURE__*/ _jsxs(Reveal, {
                className: "pricing-intro",
                children: [
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-kicker",
                        children: "Pricing"
                    }),
                    /*#__PURE__*/ _jsxs("h2", {
                        className: "section-heading",
                        id: "pricing-heading",
                        children: [
                            "No rates are ",
                            /*#__PURE__*/ _jsx("span", {
                                children: "published yet."
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "section-description",
                        children: "The pricing model has not been confirmed. Ask about a single event or recurring use; no plans, limits or rates are published."
                    })
                ]
            }),
            /*#__PURE__*/ _jsxs("div", {
                className: "pricing-grid",
                children: [
                    /*#__PURE__*/ _jsx(Reveal, {
                        className: "pricing-card-wrap",
                        children: /*#__PURE__*/ _jsxs("article", {
                            className: "pricing-card",
                            children: [
                                /*#__PURE__*/ _jsx("span", {
                                    className: "pricing-card-kicker",
                                    children: "ONE EVENT"
                                }),
                                /*#__PURE__*/ _jsx("h3", {
                                    children: "Event enquiry"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    children: "Discuss one AGM, conference, fundraiser or company event."
                                }),
                                /*#__PURE__*/ _jsxs("ul", {
                                    children: [
                                        /*#__PURE__*/ _jsx("li", {
                                            children: "Describe the event date and format"
                                        }),
                                        /*#__PURE__*/ _jsx("li", {
                                            children: "Explain participant and prize needs"
                                        }),
                                        /*#__PURE__*/ _jsx("li", {
                                            children: "Confirm which current features fit"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("a", {
                                    className: "button button-secondary",
                                    href: "/contact/",
                                    children: [
                                        "Ask about an event ",
                                        /*#__PURE__*/ _jsx(ArrowIcon, {})
                                    ]
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ _jsx(Reveal, {
                        className: "pricing-card-wrap",
                        children: /*#__PURE__*/ _jsxs("article", {
                            className: "pricing-card pricing-card-featured",
                            children: [
                                /*#__PURE__*/ _jsx("span", {
                                    className: "pricing-card-kicker",
                                    children: "RECURRING USE"
                                }),
                                /*#__PURE__*/ _jsx("h3", {
                                    children: "Organisation enquiry"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    children: "Discuss recurring event needs and the wider platform direction."
                                }),
                                /*#__PURE__*/ _jsxs("ul", {
                                    children: [
                                        /*#__PURE__*/ _jsx("li", {
                                            children: "Share how often events run"
                                        }),
                                        /*#__PURE__*/ _jsx("li", {
                                            children: "Describe team and access needs"
                                        }),
                                        /*#__PURE__*/ _jsx("li", {
                                            children: "Separate current and planned capabilities"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("a", {
                                    className: "button button-primary",
                                    href: "/contact/",
                                    children: [
                                        "Ask about recurring use ",
                                        /*#__PURE__*/ _jsx(ArrowIcon, {})
                                    ]
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("p", {
                className: "pricing-note",
                children: "Raffora is still preparing its broader SaaS launch. Pricing and availability will be confirmed with the team."
            })
        ]
    });
}
export function FinalCtaSection() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "final-cta content-section",
        id: "contact",
        "aria-labelledby": "final-cta-heading",
        children: [
            /*#__PURE__*/ _jsx("span", {
                className: "cta-spark cta-spark-one",
                "aria-hidden": "true",
                children: "✳"
            }),
            /*#__PURE__*/ _jsx("span", {
                className: "cta-spark cta-spark-two",
                "aria-hidden": "true",
                children: "✳"
            }),
            /*#__PURE__*/ _jsx("p", {
                className: "section-kicker",
                children: "Your next event starts here"
            }),
            /*#__PURE__*/ _jsxs("h2", {
                id: "final-cta-heading",
                children: [
                    "Plan the draw.",
                    /*#__PURE__*/ _jsx("br", {}),
                    "Keep ",
                    /*#__PURE__*/ _jsx("span", {
                        children: "the record."
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("p", {
                children: "See the current raffle workflow or discuss the event you are planning."
            }),
            /*#__PURE__*/ _jsxs("div", {
                className: "final-cta-actions",
                children: [
                    /*#__PURE__*/ _jsxs("a", {
                        className: "button button-primary",
                        href: "/contact/",
                        children: [
                            "Talk to our team ",
                            /*#__PURE__*/ _jsx(ArrowIcon, {})
                        ]
                    }),
                    /*#__PURE__*/ _jsx("a", {
                        className: "final-cta-secondary",
                        href: "/products/",
                        children: "Explore the platform"
                    })
                ]
            })
        ]
    });
}
