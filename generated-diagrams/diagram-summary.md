# AWS Architecture Diagrams - Customer Information Management System

## Generated Diagrams

### 1. System Architecture Diagram
**File:** `cms-architecture.png`
**Description:** High-level AWS architecture showing the three-tier system design

**Components:**
- **User:** Customer interacting with the system
- **Frontend Layer:** React.js application for user interface
- **API Layer:** AWS API Gateway for REST API endpoints
- **Compute Layer:** AWS Lambda functions handling CRUD operations
- **Data Layer:** Amazon DynamoDB for customer data storage
- **Security:** IAM roles for Lambda execution permissions

### 2. Customer Creation Flow Diagram
**File:** `cms-sequence-flow.png`
**Description:** Detailed sequence diagram showing the customer registration process

**Flow Steps:**
1. User fills registration form in React app
2. Frontend validates input data
3. POST request sent to API Gateway
4. API Gateway invokes Lambda function
5. Lambda performs PutItem operation on DynamoDB
6. DynamoDB returns success response
7. Lambda returns customer data to API Gateway
8. API Gateway responds with customer created confirmation
9. Frontend displays success message to user

## Architecture Highlights

### Technology Stack
- **Frontend:** React.js with local development server
- **API:** AWS API Gateway (REST API)
- **Compute:** AWS Lambda (Node.js runtime)
- **Database:** Amazon DynamoDB (NoSQL)
- **Security:** AWS IAM roles and policies

### Key Features
- **Serverless Architecture:** No server management required
- **Scalable:** Auto-scaling Lambda functions and DynamoDB
- **Secure:** IAM-based access control and HTTPS enforcement
- **Cost-Effective:** Pay-per-use pricing model
- **High Availability:** AWS managed services with built-in redundancy

### API Endpoints
- `GET /customers` - Retrieve all customers
- `GET /customers/{id}` - Retrieve specific customer
- `POST /customers` - Create new customer
- `PUT /customers/{id}` - Update existing customer
- `DELETE /customers/{id}` - Delete customer

### Database Schema
**Table:** Customers
**Primary Key:** customerId (UUID)
**Attributes:** name, email, phone, address (object), registrationDate, lastModified

## Deployment Strategy
- AWS CDK for infrastructure as code
- Local React development environment
- Environment-specific configuration
- Simple deployment without CI/CD pipeline

## Generated Files Location
All diagrams are stored in: `/home/pandson/echo-architect-artifacts/ss-CMS-20251115-211349/generated-diagrams/generated-diagrams/`
