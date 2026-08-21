# Supplier Evidence Lineage Governance Platform
## The Problem
Evidence is often transformed or reviewed by several systems, and teams cannot explain which source record and operation produced a final evidence artifact.
## The Solution
This service records parent linked lineage nodes for evidence operations and reconstructs an ordered trace from the original event to a derived record.
## Live Demo and Tech Stack
Run the Node.js and Express service locally and check `http://localhost:39000/health`. The stack uses Node.js, Express, Vitest, and GitHub Actions.
## Local Setup and Run Instructions
```bash
npm install
npm test
npm start
curl http://localhost:39000/health
```
## System Documentation
### System Architecture Diagram
```mermaid
flowchart LR
  Operator --> API[Express API]
  API --> Lineage[Lineage domain]
  Lineage --> Graph[Lineage node graph]
```
### Entity Relationship Diagram
```mermaid
erDiagram
  EVIDENCE ||--o{ LINEAGE_NODE : evolves
  LINEAGE_NODE ||--o| LINEAGE_NODE : parent
  LINEAGE_NODE { string id string evidenceId string parentId string operation string actor }
```
### Data Flow Diagram
```mermaid
flowchart TD
  Source[Source evidence] --> Node[Record lineage node]
  Node --> Derive[Create derived node]
  Derive --> Trace[Trace parent path]
```
### Use Case Diagram
```mermaid
flowchart LR
  Operator --> Record[Record lineage operation]
  Auditor --> Trace[Trace evidence history]
```
### Sequence Diagram
```mermaid
sequenceDiagram
  participant O as Operator
  participant API as API
  participant L as Lineage domain
  O->>API: POST lineage node
  API->>L: validate parent and record
  L-->>API: lineage node
  API-->>O: 201 Created
```
## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.

