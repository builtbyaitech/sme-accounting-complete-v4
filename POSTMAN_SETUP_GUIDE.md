
# Postman Collection Setup Guide

## Import the Collection

1. Open Postman
2. Click "Import" button
3. Select "Upload Files" tab
4. Choose the `SME_Accounting_API.postman_collection.json` file
5. Click "Import"

## Environment Setup

### Option 1: Use Collection Variables (Recommended)
The collection comes with pre-configured variables:
- `base_url`: http://localhost:5000 (change to your Replit URL if needed)
- `auth_token`: Automatically populated after login

### Option 2: Create Custom Environment
1. Click the gear icon (⚙️) in top right
2. Click "Add"
3. Environment name: "SME Accounting Dev"
4. Add variables:
   - `base_url`: `https://your-replit-url.repl.co` (or `http://localhost:5000`)
   - `auth_token`: (leave empty - will be auto-populated)

## Usage Instructions

### Step 1: Health Check
Run the "Root Endpoint" request to verify the API is running.

### Step 2: Authentication
1. Run "Register User" to create a test account
   - This automatically saves the auth token
2. Or run "Login User" if the account already exists
   - This also automatically saves the auth token

### Step 3: Test Protected Endpoints
Once authenticated, you can run all other requests in order:
1. Create Business
2. Create Branch
3. Create Accounts (run both account creation requests)
4. Create Journal Entry (uses the account IDs from previous requests)
5. Get reports

## Auto-Token Management

The collection includes JavaScript test scripts that automatically:
- Save the authentication token when you login/register
- Save account IDs for use in journal entries
- Store these in collection variables for seamless testing

## Request Flow

### Recommended Testing Order:
1. **Health Check** → Root Endpoint
2. **Authentication** → Register User → Login User
3. **Business** → Create Business → Get Businesses
4. **Branch** → Create Branch → Get Branches
5. **Accounts** → Create Account → Create Second Account → Get All Accounts
6. **Journals** → Create Journal Entry → Get All Journal Entries
7. **Reports** → Get Profit & Loss Report

## Customization

### Change Base URL
- For Replit: Update `base_url` to your Replit URL (e.g., `https://your-repl-name.your-username.repl.co`)
- For local development: Keep as `http://localhost:5000`

### Modify Test Data
You can edit the request bodies to test with different data:
- User credentials in authentication requests
- Business and branch information
- Account details (codes, types, balances)
- Journal entry amounts and descriptions

## Troubleshooting

### Common Issues:

1. **401 Unauthorized**: Run the login request first to get a valid token
2. **Connection refused**: Ensure your backend server is running on the correct port
3. **CORS errors**: Verify CORS is properly configured in your backend
4. **Invalid account references**: Ensure accounts are created before journal entries

### Debug Tips:
- Check the Postman console for auto-saved variables
- Verify the `auth_token` variable is populated after login
- Use the "Get All Accounts" request to verify account IDs before creating journals

## Collection Features

- ✅ Automatic token management
- ✅ Dynamic account ID handling
- ✅ Complete CRUD operations coverage
- ✅ Realistic test data
- ✅ Proper request sequencing
- ✅ Error handling examples
- ✅ Environment variable support
