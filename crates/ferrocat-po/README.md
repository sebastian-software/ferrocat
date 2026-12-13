# ferrocat-po

Performance-first catalog parsing, serialization, merge helpers, release audits, and runtime compilation for `ferrocat`.

This crate contains the PO core plus the feature-gated catalog workflow layer. Use it when translation files need to be parsed, serialized, updated, reviewed, checked for release readiness, or compiled into application-facing payloads.

Add it with:

```bash
cargo add ferrocat-po
```

This crate covers both the low-level PO surface and the higher-level catalog layer. For PO-only dependency profiles, disable default features.

## Feature flags

`ferrocat-po` enables `full` by default. `full` currently means `catalog`, so the
default build exposes the complete current PO and catalog API surface.

- `catalog`: high-level catalog parse, update, combine, conversion, audit,
  metadata, FCL, plural, and runtime compile APIs, plus their hashing, tempfile,
  serde JSON, ICU, and CLDR plural-data dependencies
- `collation`: compact CLDR root comparison keys, without catalog-layer dependencies;
  `catalog` also enables it
- `serde`: serde support for low-level PO document types; `catalog` also enables
  it for catalog-layer JSON/report shapes
- `compile`, `mt`, and `plurals`: reserved subsystem aliases that currently
  imply `catalog`; they do not reduce or split the catalog API surface yet

Use `default-features = false` for the low-level PO parser, borrowed parser,
serializer, string helpers, and lightweight `merge_catalog` helper without
catalog-layer dependencies. Enabling `compile`, `mt`, or `plurals` currently has
the same dependency effect as enabling `catalog`.

For shared catalog ordering without the catalog layer:

```toml
ferrocat-po = { version = "4", default-features = false, features = ["collation"] }
```

Use `ferrocat_po::collation::{CollationKey, collation_key}` to compare owned,
opaque keys. Equal keys can represent different Unicode spellings. Apply raw
message/context and obsolete-state tie-breaks when a total identity order is
needed. Keys are comparison values, not persistent IDs. See
[ADR 0026](../../docs/app/routes/architecture/adr/0026-cldr-root-catalog-order.mdx)
for the covered repertoire and intentional limits.

At the catalog layer, it supports three explicit modes:

- classic Gettext catalog mode: Gettext PO + gettext-compatible plurals
- ICU-native Gettext PO mode: Gettext PO + ICU MessageFormat
- ICU-native FCL catalog mode: FCL (Ferrocat Catalog Lines) storage + ICU MessageFormat

`FCL + gettext-compatible plurals` is intentionally unsupported.

See the repository's [FCL format specification](../../docs/fcl-format.md) for the line format and escaping rules behind ICU-native FCL storage.

Use this crate when you want that surface directly:

- `parse_po` / `parse_po_borrowed` for raw PO parsing
- `stringify_po` for PO serialization
- `merge_catalog` for lightweight catalog merges
- `combine_catalogs` for deterministic N-way overlays and `merge_catalogs_three_way` for deletion-aware ancestor/ours/theirs merges
- `parse_catalog`, `update_catalog`, and `NormalizedParsedCatalog::compile` for higher-level catalog workflows across Gettext PO and FCL storage
- `convert_catalog` and `convert_catalog_file` for explicit ICU-native PO ↔ FCL conversion with message-level metadata preservation
- `MachineMetadata` (integrity `lock` plus optional `AiProvenance`) and `machine_translation_hash` for marking machine-managed values in PO or FCL and detecting later by-hand edits
- `audit_catalogs` for read-only release QA across source and target catalogs
- `compile_catalog_artifact` for requested-locale runtime artifacts with fallback resolution and missing reports
- `compile_catalog_artifact_selected` for selected compiled-ID subsets of those runtime artifacts
- `canonicalize_icu_with_policy` and `compiled_key_with_policy` for host adapters that use runtime-lenient ICU apostrophe quoting

`audit_catalogs` answers whether a catalog set is ready to ship without rewriting
anything. The default report checks completeness, target-only stale messages,
ICU syntax, ICU source/translation compatibility, semantic metadata conflicts,
and obsolete entries.

`parse_po_borrowed` keeps many fields as references into the input buffer and accepts the same LF, CRLF, and bare CR line-ending forms as the owned `parse_po` parser.

If you want the umbrella dependency instead, use [`ferrocat`](https://docs.rs/ferrocat).

<!-- ferramenta-family:start -->
**ferrocat** is part of the [Ferramenta](https://ferramenta.dev) family — A family of Rust tools.

Siblings: [ferroni](https://ferroni.dev) — Oniguruma-compatible regex engine · [ferriki](https://ferriki.dev) — Shiki-compatible syntax highlighting · [ferromark](https://ferromark.dev) — CommonMark and GitHub Flavored Markdown to HTML · [ferrolex](https://ferrolex.dev) — Spell checking for text and code · [ferralk](https://ferralk.dev) — Glob matching and parallel filesystem walking · [ferrugo](https://sebastian-software.github.io/ferrugo/) — PDF previews for untrusted files · [ferrolink](https://ferrolink.dev) — Links, anchors and assets checked against the finished build · [ferrigura](https://ferrigura.dev) — Mermaid diagrams to SVG without a browser · [ferrisma](https://ferrisma.dev) — Image decoding, cropping, resizing and encoding in Rust · [palamedes](https://palamedes.dev) — Internationalization for TypeScript applications · [dalo](https://dalo.sh) — Your team's agent setup, versioned like code · [ardo](https://ardo-docs.dev) — Documentation sites built with React
<!-- ferramenta-family:end -->
