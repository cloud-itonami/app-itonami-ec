import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settledAmountUsdc: {
      displayName: 'SettledAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settlementTimestamp: {
      displayName: 'SettlementTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    titheRoutedUsdc: {
      displayName: 'TitheRoutedUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    txHash: {
      displayName: 'TxHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiates on-chain USDC settlement for a purchase order via TitheRouter.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settledAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly settlementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly titheRoutedUsdc: ActionParam.PrimitiveType<'double'>;

    readonly txHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates on-chain USDC settlement for a purchase order via TitheRouter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates on-chain USDC settlement for a purchase order via TitheRouter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"double">} settledAmountUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [settlementTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} titheRoutedUsdc
 * @param {ActionParam.PrimitiveType<"string">} txHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleOrder extends ActionDefinition<settleOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleOrder';
    description: 'Initiates on-chain USDC settlement for a purchase order via TitheRouter.';
    displayName: 'Settle Order';
    modifiedEntities: {
      SettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: settleOrder.ParamsDefinition;
    rid: 'ri.action.settle-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-order';

    signatures: settleOrder.Signatures;
  };
  apiName: 'settleOrder';
  type: 'action';
  unsanitizedApiName: 'settle-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleOrder: settleOrder = {
  apiName: 'settleOrder',
  type: 'action',
  unsanitizedApiName: 'settle-order',
  osdkMetadata: $osdkMetadata,
};
