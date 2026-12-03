import type { Project } from "@/types/portfolio";

/*
	The pieces that actually exist in the repositories, described plainly. The
	previous list included an analytics pipeline that does not exist here, and
	gave everything a live-sounding status.
*/
export const KDF_PROJECTS: Project[] = [
	{
		id: "kdf-identity-provider",
		title: "KDF Identity Provider",
		description: "Single sign on for my apps. Signing in to one signs me in to the rest, and signing out of one signs me out of all of them.",
		longDescription: "The identity service every one of my apps delegates sign in to, plus the hosted login and consent UI in front of it, so they all share one account. It gives the apps single sign on (SSO) and single logout. Signing in to one app starts a session at the login page, and while that session lasts the other apps sign me in without asking for my password again. Signing out of any app signs me out of every app. It has been live in production since June 18, 2026, with single sign on across my apps since September 2026. Each app still gets its own token, and the other apps refuse it. It implements the authorization code flow with PKCE required for every client, RS256 tokens checked against its published JWKS keys, rotating refresh tokens with reuse detection, argon2id password hashing, account lockout, signing key rotation, and an append only login audit log. The UI is a backend for frontend that keeps the service key on the server, so browsers talk to the UI rather than to the identity service directly.",
		tech: ["FastAPI", "Python", "OAuth 2.0 / OIDC", "JWT / JWKS", "argon2id", "PostgreSQL", "Next.js", "TypeScript"],
		status: "live · in development",
		category: "Identity",
		color: "system",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "kdf-sdk",
		title: "kdf-sdk",
		description:
			"The shared Python library every app backend installs, so the code they have in common is written once instead of in each app.",
		longDescription:
			"The shared Python library every app backend installs, so the code they have in common is written once instead of in each app. At its core it checks the identity provider's tokens against the provider's published signing keys, with no database lookup. It also includes a FastAPI application factory, auth dependencies, ownership checks, pagination, rate limiting, request ids and health checks, SQLModel database setup, blob storage, email, and log injection sanitization. Each backend locks the commit it uses, so a new version reaches them one at a time rather than all at once. It has 4,748 unit tests, 99.66% line and branch coverage, and all 2,359 mutation testing mutants killed.",
		tech: ["Python", "FastAPI", "SQLModel", "Pydantic", "JWT", "pytest", "Mutation Testing"],
		status: "in development",
		category: "Shared Library",
		color: "forge",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "kdf-templates",
		title: "App Templates",
		description:
			"Template repositories that new apps and packages start from, so none of them begins from scratch.",
		longDescription:
			"Template repositories that new apps and packages start from, so none of them begins from scratch. The FastAPI backend template already checks sign in through the shared SDK, and comes with its database setup, migrations, and tests. The Next.js frontend template sets up the app's structure, tests, and build, and does not include sign in yet. There are also templates for new Python and npm packages. Each template ships with a Docker only dev stack, a single local CI gate, and CI, CD, CodeQL, and release workflows, so a new app can build and deploy from its first commit.",
		tech: ["FastAPI", "Next.js", "Python", "TypeScript", "PostgreSQL", "Alembic", "pytest", "Jest", "Docker", "CodeQL"],
		status: "in development",
		category: "Templates",
		color: "infra",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "kdf-feedback-reports",
		title: "Feedback and Bug Reports",
		description:
			"A feedback and bug report pipeline for my apps, shipped as an npm package and a Python package.",
		longDescription:
			"A feedback and bug report pipeline shipped as an npm package and a Python package. Each app gets a React feedback form, and an app's error page sends a crash report with its stack trace and context in one click. The backend redacts personal data before storage and before any AI call, uses an LLM to cluster reports, and opens labeled GitHub issues on the app's project board, driven by a scheduled weekly triage job. It is in development and being tested now.",
		tech: ["React", "TypeScript", "Python", "GitHub Models", "GitHub Issues"],
		status: "in development",
		category: "Shared Library",
		color: "data",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "tiffanys-space",
		title: "Tiffany's Space",
		description:
			"A boutique storefront I am building for my sister, where she will sell curated clothing, books, handmade crafts, art, and accessories.",
		longDescription:
			"A boutique storefront I am building for my sister, where she will sell curated clothing, books, handmade crafts, art, and accessories. Customers will be able to browse and search the catalog, keep a cart saved to their account, and see their past orders. Checkout takes two steps, first reserving the items and then paying. An admin dashboard will let her manage products, variants, images, and orders. The server works out every price, total, and stock count itself rather than trusting the browser. The reservation runs in one database transaction that locks the items it holds, and a repeated request returns the original order instead of creating a second one. Payments will go through Stripe, which is set up on the server and switched off until the shop opens.",
		tech: ["Next.js", "React", "TypeScript", "TailwindCSS", "FastAPI", "PostgreSQL", "SQLModel", "Stripe", "Zod"],
		status: "pre-launch",
		category: "Storefront",
		color: "data",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "calorie-tracker",
		title: "Calorie Tracker",
		description:
			"A simple food and nutrition tracker for casual users and beginners. It logs meals and tracks calories and macros against daily goals.",
		longDescription:
			"A simple food and nutrition tracker for casual users and beginners. It covers logging meals, setting daily calorie and macro goals, and looking back at daily calorie totals for the past week or month. Its food database includes about a thousand foods from USDA data, and each food can hold up to 43 nutrition fields. New foods and meals are added through step by step forms. The daily log saves in the background, and the server recomputes daily totals from what was logged, ignoring any totals the browser sends. It was the first app built with KriegerDataForge, and it is deployed and in use while I keep building it.",
		tech: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "SQLModel"],
		status: "live · in development",
		category: "Health & Fitness",
		color: "forge",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "kdf-terraform",
		title: "Infrastructure & CI/CD",
		description:
			"Terraform for the dev and production environments, and a shared CI/CD library that every KriegerDataForge repository uses.",
		longDescription:
			"Terraform declares the dev and production environments, the Vercel projects in each, and their settings. The two environments share no databases, signing keys, or service keys. Every change is checked with policy as code in OPA and Rego, plus Terratest, Checkov, Trivy, and tflint, and every apply runs through one CI runner. Alongside it is a CI/CD library of 32 reusable GitHub Actions workflows, so each repository's pipelines are thin callers and a change to how things are built or deployed is made in one place. Every repository gets linting, strict typing, unit, integration, and mutation tests, CodeQL, secret scanning across its full history, and Actions and images pinned by digest. A sync job keeps shared agent and release tooling current in 17 repositories through pull requests. A release tag runs CI, integration or system tests on a real running server, mutation testing, and 12 Playwright end to end user journey suites, and the production deploy refuses any release without a passing verdict. Deploys are started by hand and sit behind a deployer authorization check that fails closed. Scheduled jobs handle daily token rotation, secret rotation, and encrypted, signed backups with restore drills, plus weekly checks for backup freshness, secret expiry, OIDC drift, Dependabot alerts, and version drift.",
		tech: ["Terraform", "OPA / Rego", "GitHub Actions", "Docker", "Vercel", "Playwright", "CodeQL"],
		status: "in development",
		category: "Infrastructure",
		color: "infra",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "kdf-fmt",
		title: "kdf-fmt",
		description:
			"A Python formatter and linter for my house style, built only on the standard library.",
		longDescription:
			"A Python formatter and linter built only on the standard library, mainly its ast and tokenize modules, with no runtime dependencies. It formats and checks my Python code to one house style, including sectioned module preambles, aligned assignment runs, Google style docstrings, and wrapping at 120 columns. Each rule either fixes the code, reports an error, or reports a warning, and a project can turn a rule off or change its tier in TOML. It is the style check in CI for my Python repositories, where existing findings are kept in a baseline and only new ones fail the check.",
		tech: ["Python", "ast", "tokenize", "pytest"],
		status: "in development",
		category: "Developer Tooling",
		color: "system",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
	{
		id: "video-game-db",
		title: "Video Game Database",
		description:
			"A searchable game catalog planned as a future app built with KriegerDataForge, for browsing and filtering titles by genre, console, and rating.",
		longDescription:
			"A searchable game catalog planned as a future app built with KriegerDataForge, for browsing and filtering titles by genre, console, and rating. Like the other apps, it will sign in through the identity provider and run its own backend on the shared SDK.",
		tech: ["Next.js", "React", "FastAPI", "PostgreSQL"],
		status: "planned",
		category: "Entertainment",
		color: "gray",
		links: { github: "https://github.com/NeedlessAlloy" },
	},
];
