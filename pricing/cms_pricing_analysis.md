# Customer Information Management System Cost Analysis Estimate Report

## Service Overview

Customer Information Management System is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- DynamoDB on-demand billing mode for variable workloads
- Lambda functions with 512MB memory allocation
- Average Lambda execution time of 200ms per request
- Customer records average 2KB in size
- No caching or optimization applied initially
- Standard API Gateway REST API (not HTTP API)
- No data transfer costs between services in same region

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- AWS CDK deployment costs
- Development and maintenance costs
- SSL certificate costs (using AWS managed certificates)
- IAM service costs (no additional charges)
- Reserved capacity or Savings Plans discounts
- Enterprise support costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | request | $0.0000002 | First 1M requests and 400,000 GB-seconds per month free |
| AWS Lambda | Compute | GB-second (first 6B GB-seconds) | $0.0000166667 | First 1M requests and 400,000 GB-seconds per month free |
| Amazon API Gateway | Requests | request (first 333M requests/month) | $0.0000035 | No free tier for API Gateway |
| Amazon DynamoDB | Read Requests | read request unit | $0.000000125 | 25 GB storage free, 25 WRU and 25 RRU per month free (first 12 months) |
| Amazon DynamoDB | Write Requests | write request unit | $0.000000625 | 25 GB storage free, 25 WRU and 25 RRU per month free (first 12 months) |
| Amazon DynamoDB | Storage | GB-month (after 25 GB free) | $0.25 | 25 GB storage free, 25 WRU and 25 RRU per month free (first 12 months) |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | CRUD operations with 512MB memory, 200ms average execution time (Low: 1,000 requests/month, 100 GB-seconds, Medium: 10,000 requests/month, 1,000 GB-seconds, High: 100,000 requests/month, 10,000 GB-seconds) | Low: Free tier covers usage. Medium: $0.0000002 × 10,000 + $0.0000166667 × 1,000 = $0.02 + $0.017 = $0.037 ≈ $0.04. High: $0.0000002 × 100,000 + $0.0000166667 × 10,000 = $0.02 + $0.167 = $0.187 ≈ $0.19 | N/A |
| Amazon API Gateway | REST API requests for customer management operations (Low: 1,000 requests/month, Medium: 10,000 requests/month, High: 100,000 requests/month) | Low: $0.0000035 × 1,000 = $0.0035 ≈ $0.00. Medium: $0.0000035 × 10,000 = $0.035 ≈ $0.04. High: $0.0000035 × 100,000 = $0.35 | N/A |
| Amazon DynamoDB | On-demand billing for customer data storage and operations (Low: 500 reads, 200 writes, 0.1 GB storage/month, Medium: 5,000 reads, 2,000 writes, 1 GB storage/month, High: 50,000 reads, 20,000 writes, 10 GB storage/month) | Low: Free tier covers usage. Medium: $0.000000125 × 5,000 + $0.000000625 × 2,000 + $0 storage = $0.000625 + $0.00125 = $0.001875 ≈ $0.00. High: $0.000000125 × 50,000 + $0.000000625 × 20,000 + $0 storage = $0.00625 + $0.0125 = $0.01875 ≈ $0.02 | N/A |

### Free Tier

Free tier information by service:
- **AWS Lambda**: First 1M requests and 400,000 GB-seconds per month free
- **Amazon API Gateway**: No free tier for API Gateway
- **Amazon DynamoDB**: 25 GB storage free, 25 WRU and 25 RRU per month free (first 12 months)

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | Varies | Varies | Varies |
| Amazon API Gateway | Varies | Varies | Varies |
| Amazon DynamoDB | Varies | Varies | Varies |

### Key Cost Factors

- **AWS Lambda**: CRUD operations with 512MB memory, 200ms average execution time
- **Amazon API Gateway**: REST API requests for customer management operations
- **Amazon DynamoDB**: On-demand billing for customer data storage and operations

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Insufficient data to generate cost projections. See Custom Analysis Data section for available cost information.

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- AWS CDK deployment costs
- Development and maintenance costs
- SSL certificate costs (using AWS managed certificates)
- IAM service costs (no additional charges)
- Reserved capacity or Savings Plans discounts
- Enterprise support costs

### Recommendations

#### Immediate Actions

- Start with DynamoDB on-demand billing to handle variable workloads cost-effectively
- Monitor Lambda execution times and optimize code to reduce compute costs
- Implement proper error handling to avoid unnecessary API Gateway charges from retries
- Use AWS Free Tier benefits during initial development and testing phases
#### Best Practices

- Consider DynamoDB provisioned capacity if usage patterns become predictable
- Implement API Gateway caching for frequently accessed customer data
- Use Lambda provisioned concurrency only if consistent low latency is required
- Monitor CloudWatch metrics to optimize memory allocation for Lambda functions
- Consider API Gateway HTTP APIs instead of REST APIs for lower costs if features allow



## Cost Optimization Recommendations

### Immediate Actions

- Start with DynamoDB on-demand billing to handle variable workloads cost-effectively
- Monitor Lambda execution times and optimize code to reduce compute costs
- Implement proper error handling to avoid unnecessary API Gateway charges from retries

### Best Practices

- Consider DynamoDB provisioned capacity if usage patterns become predictable
- Implement API Gateway caching for frequently accessed customer data
- Use Lambda provisioned concurrency only if consistent low latency is required

## Conclusion

By following the recommendations in this report, you can optimize your Customer Information Management System costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
