FlowMaster – Distributed Task Orchestrator
Overview

FlowMaster is a distributed workflow orchestration system built using the Saga Pattern. It coordinates multiple microservices to execute complex workflows using event-driven communication via Apache Kafka.

In modern enterprise systems, workflows often span multiple independent services. Instead of relying on a single distributed transaction, the Saga Pattern ensures that each step in a workflow completes successfully or compensates (rolls back) previously completed steps when failures occur.

Example workflow implemented in this project:

Verification → Payment → Notification


If a step fails (for example, payment failure), the orchestrator triggers compensation logic to undo previous steps and maintain consistency.

System Architecture

The system is composed of multiple microservices communicating through Apache Kafka topics.

Microservices
Service	Responsibility
Orchestrator Service	Coordinates workflow execution
Verification Service	Performs identity verification
Payment Service	Simulates payment or credit check
Notification Service	Sends workflow completion notifications

Infrastructure
Component	Purpose
Apache Kafka	Event streaming and service communication
PostgreSQL	Workflow state storage
Docker	Containerized infrastructure
Node.js + Express	Microservices framework

Architecture Diagram

Client
  |
  v
POST /workflows
  |
  v
Orchestrator Service
  |
  v
Kafka Topic: workflow-started
  |
  v
Verification Service
  |
  v
Kafka Topic: payment-requested
  |
  v
Payment Service
  |
  +------------- SUCCESS -------------+
  |                                   |
  v                                   v
Kafka Topic: notification-requested   Kafka Topic: payment-failed
  |                                   |
  v                                   v
Notification Service                  Orchestrator
                                          |
                                          v
                                Kafka Topic: verification-rollback
                                          |
                                          v
                                 Verification Service
                                 (Undo verification)


Workflow Execution  
Normal Workflow  

Client Request
      ↓
Orchestrator starts workflow
      ↓
Verification Service verifies user
      ↓
Payment Service processes payment
      ↓
Notification Service sends confirmation


Execution Steps

Client sends POST /workflows request.

Orchestrator stores workflow state in PostgreSQL.

Orchestrator publishes workflow-started event to Kafka.

Verification Service consumes event and performs verification.

Verification Service publishes payment-requested.

Payment Service processes payment.

If successful, Payment Service publishes notification-requested.

Notification Service sends final notification.

Saga Compensation (Failure Handling)

In distributed systems, failures can occur in later stages of a workflow. The Saga Pattern ensures previously completed steps are compensated



Failure Scenario
Workflow Started
      ↓
Verification Completed
      ↓
Payment Failed
      ↓
Orchestrator detects failure
      ↓
verification-rollback event published
      ↓
Verification Service performs rollback




Compensation Logic

Payment Service detects payment failure.
Payment Service publishes payment-failed.
Orchestrator listens to payment-failed.
Orchestrator publishes verification-rollback.
Verification Service receives rollback event and undoes verification.
This ensures system consistency without requiring distributed transactions.

Workflow Definition Using YAML

Workflow steps are defined using a YAML configuration file so that workflows can be modified without changing application code.

Example workflow.yaml:
steps:
  - verification
  - payment
  - notification
The Orchestrator reads this file at startup and loads workflow steps dynamically.  

API Endpoints
Start Workflow

Endpoint:
POST /workflows

Example Request:
POST http://localhost:3000/workflows
{
  "message": "Workflow started",
  "workflowId": "12345"
}


Get Workflow Status
Endpoint:
GET /workflows/:id

Example Request
GET http://localhost:3000/workflows/12345
{
  "id": "12345",
  "status": "started"
}

Project Structure:
FlowMaster_Project
│
├── orchestrator-service
│   ├── index.js
│   ├── kafka.js
│   ├── workflowController.js
│   ├── workflowLoader.js
│   └── workflow.yaml
│
├── verification-service
│   └── index.js
│
├── payment-service
│   └── index.js
│
├── notification-service
│   └── index.js
│
├── docker-compose.yml
└── README.md


-----Running the Project------

Start Infrastructure
Start Kafka and PostgreSQL containers:
>docker-compose up -d

Start Microservices
Orchestrator Service
cd orchestrator-service
>node index.js

Verification Service
cd verification-service
>node index.js

Payment Service
cd payment-service
>node index.js

Notification Service
cd notification-service
>node index.js

Technologies Used :
Node.js
Express
Apache Kafka
PostgreSQL
Docker
YAML configuration
Saga Pattern (Distributed Transactions)

Key Features

Event-driven microservices architecture
Kafka-based service communication
Saga orchestration with compensation
Failure simulation and rollback
Workflow persistence in PostgreSQL
YAML-based workflow configuration
REST APIs for workflow management"# Flowmaster_-Vaishnavi_almale-" 
"# Flowmaster_-Vaishnavi_almale-" 
