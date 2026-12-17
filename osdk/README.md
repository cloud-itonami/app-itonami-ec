<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ec — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ec-v1`
- **Display Name**: On-Chain Storefront Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ecOnchainStorefrontToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ecOnchainStorefrontToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `StorefrontCatalog` (PK: `entityId`) — A published product catalog stored as an AT Protocol PDS record, serving as the authoritative listing of sellable items.
- `ProductListing` (PK: `entityId`) — An individual product entry within a StorefrontCatalog, representing a sellable item with pricing and metadata.
- `PurchaseOrder` (PK: `entityId`) — An order placed by a buyer against the storefront catalog, recorded as an AT Protocol PDS record and pending on-chain settlement.
- `SettlementRecord` (PK: `entityId`) — An on-chain settlement transaction record for a purchase order, capturing the USDC transfer and tithe routing outcome.
- `TitheAllocation` (PK: `entityId`) — A record of the constitutional 10% Public-Fund tithe split derived from a settlement, tracked per TitheRouter policy.
- `PdsRecord` (PK: `entityId`) — An AT Protocol Personal Data Server record used to store and version catalog, order, and settlement artifacts.
