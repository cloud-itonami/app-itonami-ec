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
- `StorefrontCatalog` (PK: `entityId`) — A published catalog of product listings hosted as an AT Protocol PDS record, serving as the authoritative source of sellable inventory.
- `ProductListing` (PK: `entityId`) — An individual product entry within a StorefrontCatalog, defining what is offered for sale on-chain.
- `PurchaseOrder` (PK: `entityId`) — An order placed by a buyer against one or more ProductListings, tracked from placement through settlement.
- `SettlementRecord` (PK: `entityId`) — An on-chain settlement transaction record for a PurchaseOrder, capturing the USDC transfer and routing details.
- `TitheAllocation` (PK: `entityId`) — A record of the constitutional 10% Public-Fund tithe split applied to a settlement, managed by TitheRouter.
- `PdsRecord` (PK: `entityId`) — An AT Protocol Personal Data Server record used to persist catalog and order artifacts in a decentralized manner.
