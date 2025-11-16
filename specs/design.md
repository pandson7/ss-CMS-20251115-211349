# Design Document

## System Architecture

### Overview
The Customer Information Management System follows a three-tier architecture with a React frontend, Node.js backend API, and DynamoDB database. The system is deployed on AWS using CDK for infrastructure as code.

### Architecture Components

#### Frontend Layer
- **Technology**: React.js with local development server
- **Responsibilities**: User interface, form validation, API communication
- **Hosting**: Local development environment (no CloudFront)

#### Backend Layer
- **Technology**: Node.js with Express.js framework
- **Runtime**: AWS Lambda with Node.js runtime
- **Responsibilities**: API endpoints, business logic, data validation
- **API Gateway**: AWS API Gateway for REST API exposure

#### Data Layer
- **Technology**: Amazon DynamoDB
- **Table Design**: Single table with customer records
- **Primary Key**: Customer ID (auto-generated UUID)

### Database Schema

#### Customer Table (DynamoDB)
```
Table Name: Customers
Primary Key: customerId (String)
Attributes:
- customerId: String (UUID)
- name: String
- email: String
- phone: String
- address: Object
  - street: String
  - city: String
  - state: String
  - zipCode: String
- registrationDate: String (ISO timestamp)
- lastModified: String (ISO timestamp)
```

### API Design

#### REST Endpoints
```
GET /customers - Retrieve all customers
GET /customers/{id} - Retrieve specific customer
POST /customers - Create new customer
PUT /customers/{id} - Update existing customer
DELETE /customers/{id} - Delete customer
```

#### Request/Response Format
```json
Customer Object:
{
  "customerId": "uuid",
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "zipCode": "string"
  },
  "registrationDate": "ISO timestamp",
  "lastModified": "ISO timestamp"
}
```

### Sequence Diagrams

#### Customer Creation Flow
```
User -> Frontend: Fill registration form
Frontend -> Frontend: Validate input
Frontend -> API Gateway: POST /customers
API Gateway -> Lambda: Forward request
Lambda -> DynamoDB: PutItem
DynamoDB -> Lambda: Success response
Lambda -> API Gateway: Return customer data
API Gateway -> Frontend: Customer created
Frontend -> User: Display success message
```

#### Customer Retrieval Flow
```
User -> Frontend: Request customer list
Frontend -> API Gateway: GET /customers
API Gateway -> Lambda: Forward request
Lambda -> DynamoDB: Scan table
DynamoDB -> Lambda: Return customer list
Lambda -> API Gateway: Return formatted data
API Gateway -> Frontend: Customer list
Frontend -> User: Display customer table
```

### Security Considerations
- Input validation on both frontend and backend
- DynamoDB encryption at rest
- API Gateway throttling and rate limiting
- HTTPS enforcement for all communications

### Infrastructure Components

#### AWS CDK Stack
- API Gateway REST API
- Lambda functions for CRUD operations
- DynamoDB table with encryption
- IAM roles and policies for Lambda execution

#### Local Development
- React development server (npm start)
- Local testing environment for frontend
- AWS services accessed via deployed endpoints

### Error Handling
- Frontend: User-friendly error messages and form validation
- Backend: Structured error responses with appropriate HTTP status codes
- Database: Retry logic for transient failures

### Performance Considerations
- DynamoDB on-demand billing for variable workloads
- Lambda cold start optimization
- Frontend pagination for large customer lists
- Efficient DynamoDB query patterns

### Deployment Strategy
- CDK deployment for AWS infrastructure
- Local React development server
- Environment-specific configuration
- Simple deployment without CI/CD pipeline
