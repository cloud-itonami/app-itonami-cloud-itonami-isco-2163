import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateDesignConcept {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conceptTitle: {
      displayName: 'ConceptTitle';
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
    robotConfidence: {
      displayName: 'RobotConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    seasonYear: {
      displayName: 'SeasonYear';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    silhouetteType: {
      displayName: 'SilhouetteType';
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
   * Robot-initiated action to produce a new design concept based on brief parameters, season, and inspiration inputs.
   */
  export interface Params {
    readonly conceptTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly seasonYear: ActionParam.PrimitiveType<'string'>;

    readonly silhouetteType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot-initiated action to produce a new design concept based on brief parameters, season, and inspiration inputs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateDesignConcept.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateDesignConcept.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot-initiated action to produce a new design concept based on brief parameters, season, and inspiration inputs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conceptTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [robotConfidence]
 * @param {ActionParam.PrimitiveType<"string">} seasonYear
 * @param {ActionParam.PrimitiveType<"string">} silhouetteType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateDesignConcept extends ActionDefinition<generateDesignConcept.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateDesignConcept';
    description: 'Robot-initiated action to produce a new design concept based on brief parameters, season, and inspiration inputs.';
    displayName: 'Generate Design Concept';
    modifiedEntities: {
      DesignConcept: {
        created: true;
        modified: false;
      };
    };
    parameters: generateDesignConcept.ParamsDefinition;
    rid: 'ri.action.generate-design-concept';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-design-concept';

    signatures: generateDesignConcept.Signatures;
  };
  apiName: 'generateDesignConcept';
  type: 'action';
  unsanitizedApiName: 'generate-design-concept';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateDesignConcept: generateDesignConcept = {
  apiName: 'generateDesignConcept',
  type: 'action',
  unsanitizedApiName: 'generate-design-concept',
  osdkMetadata: $osdkMetadata,
};
