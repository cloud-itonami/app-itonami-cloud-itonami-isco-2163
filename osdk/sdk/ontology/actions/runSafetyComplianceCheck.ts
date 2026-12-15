import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSafetyComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: false;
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
    openFindings: {
      displayName: 'OpenFindings';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    regulatoryFramework: {
      displayName: 'RegulatoryFramework';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresCertification: {
      displayName: 'RequiresCertification';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Robot-initiated action to evaluate a design concept against regulatory frameworks and produce a compliance status.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openFindings: ActionParam.PrimitiveType<'integer'>;

    readonly regulatoryFramework: ActionParam.PrimitiveType<'string'>;

    readonly requiresCertification?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot-initiated action to evaluate a design concept against regulatory frameworks and produce a compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSafetyComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSafetyComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot-initiated action to evaluate a design concept against regulatory frameworks and produce a compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} openFindings
 * @param {ActionParam.PrimitiveType<"string">} regulatoryFramework
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresCertification]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSafetyComplianceCheck extends ActionDefinition<runSafetyComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSafetyComplianceCheck';
    description: 'Robot-initiated action to evaluate a design concept against regulatory frameworks and produce a compliance status.';
    displayName: 'Run Safety Compliance Check';
    modifiedEntities: {
      SafetyComplianceAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: runSafetyComplianceCheck.ParamsDefinition;
    rid: 'ri.action.run-safety-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-safety-compliance-check';

    signatures: runSafetyComplianceCheck.Signatures;
  };
  apiName: 'runSafetyComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'run-safety-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSafetyComplianceCheck: runSafetyComplianceCheck = {
  apiName: 'runSafetyComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'run-safety-compliance-check',
  osdkMetadata: $osdkMetadata,
};
