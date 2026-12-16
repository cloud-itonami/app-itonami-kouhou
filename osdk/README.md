<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kouhou — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kouhou-v1`
- **Display Name**: Kouhou Public Briefing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kouhouPublicBriefingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kouhouPublicBriefingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SourceRegistry` (PK: `entityId`) — Registered public-sector or public-interest information source with fetch configuration and trust posture.
- `RawIngest` (PK: `entityId`) — Immutable snapshot of a fetched document from a registered source, preserving original payload and digest.
- `CuratedBriefing` (PK: `entityId`) — Faithful summary of ingested content with provenance annotations and editorial curation metadata.
- `PublishedBriefing` (PK: `entityId`) — Final published social briefing record with DID identity and distribution metadata.
- `LedgerEntry` (PK: `entityId`) — Immutable audit trail entry recording state transitions and governance decisions.
