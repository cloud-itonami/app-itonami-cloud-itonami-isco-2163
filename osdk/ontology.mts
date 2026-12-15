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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2163 under ADR-2608130100 and ADR-0093.",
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

export const objDesignConcept = defineObject({
  apiName: "DesignConcept",
  displayName: "Design Concept",
  pluralDisplayName: "Design Concepts",
  description: "A robot-prepared design concept for a garment or product, including aesthetic direction, silhouette, and inspiration references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptTitle: str(),
    seasonYear: str(),
    silhouetteType: str(),
    robotConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSpecification = defineObject({
  apiName: "MaterialSpecification",
  displayName: "Material & Pattern Specification",
  pluralDisplayName: "Material & Pattern Specifications",
  description: "Fabric, trim, and pattern-cutting specifications prepared by the design-support robot for a given design concept.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fabricComposition: str(),
    patternPieceCount: int(),
    sustainableRating: dbl(),
    circularityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyComplianceAssessment = defineObject({
  apiName: "SafetyComplianceAssessment",
  displayName: "Safety Compliance Assessment",
  pluralDisplayName: "Safety Compliance Assessments",
  description: "Robot-generated safety and regulatory compliance assessment for a design concept, covering chemical safety, child safety, and labeling requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulatoryFramework: str(),
    complianceStatus: str(),
    openFindings: int(),
    requiresCertification: bool(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionSignOff = defineObject({
  apiName: "ProductionSignOff",
  displayName: "Production Sign-Off",
  pluralDisplayName: "Production Sign-Offs",
  description: "A licensed designer's exclusive production authorization record; cannot be created or modified by the robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    designerLicenseId: str(),
    signOffDecision: str(),
    productionVolume: int(),
    governorApproval: bool(),
    signedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCraftPreservationRecord = defineObject({
  apiName: "CraftPreservationRecord",
  displayName: "Craft Preservation Record",
  pluralDisplayName: "Craft Preservation Records",
  description: "Documentation of traditional craft techniques preserved or integrated into a design concept, supporting circular economy and supply-chain transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    techniqueName: str(),
    originRegion: str(),
    practitionerCount: int(),
    riskLevel: str(),
    documentedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainTransparencyEntry = defineObject({
  apiName: "SupplyChainTransparencyEntry",
  displayName: "Supply Chain Transparency Entry",
  pluralDisplayName: "Supply Chain Transparency Entrys",
  description: "A traceability record linking a material or component to its supply-chain origin, supporting circular-economy and ethical-sourcing goals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    originCountry: str(),
    transparencyScore: dbl(),
    auditRequired: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkConceptHasSpecification = defineLink({
  apiName: "conceptHasSpecification",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "specifications",
      displayName: "specifications",
      pluralDisplayName: "specifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSpecification,
    metadata: {
      apiName: "parentConcept",
      displayName: "parentConcept",
      pluralDisplayName: "parentConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConceptHasComplianceAssessment = defineLink({
  apiName: "conceptHasComplianceAssessment",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "complianceAssessments",
      displayName: "complianceAssessments",
      pluralDisplayName: "complianceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyComplianceAssessment,
    metadata: {
      apiName: "parentConcept",
      displayName: "parentConcept",
      pluralDisplayName: "parentConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConceptRequiresSignOff = defineLink({
  apiName: "conceptRequiresSignOff",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "signOffs",
      displayName: "signOffs",
      pluralDisplayName: "signOffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionSignOff,
    metadata: {
      apiName: "parentConcept",
      displayName: "parentConcept",
      pluralDisplayName: "parentConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecificationReferencesCraft = defineLink({
  apiName: "specificationReferencesCraft",
  one: {
    object: objMaterialSpecification,
    metadata: {
      apiName: "craftReferences",
      displayName: "craftReferences",
      pluralDisplayName: "craftReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraftPreservationRecord,
    metadata: {
      apiName: "parentSpecification",
      displayName: "parentSpecification",
      pluralDisplayName: "parentSpecification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecificationHasSupplyChainEntry = defineLink({
  apiName: "specificationHasSupplyChainEntry",
  one: {
    object: objMaterialSpecification,
    metadata: {
      apiName: "supplyChainEntries",
      displayName: "supplyChainEntries",
      pluralDisplayName: "supplyChainEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChainTransparencyEntry,
    metadata: {
      apiName: "parentSpecification",
      displayName: "parentSpecification",
      pluralDisplayName: "parentSpecification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateDesignConcept = defineCreateObjectAction({
  objectType: objDesignConcept,
  apiName: "generate-design-concept",
  displayName: "Generate Design Concept",
  description: "Robot-initiated action to produce a new design concept based on brief parameters, season, and inspiration inputs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptTitle: reqStr(),
    seasonYear: reqStr(),
    silhouetteType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMaterialSpecification = defineCreateObjectAction({
  objectType: objMaterialSpecification,
  apiName: "update-material-specification",
  displayName: "Update Material Specification",
  description: "Robot-initiated action to revise fabric composition, pattern pieces, or sustainability metrics on an existing specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fabricComposition: reqStr(),
    patternPieceCount: reqInt(),
    sustainableRating: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSafetyComplianceCheck = defineCreateObjectAction({
  objectType: objSafetyComplianceAssessment,
  apiName: "run-safety-compliance-check",
  displayName: "Run Safety Compliance Check",
  description: "Robot-initiated action to evaluate a design concept against regulatory frameworks and produce a compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulatoryFramework: reqStr(),
    complianceStatus: reqStr(),
    openFindings: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProductionSignOff = defineCreateObjectAction({
  objectType: objProductionSignOff,
  apiName: "record-production-sign-off",
  displayName: "Record Production Sign-Off",
  description: "Designer-only action to record a production authorization decision; blocked if governor approval is absent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    designerLicenseId: reqStr(),
    signOffDecision: reqStr(),
    productionVolume: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDocumentCraftTechnique = defineCreateObjectAction({
  objectType: objCraftPreservationRecord,
  apiName: "document-craft-technique",
  displayName: "Document Craft Technique",
  description: "Robot-assisted action to capture and archive a traditional craft technique with origin and risk metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    techniqueName: reqStr(),
    originRegion: reqStr(),
    practitionerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySupplyChainEntry = defineCreateObjectAction({
  objectType: objSupplyChainTransparencyEntry,
  apiName: "verify-supply-chain-entry",
  displayName: "Verify Supply Chain Entry",
  description: "Robot-initiated action to re-verify a supply-chain transparency record and update the transparency score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    originCountry: reqStr(),
    transparencyScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
