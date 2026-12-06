# Domain Docs

How the engineering skills consume this repo's domain documentation. Single-context repo.

## Before exploring, read these

- **`GLOSSARY.md`** at the repo root (the canonical vocabulary). It does not exist yet; this repo had no vocabulary file when this was set up. If absent, proceed silently. `/domain-modeling` creates it lazily when terms are resolved. Do not create a second glossary elsewhere. (`specs/ui-spec.md` has a UI-only glossary section; it is not the project vocabulary.)
- **`docs/adr/`**: read ADRs touching the area you work in.

## Decision records

- Directory: `docs/adr/`. Files: `NNNN-kebab-title.md`, four-digit sequence (next is the highest number + 1).
- Template: `docs/adr/template.md` (Status, Deciders, Date, Context, Drivers, Options, Outcome, Pros and Cons).
- Supersede rule: accepted records are not edited to change the decision. Write a new ADR that states the change, then set the old one's status line to `superseded by [ADR-NNNN](NNNN-title.md)`.

## Use the glossary's vocabulary

Use terms as defined in `GLOSSARY.md` once it exists; don't drift to synonyms it avoids. A concept missing from it is a gap to note for `/domain-modeling`.

## Flag ADR conflicts

If your output contradicts an existing ADR, say so explicitly (e.g. "Contradicts ADR-0001, but worth reopening because…") instead of silently overriding.
