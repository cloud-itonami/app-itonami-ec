import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateTithe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedAmountUsdc: {
      displayName: 'AllocatedAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    allocatedAt: {
      displayName: 'AllocatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    allocationPercent: {
      displayName: 'AllocationPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceSettlementId: {
      displayName: 'SourceSettlementId';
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
   * Computes and records the constitutional 10% Public-Fund tithe split from a SettlementRecord according to current TitheRouter policy.
   */
  export interface Params {
    readonly allocatedAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly allocatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly allocationPercent: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceSettlementId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes and records the constitutional 10% Public-Fund tithe split from a SettlementRecord according to current TitheRouter policy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateTithe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateTithe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes and records the constitutional 10% Public-Fund tithe split from a SettlementRecord according to current TitheRouter policy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocatedAmountUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocatedAt]
 * @param {ActionParam.PrimitiveType<"double">} allocationPercent
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [policyVersion]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceSettlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateTithe extends ActionDefinition<allocateTithe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateTithe';
    description: 'Computes and records the constitutional 10% Public-Fund tithe split from a SettlementRecord according to current TitheRouter policy.';
    displayName: 'Allocate Tithe';
    modifiedEntities: {
      TitheAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateTithe.ParamsDefinition;
    rid: 'ri.action.allocate-tithe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-tithe';

    signatures: allocateTithe.Signatures;
  };
  apiName: 'allocateTithe';
  type: 'action';
  unsanitizedApiName: 'allocate-tithe';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateTithe: allocateTithe = {
  apiName: 'allocateTithe',
  type: 'action',
  unsanitizedApiName: 'allocate-tithe',
  osdkMetadata: $osdkMetadata,
};
