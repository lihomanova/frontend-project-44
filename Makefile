install:
	npm ci

lint:
	npx oxlint && npx oxfmt --ignore-path=.oxfmtignore --check

lint-fix:
	npx oxfmt && npx oxlint --fix

brain-games:
	node bin/brain-games.js

publish:
	npm publish --dry-run
