.DEFAULT_GOAL := help

.PHONY: help install run dev build preview lint typecheck test check clean

help: ## Show available targets and descriptions
	@node -e "for(const l of require('fs').readFileSync('Makefile','utf8').split(/\r?\n/)){if(/^[a-z0-9-]+:/.test(l)){const c=l.indexOf(':');const h=l.indexOf('## ');if(h>c)console.log(l.slice(0,c).padEnd(14)+' '+l.slice(h+3));}}"

install: ## Install project dependencies
	pnpm install

run: ## Run all app resources (ensure dependencies and start Vite dev server on port 5173)
	@node -e "if(!require('fs').existsSync('node_modules'))require('child_process').execSync('pnpm install',{stdio:'inherit'})"
	pnpm dev

dev: ## Start the Vite development server on port 5173
	pnpm dev

build: ## Typecheck and build the production bundle
	pnpm build

preview: ## Preview the production build locally
	pnpm preview

lint: ## Run oxlint static analysis
	pnpm lint

typecheck: ## Run TypeScript typechecking
	pnpm typecheck

test: ## Run Vitest unit and component tests
	pnpm test

check: ## Run typecheck, lint, test, and build
	pnpm typecheck
	pnpm lint
	pnpm test
	pnpm build

clean: ## Remove build outputs and temporary caches
	@node -e "const fs=require('fs');for(const p of ['dist','coverage','node_modules/.tmp']){fs.rmSync(p,{recursive:true,force:true});}"
