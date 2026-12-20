# Backend & Database Documentation — Conditional Status (`INACTIVE`)
**Document Owner:** Lead Architect  
**Governance Rule:** Documentation Rule 8 & `ADR-006` (`contracts/project-config.json -> featureFlags.backendEnabled: false`)

---

## 1. Current Status: NOT ACTIVATED
Per Documentation Rule 8 ("Backend and database documentation is conditional. Create it only when the project requires backend functionality") and Global Rule 6 ("No unnecessary complexity"), **this project is a pure static CDN-hosted 3D web application in v1.0**.

No backend server, relational/NoSQL database, authentication service, or dynamic API exists in v1.0. Agents MUST NOT scaffold servers, mock databases, or add backend dependencies.

---

## 2. Activation Trigger Conditions
Activate this department ONLY if the Human Lead approves a new ADR in `docs/00_PROJECT_CORE/DECISIONS.md` requiring one or more of the following in a future release (`v2.0+`):
- Real-estate inquiry / booking lead capture persisted to a database or CRM.
- User accounts saving custom interior material configurations or bookmarks.
- Headless CMS dynamically publishing multi-property 3D villa catalogs.

## 3. Files to Scaffold Upon Activation
If `backendEnabled` is flipped to `true` via approved ADR, scaffold strictly these 3 consolidated documents + OpenAPI contract:
1. `docs/09_BACKEND_AND_DATABASE/BACKEND_AND_API_SPEC.md` (+ `contracts/openapi.yaml`)
2. `docs/09_BACKEND_AND_DATABASE/DATA_MODELS_AND_SCHEMA.md` (with Mermaid ERD)
3. `docs/09_BACKEND_AND_DATABASE/SECURITY_AND_PRIVACY.md`
