import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductListing } from './ProductListing.js';
import type { SettlementRecord } from './SettlementRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PurchaseOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSettled'
    | 'netSettlementUsdc'
    | 'orderTimestamp'
    | 'orderTotalUsdc'
    | 'titheAmountUsdc'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly settlementRecords: SettlementRecord.ObjectSet;
    readonly sourceListing: $SingleLinkAccessor<ProductListing>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSettled'
     */
    readonly isSettled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetSettlementUsdc'
     */
    readonly netSettlementUsdc: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderTimestamp'
     */
    readonly orderTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderTotalUsdc'
     */
    readonly orderTotalUsdc: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TitheAmountUsdc'
     */
    readonly titheAmountUsdc: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PurchaseOrder, PurchaseOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PurchaseOrder.Props = keyof PurchaseOrder.Props,
  > = $Osdk.Instance<PurchaseOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PurchaseOrder.Props = keyof PurchaseOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PurchaseOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PurchaseOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PurchaseOrder.ObjectSet;
    props: PurchaseOrder.Props;
    linksType: PurchaseOrder.Links;
    strictProps: PurchaseOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PurchaseOrder';
    description: 'An order record created when a buyer purchases products from the storefront catalog.';
    displayName: 'Purchase Order';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      settlementRecords: $ObjectMetadata.Link<SettlementRecord, true>;
      sourceListing: $ObjectMetadata.Link<ProductListing, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSettled'
       */
      isSettled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetSettlementUsdc'
       */
      netSettlementUsdc: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderTimestamp'
       */
      orderTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderTotalUsdc'
       */
      orderTotalUsdc: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitheAmountUsdc'
       */
      titheAmountUsdc: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PurchaseOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PurchaseOrder = {
  type: 'object',
  apiName: 'PurchaseOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PurchaseOrder',
  },
} satisfies PurchaseOrder & { internalDoNotUseMetadata: { rid: string } } as PurchaseOrder;
