# Frontend formatting

Codex must run the project's Prettier on every supported, non-ignored frontend file it creates or edits, including files written outside VS Code. Run `npm exec -- prettier --write <paths>` from the frontend repository, then run `npm run format:check` before finishing.
