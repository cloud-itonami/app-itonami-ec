import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buyerDid: {
      displayName: 'BuyerDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderDid: {
      displayName: 'OrderDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settlementStatus: {
      displayName: 'SettlementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAmountUsdc: {
      displayName: 'TotalAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new PurchaseOrder against active ProductListings, recording the buyer DID and computing total USDC amount.
   */
  export interface Params {
    readonly buyerDid: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderDid: ActionParam.PrimitiveType<'string'>;

    readonly placedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settlementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new PurchaseOrder against active ProductListings, recording the buyer DID and computing total USDC amount.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new PurchaseOrder against active ProductListings, recording the buyer DID and computing total USDC amount.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buyerDid
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} orderDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [placedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [settlementStatus]
 * @param {ActionParam.PrimitiveType<"double">} totalAmountUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeOrder extends ActionDefinition<placeOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeOrder';
    description: 'Creates a new PurchaseOrder against active ProductListings, recording the buyer DID and computing total USDC amount.';
    displayName: 'Place Order';
    modifiedEntities: {
      PurchaseOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeOrder.ParamsDefinition;
    rid: 'ri.action.place-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-order';

    signatures: placeOrder.Signatures;
  };
  apiName: 'placeOrder';
  type: 'action';
  unsanitizedApiName: 'place-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeOrder: placeOrder = {
  apiName: 'placeOrder',
  type: 'action',
  unsanitizedApiName: 'place-order',
  osdkMetadata: $osdkMetadata,
};
