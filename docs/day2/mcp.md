# MCP (optional, Day 2 bonus)

This file documents **how to use** MCP safely with this project. **Do not** commit tokens, client secrets, or private URLs here.

## Why MCP

MCP connects Cursor to external systems (GitHub issues/PRs, browser automation, library docs servers). Use it when local files and shell are insufficient.

## Suggested servers (pick one for the course bonus)

| Server | Good for |
|--------|-----------|
| GitHub | Issues, PR comments, repository search |
| Context7 / docs MCP | Upstream library documentation lookups |
| Browser | Manual UI verification of `yarn start` flows |

## Security checklist

1. Install MCP servers from **trusted sources** only; review permissions.
2. Prefer **read-only** tokens (e.g. GitHub fine-grained PAT with minimal scopes).
3. Never paste tokens into repo files or commit `.env` with real secrets.
4. Do not grant production database or deployment permissions unless required.

## Example usage pattern

1. Configure the server in **local** Cursor settings (not in this repo).
2. In chat, ask for a narrowly scoped operation (e.g. “list open PRs on my fork”, “fetch issue #123”).
3. Paste **redacted** results into coursework only if instructors require evidence.

## Revocation

If a token is exposed accidentally: **revoke** it in the provider UI immediately and rotate.
