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
  description: "A published catalog of product listings hosted as an AT Protocol PDS record, serving as the authoritative source of sellable inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogName: str(),
    pdsRecordUri: str(),
    publishedAt: ts(),
    listingCount: int(),
    isLive: bool(),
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
  description: "An individual product entry within a StorefrontCatalog, defining what is offered for sale on-chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    unitPriceUsdc: dbl(),
    stockQuantity: int(),
    currencyCode: str(),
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
  description: "An order placed by a buyer against one or more ProductListings, tracked from placement through settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderStatus: str(),
    totalAmountUsdc: dbl(),
    placedAt: ts(),
    settledAt: ts(),
    isSettled: bool(),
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
  description: "An on-chain settlement transaction record for a PurchaseOrder, capturing the USDC transfer and routing details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txHash: str(),
    settledAmountUsdc: dbl(),
    titheAmountUsdc: dbl(),
    netAmountUsdc: dbl(),
    settledAt: ts(),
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
  description: "A record of the constitutional 10% Public-Fund tithe split applied to a settlement, managed by TitheRouter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allocationPercent: dbl(),
    allocatedAmountUsdc: dbl(),
    routerAddress: str(),
    allocatedAt: ts(),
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
  description: "An AT Protocol Personal Data Server record used to persist catalog and order artifacts in a decentralized manner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    recordUri: str(),
    syncedAt: ts(),
    isSynced: bool(),
    digest: str(),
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
      apiName: "catalogRecord",
      displayName: "catalogRecord",
      pluralDisplayName: "catalogRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductListing,
    metadata: {
      apiName: "listingEntries",
      displayName: "listingEntries",
      pluralDisplayName: "listingEntries",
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
      apiName: "orderRecord",
      displayName: "orderRecord",
      pluralDisplayName: "orderRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductListing,
    metadata: {
      apiName: "referencedListings",
      displayName: "referencedListings",
      pluralDisplayName: "referencedListings",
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
      apiName: "orderRecordViaOrderSettledByRecord",
      displayName: "orderRecordViaOrderSettledByRecord",
      pluralDisplayName: "orderRecordViaOrderSettledByRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementAllocatesTithe = defineLink({
  apiName: "settlementAllocatesTithe",
  one: {
    object: objSettlementRecord,
    metadata: {
      apiName: "settlementRecord",
      displayName: "settlementRecord",
      pluralDisplayName: "settlementRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTitheAllocation,
    metadata: {
      apiName: "titheAllocations",
      displayName: "titheAllocations",
      pluralDisplayName: "titheAllocations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogPersistedAsPds = defineLink({
  apiName: "catalogPersistedAsPds",
  one: {
    object: objStorefrontCatalog,
    metadata: {
      apiName: "catalogRecordViaCatalogPersistedAsPds",
      displayName: "catalogRecordViaCatalogPersistedAsPds",
      pluralDisplayName: "catalogRecordViaCatalogPersistedAsPds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPdsRecord,
    metadata: {
      apiName: "pdsRecords",
      displayName: "pdsRecords",
      pluralDisplayName: "pdsRecords",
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
  description: "Publishes a StorefrontCatalog as an AT Protocol PDS record, making its product listings available for purchase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogName: reqStr(),
    pdsRecordUri: reqStr(),
    publishedAt: reqTs(),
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
  description: "Creates a new PurchaseOrder referencing one or more ProductListings and initiates the on-chain settlement flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderStatus: reqStr(),
    totalAmountUsdc: reqDbl(),
    placedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "settle-order",
  displayName: "Settle Order",
  description: "Executes on-chain USDC settlement for a PurchaseOrder, triggering the constitutional tithe split via TitheRouter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderStatus: reqStr(),
    totalAmountUsdc: reqDbl(),
    placedAt: reqTs(),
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
  description: "Records the constitutional 10% Public-Fund tithe allocation for a SettlementRecord through the TitheRouter contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allocationPercent: reqDbl(),
    allocatedAmountUsdc: reqDbl(),
    routerAddress: reqStr(),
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
  description: "Synchronizes a PdsRecord with the AT Protocol Personal Data Server, verifying content integrity via SHA-256 digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    recordUri: reqStr(),
    syncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
