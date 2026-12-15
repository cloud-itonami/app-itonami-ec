import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ec under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStorefrontCatalog = defineObject({
  apiName: "StorefrontCatalog",
  displayName: "Storefront Catalog",
  pluralDisplayName: "Storefront Catalogs",
  description: "A PDS-hosted catalog record that enumerates the products offered by the storefront.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogName: str(),
    pdsRecordUri: str(),
    productCount: int(),
    lastModified: ts(),
    isLive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductListing = defineObject({
  apiName: "ProductListing",
  displayName: "Product Listing",
  pluralDisplayName: "Product Listings",
  description: "An individual product entry within the storefront catalog, stored as a PDS record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    unitPriceUsdc: dbl(),
    inventoryCount: int(),
    ipfsCid: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPurchaseOrder = defineObject({
  apiName: "PurchaseOrder",
  displayName: "Purchase Order",
  pluralDisplayName: "Purchase Orders",
  description: "An order record created when a buyer purchases products from the storefront catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderTotalUsdc: dbl(),
    titheAmountUsdc: dbl(),
    netSettlementUsdc: dbl(),
    orderTimestamp: ts(),
    isSettled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "An on-chain settlement event for a purchase order, routed through TitheRouter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txHash: str(),
    settledAmountUsdc: dbl(),
    titheRoutedUsdc: dbl(),
    settlementTimestamp: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTitheAllocation = defineObject({
  apiName: "TitheAllocation",
  displayName: "Tithe Allocation",
  pluralDisplayName: "Tithe Allocations",
  description: "A record tracking the constitutional 10% Public-Fund tithe split for a settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titheRate: dbl(),
    allocatedUsdc: dbl(),
    allocationTimestamp: ts(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPdsRecord = defineObject({
  apiName: "PdsRecord",
  displayName: "PDS Record",
  pluralDisplayName: "PDS Records",
  description: "An AT Protocol Personal Data Server record used to store catalog or order data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    recordUri: str(),
    revisionVersion: int(),
    isSynced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "catalogRecord",
      displayName: "catalogRecord",
      pluralDisplayName: "catalogRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListingGeneratesOrder = defineLink({
  apiName: "listingGeneratesOrder",
  one: {
    object: objProductListing,
    metadata: {
      apiName: "generatedOrders",
      displayName: "generatedOrders",
      pluralDisplayName: "generatedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "sourceListing",
      displayName: "sourceListing",
      pluralDisplayName: "sourceListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderSettlesViaRecord = defineLink({
  apiName: "orderSettlesViaRecord",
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

export const linkSettlementAllocatesTithe = defineLink({
  apiName: "settlementAllocatesTithe",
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

export const linkCatalogStoredAsPdsRecord = defineLink({
  apiName: "catalogStoredAsPdsRecord",
  one: {
    object: objStorefrontCatalog,
    metadata: {
      apiName: "pdsRecords",
      displayName: "pdsRecords",
      pluralDisplayName: "pdsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPdsRecord,
    metadata: {
      apiName: "hostedCatalog",
      displayName: "hostedCatalog",
      pluralDisplayName: "hostedCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishCatalog = defineCreateObjectAction({
  objectType: objStorefrontCatalog,
  apiName: "publish-catalog",
  displayName: "Publish Catalog",
  description: "Publishes a new storefront catalog as an AT Protocol PDS record and marks it live.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogName: reqStr(),
    pdsRecordUri: reqStr(),
    productCount: reqInt(),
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
  description: "Creates a purchase order from product listings, computing the tithe split automatically.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderTotalUsdc: reqDbl(),
    titheAmountUsdc: reqDbl(),
    netSettlementUsdc: reqDbl(),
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
  description: "Initiates on-chain USDC settlement for a purchase order via TitheRouter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    txHash: reqStr(),
    settledAmountUsdc: reqDbl(),
    titheRoutedUsdc: reqDbl(),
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
  description: "Records the constitutional 10% Public-Fund tithe split for a settlement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titheRate: reqDbl(),
    allocatedUsdc: reqDbl(),
    allocationTimestamp: reqTs(),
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
  description: "Syncs a PDS record to IPFS and updates its revision version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    recordUri: reqStr(),
    revisionVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
