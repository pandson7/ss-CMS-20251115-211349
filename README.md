# Customer Information Management System

A full-stack customer management application built with AWS CDK, Lambda, DynamoDB, API Gateway, and React.

## 🏗️ Architecture

This system implements a serverless architecture using AWS services:

- **Frontend**: React with TypeScript
- **API**: AWS API Gateway (REST API)
- **Compute**: AWS Lambda functions (Node.js 22.x)
- **Database**: Amazon DynamoDB with auto-scaling
- **Infrastructure**: AWS CDK for Infrastructure as Code

## 🚀 Features

### Customer Management
- ✅ Create new customers with validation
- ✅ View all customers in a responsive table
- ✅ View detailed customer information
- ✅ Update customer information
- ✅ Delete customers with confirmation
- ✅ Real-time data synchronization

### Data Validation
- ✅ Email format validation
- ✅ Required field validation
- ✅ Client-side and server-side validation
- ✅ Error handling and user feedback

### User Experience
- ✅ Responsive design for all screen sizes
- ✅ Loading states for all operations
- ✅ Success and error notifications
- ✅ Intuitive navigation and forms

## 📋 Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate permissions
- AWS CDK CLI installed (`npm install -g aws-cdk`)

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ss-CMS-20251115-211349
```

### 2. Backend Setup (AWS CDK)
```bash
cd backend
npm install
npm run build
cdk bootstrap  # First time only
cdk deploy
```

### 3. Frontend Setup (React)
```bash
cd ../frontend
npm install
npm start
```

The frontend will be available at `http://localhost:3000`

## 🔧 Configuration

### Environment Variables
The frontend automatically connects to the deployed API Gateway endpoint. No additional configuration is required.

### AWS Resources
The CDK deployment creates:
- DynamoDB table: `Customers20251115211349`
- API Gateway: Regional REST API
- Lambda functions: 4 functions for CRUD operations
- IAM roles: Least privilege access for Lambda functions

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/customers` | Create a new customer |
| GET | `/customers` | Get all customers |
| GET | `/customers/{id}` | Get customer by ID |
| PUT | `/customers/{id}` | Update customer |
| DELETE | `/customers/{id}` | Delete customer |

### Customer Data Schema
```json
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

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
1. Start the frontend application
2. Test customer creation with the registration form
3. Verify customer list displays correctly
4. Test customer details, editing, and deletion
5. Verify validation and error handling

## 📁 Project Structure

```
ss-CMS-20251115-211349/
├── backend/                 # AWS CDK Backend
│   ├── lib/
│   │   └── backend-stack.ts # CDK stack definition
│   ├── bin/
│   │   └── backend.ts       # CDK app entry point
│   ├── test/                # Backend tests
│   └── package.json
├── frontend/                # React Frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   └── App.tsx          # Main app component
│   ├── public/
│   └── package.json
├── generated-diagrams/      # Architecture diagrams
├── specs/                   # Project specifications
├── pricing/                 # Cost analysis
└── README.md
```

## 💰 Cost Estimation

Based on moderate usage (1000 requests/month):
- **DynamoDB**: ~$1.25/month
- **Lambda**: ~$0.20/month
- **API Gateway**: ~$3.50/month
- **Total**: ~$5/month

See `pricing/cms_pricing_analysis.md` for detailed cost breakdown.

## 🔒 Security Features

- CORS configuration for secure cross-origin requests
- Input validation and sanitization
- IAM roles with least privilege access
- DynamoDB encryption at rest
- API Gateway throttling and monitoring

## 🚀 Deployment

### Production Deployment
1. Deploy the backend stack:
   ```bash
   cd backend
   cdk deploy --profile production
   ```

2. Build and deploy the frontend:
   ```bash
   cd frontend
   npm run build
   # Deploy build/ directory to your hosting service
   ```

### Environment Management
- Use CDK contexts for different environments
- Configure separate stacks for dev/staging/production
- Use AWS Parameter Store for environment-specific configuration

## 📈 Monitoring & Observability

The system includes:
- CloudWatch logs for all Lambda functions
- API Gateway access logs and metrics
- DynamoDB metrics and alarms
- Error tracking and alerting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section below
2. Review the project documentation
3. Create an issue in the repository

## 🔧 Troubleshooting

### Common Issues

**CORS Errors**
- Ensure the API Gateway CORS is properly configured
- Check that the frontend is making requests to the correct API endpoint

**Lambda Function Errors**
- Check CloudWatch logs for detailed error messages
- Verify IAM permissions for DynamoDB access

**DynamoDB Access Issues**
- Confirm the table exists and is in the correct region
- Verify Lambda execution role has DynamoDB permissions

**Frontend Build Issues**
- Clear node_modules and reinstall dependencies
- Check Node.js version compatibility

### Useful Commands

```bash
# View CDK stack status
cdk list
cdk diff

# View CloudWatch logs
aws logs describe-log-groups --log-group-name-prefix "/aws/lambda/CustomerManagement"

# Check DynamoDB table
aws dynamodb describe-table --table-name Customers20251115211349
```

## 📚 Additional Resources

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [React Documentation](https://reactjs.org/docs/)
- [DynamoDB Best Practices](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html)
- [API Gateway Documentation](https://docs.aws.amazon.com/apigateway/)
