export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-2011-usa-acc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-20-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.accbasicchemicalsrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc2011UsaAc" as const;
export const ONTOLOGY_DISPLAY_NAME = "ACC Basic Chemicals Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the American Chemistry Council (ACC) industry rule and policy-statement catalog aligned to ISIC 2011 (manufacture of basic chemicals), governing regulatory transparency and compliance-cos" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/acc-basic-chemicals-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRuleStatement": "entityId",
  "MemberOrganization": "entityId",
  "ComplianceObligation": "entityId",
  "IsicClassification": "entityId",
  "AuditLedgerEntry": "entityId",
  "PolicyStatementFamily": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-industry-rule": {
    "objectType": "IndustryRuleStatement",
    "primaryKey": "entityId"
  },
  "assign-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "update-obligation-status": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "grant-obligation-waiver": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "register-member-organization": {
    "objectType": "MemberOrganization",
    "primaryKey": "entityId"
  },
  "classify-rule-by-isic": {
    "objectType": "IndustryRuleStatement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
