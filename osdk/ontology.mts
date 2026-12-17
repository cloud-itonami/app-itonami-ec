import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStorefrontCatalog = defineObject({
  apiName: "StorefrontCatalog",
  displayName: "Storefront Catalog",
  pluralDisplayName: "Storefront Catalogs",
  description: "A published product catalog stored as an AT Protocol PDS record, serving as the authoritative listing of sellable items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogDid: str(),
    publishedAt: ts(),
    revisionDigest: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductListing = defineObject({
  apiName: "ProductListing",
  displayName: "Product Listing",
  pluralDisplayName: "Product Listings",
  description: "An individual product entry within a StorefrontCatalog, representing a sellable item with pricing and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sku: str(),
    title: str(),
    unitPriceUsdc: dbl(),
    inStock: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPurchaseOrder = defineObject({
  apiName: "PurchaseOrder",
  displayName: "Purchase Order",
  pluralDisplayName: "Purchase Orders",
  description: "An order placed by a buyer against the storefront catalog, recorded as an AT Protocol PDS record and pending on-chain settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderDid: str(),
    buyerDid: str(),
    totalAmountUsdc: dbl(),
    placedAt: ts(),
    settlementStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "An on-chain settlement transaction record for a purchase order, capturing the USDC transfer and tithe routing outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txHash: str(),
    settledAmountUsdc: dbl(),
    titheAmountUsdc: dbl(),
    settledAt: ts(),
    isFinal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTitheAllocation = defineObject({
  apiName: "TitheAllocation",
  displayName: "Tithe Allocation",
  pluralDisplayName: "Tithe Allocations",
  description: "A record of the constitutional 10% Public-Fund tithe split derived from a settlement, tracked per TitheRouter policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSettlementId: str(),
    allocationPercent: dbl(),
    allocatedAmountUsdc: dbl(),
    allocatedAt: ts(),
    policyVersion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPdsRecord = defineObject({
  apiName: "PdsRecord",
  displayName: "PDS Record",
  pluralDisplayName: "PDS Records",
  description: "An AT Protocol Personal Data Server record used to store and version catalog, order, and settlement artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordDid: str(),
    collectionName: str(),
    recordVersion: int(),
    syncedAt: ts(),
    isSynced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogContainsListing = defineLink({
  apiName: "catalogContainsListing",
  one: {
    object: objStorefrontCatalog,
    metadata: {
      apiName: "productListings",
      displayName: "productListings",
      pluralDisplayName: "productListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductListing,
    metadata: {
      apiName: "parentCatalog",
      displayName: "parentCatalog",
      pluralDisplayName: "parentCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderReferencesListing = defineLink({
  apiName: "orderReferencesListing",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "referencedListings",
      displayName: "referencedListings",
      pluralDisplayName: "referencedListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductListing,
    metadata: {
      apiName: "referencingOrders",
      displayName: "referencingOrders",
      pluralDisplayName: "referencingOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderSettledByRecord = defineLink({
  apiName: "orderSettledByRecord",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "settledOrder",
      displayName: "settledOrder",
      pluralDisplayName: "settledOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementGeneratesTithe = defineLink({
  apiName: "settlementGeneratesTithe",
  one: {
    object: objSettlementRecord,
    metadata: {
      apiName: "titheAllocations",
      displayName: "titheAllocations",
      pluralDisplayName: "titheAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTitheAllocation,
    metadata: {
      apiName: "sourceSettlement",
      displayName: "sourceSettlement",
      pluralDisplayName: "sourceSettlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPdsRecordStoresArtifact = defineLink({
  apiName: "pdsRecordStoresArtifact",
  one: {
    object: objPdsRecord,
    metadata: {
      apiName: "storedCatalogs",
      displayName: "storedCatalogs",
      pluralDisplayName: "storedCatalogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorefrontCatalog,
    metadata: {
      apiName: "hostingRecord",
      displayName: "hostingRecord",
      pluralDisplayName: "hostingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ecOnchainStorefrontToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ecOnchainStorefrontGovernedRecords",
      displayName: "ecOnchainStorefrontGovernedRecords",
      pluralDisplayName: "ecOnchainStorefrontGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorefrontCatalog,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ecOnchainStorefrontToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ecOnchainStorefrontDomainItems",
      displayName: "ecOnchainStorefrontDomainItems",
      pluralDisplayName: "ecOnchainStorefrontDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorefrontCatalog,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishCatalog = defineCreateObjectAction({
  objectType: objStorefrontCatalog,
  apiName: "publish-catalog",
  displayName: "Publish Catalog",
  description: "Publishes or updates a StorefrontCatalog as a new AT Protocol PDS record, computing the revision digest and marking it active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogDid: reqStr(),
    publishedAt: reqTs(),
    revisionDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "place-order",
  displayName: "Place Order",
  description: "Creates a new PurchaseOrder against active ProductListings, recording the buyer DID and computing total USDC amount.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderDid: reqStr(),
    buyerDid: reqStr(),
    totalAmountUsdc: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleOrder = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "settle-order",
  displayName: "Settle Order",
  description: "Initiates on-chain USDC settlement for a PurchaseOrder on Base L2, creating a SettlementRecord with transaction hash and tithe routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    txHash: reqStr(),
    settledAmountUsdc: reqDbl(),
    titheAmountUsdc: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateTithe = defineCreateObjectAction({
  objectType: objTitheAllocation,
  apiName: "allocate-tithe",
  displayName: "Allocate Tithe",
  description: "Computes and records the constitutional 10% Public-Fund tithe split from a SettlementRecord according to current TitheRouter policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceSettlementId: reqStr(),
    allocationPercent: reqDbl(),
    allocatedAmountUsdc: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncPdsRecord = defineCreateObjectAction({
  objectType: objPdsRecord,
  apiName: "sync-pds-record",
  displayName: "Sync PDS Record",
  description: "Synchronizes a PdsRecord to the AT Protocol Personal Data Server, updating version counter and sync timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordDid: reqStr(),
    collectionName: reqStr(),
    recordVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
