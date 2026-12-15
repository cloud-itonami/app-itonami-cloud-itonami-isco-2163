export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2163" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-216-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.productgarmentdesignpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2163" as const;
export const ONTOLOGY_DISPLAY_NAME = "Product & Garment Design Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 2163 (Product and Garment Designers) covering design concepts, material specifications, safety compliance, and governor-gated production decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/product-garment-design-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignConcept": "entityId",
  "MaterialSpecification": "entityId",
  "SafetyComplianceAssessment": "entityId",
  "ProductionSignOff": "entityId",
  "CraftPreservationRecord": "entityId",
  "SupplyChainTransparencyEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-design-concept": {
    "objectType": "DesignConcept",
    "primaryKey": "entityId"
  },
  "update-material-specification": {
    "objectType": "MaterialSpecification",
    "primaryKey": "entityId"
  },
  "run-safety-compliance-check": {
    "objectType": "SafetyComplianceAssessment",
    "primaryKey": "entityId"
  },
  "record-production-sign-off": {
    "objectType": "ProductionSignOff",
    "primaryKey": "entityId"
  },
  "document-craft-technique": {
    "objectType": "CraftPreservationRecord",
    "primaryKey": "entityId"
  },
  "verify-supply-chain-entry": {
    "objectType": "SupplyChainTransparencyEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
