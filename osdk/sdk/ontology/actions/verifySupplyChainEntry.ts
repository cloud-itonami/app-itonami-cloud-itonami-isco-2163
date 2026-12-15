import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySupplyChainEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditRequired: {
      displayName: 'AuditRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    originCountry: {
      displayName: 'OriginCountry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transparencyScore: {
      displayName: 'TransparencyScore';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Robot-initiated action to re-verify a supply-chain transparency record and update the transparency score.
   */
  export interface Params {
    readonly auditRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originCountry: ActionParam.PrimitiveType<'string'>;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly transparencyScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot-initiated action to re-verify a supply-chain transparency record and update the transparency score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySupplyChainEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySupplyChainEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot-initiated action to re-verify a supply-chain transparency record and update the transparency score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [auditRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originCountry
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"double">} transparencyScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifySupplyChainEntry extends ActionDefinition<verifySupplyChainEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySupplyChainEntry';
    description: 'Robot-initiated action to re-verify a supply-chain transparency record and update the transparency score.';
    displayName: 'Verify Supply Chain Entry';
    modifiedEntities: {
      SupplyChainTransparencyEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySupplyChainEntry.ParamsDefinition;
    rid: 'ri.action.verify-supply-chain-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-supply-chain-entry';

    signatures: verifySupplyChainEntry.Signatures;
  };
  apiName: 'verifySupplyChainEntry';
  type: 'action';
  unsanitizedApiName: 'verify-supply-chain-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySupplyChainEntry: verifySupplyChainEntry = {
  apiName: 'verifySupplyChainEntry',
  type: 'action',
  unsanitizedApiName: 'verify-supply-chain-entry',
  osdkMetadata: $osdkMetadata,
};
