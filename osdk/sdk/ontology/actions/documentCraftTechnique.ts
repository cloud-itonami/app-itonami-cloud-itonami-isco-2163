import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace documentCraftTechnique {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentedAt: {
      displayName: 'DocumentedAt';
      multiplicity: false;
      nullable: true;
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
    originRegion: {
      displayName: 'OriginRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    practitionerCount: {
      displayName: 'PractitionerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    techniqueName: {
      displayName: 'TechniqueName';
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
   * Robot-assisted action to capture and archive a traditional craft technique with origin and risk metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originRegion: ActionParam.PrimitiveType<'string'>;

    readonly practitionerCount: ActionParam.PrimitiveType<'integer'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly techniqueName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot-assisted action to capture and archive a traditional craft technique with origin and risk metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: documentCraftTechnique.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<documentCraftTechnique.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot-assisted action to capture and archive a traditional craft technique with origin and risk metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [documentedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originRegion
 * @param {ActionParam.PrimitiveType<"integer">} practitionerCount
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"string">} techniqueName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface documentCraftTechnique extends ActionDefinition<documentCraftTechnique.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'documentCraftTechnique';
    description: 'Robot-assisted action to capture and archive a traditional craft technique with origin and risk metadata.';
    displayName: 'Document Craft Technique';
    modifiedEntities: {
      CraftPreservationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: documentCraftTechnique.ParamsDefinition;
    rid: 'ri.action.document-craft-technique';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'document-craft-technique';

    signatures: documentCraftTechnique.Signatures;
  };
  apiName: 'documentCraftTechnique';
  type: 'action';
  unsanitizedApiName: 'document-craft-technique';
  osdkMetadata: typeof $osdkMetadata;
}

export const documentCraftTechnique: documentCraftTechnique = {
  apiName: 'documentCraftTechnique',
  type: 'action',
  unsanitizedApiName: 'document-craft-technique',
  osdkMetadata: $osdkMetadata,
};
