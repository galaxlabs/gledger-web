# Gledger Backend Setup Summary

## Changes Made

### 1. Fixed pnpm Workspace Configuration
- **File**: `pnpm-workspace.yaml`
- **Change**: Added package definitions for `apps/*` and `packages/*`
- **Issue Fixed**: "No projects matched the filters" error

### 2. Fixed Package Manager Version
- **File**: `package.json`
- **Change**: Updated from `pnpm@9` (invalid) to `pnpm@9.13.0` (valid)
- **Issue Fixed**: "Cannot switch to pnpm@9: not a valid version" warning

### 3. Fixed Filter References
- **File**: `package.json`
- **Change**: Updated filter from `--filter web` to `--filter gledger-web`
- **Issue Fixed**: Package name mismatch with actual package name in `apps/web/package.json`

### 4. Created Mock Backend Service
- **Location**: `apps/backend/`
- **Port**: 5001 (5000 was already in use)
- **Framework**: Express.js with CORS support
- **Features**:
  - Health check endpoint: `GET /health`
  - List all items: `GET /api/{entity}`
  - Get single item: `GET /api/{entity}/{id}`
  - Create item: `POST /api/{entity}`
  - Update item: `PUT /api/{entity}/{id}`
  - Delete item: `DELETE /api/{entity}/{id}`

### 5. Updated Frontend Configuration
- **File**: `apps/web/core/connections/ConnectionStore.ts`
- **Change**: Updated `baseUrl` from `http://localhost:5000` to `http://localhost:5001`
- **Issue Fixed**: Connection refused errors from port 5000

### 6. Added Backend Scripts
- **File**: `package.json`
- **Scripts**:
  - `pnpm run dev:backend` - Run backend only
  - `pnpm run dev:all` - Run both backend and frontend

## Testing the Backend

### Health Check
```bash
curl http://localhost:5001/health
# Response:
# {
#   "status": "ok",
#   "timestamp": "2026-06-24T06:58:43.356Z"
# }
```

### Get All Accounts
```bash
curl http://localhost:5001/api/accounts
# Response:
# [
#   {
#     "id": "1",
#     "name": "Cash Account",
#     "type": "Asset",
#     "balance": 10000
#   },
#   {
#     "id": "2",
#     "name": "Sales Account",
#     "type": "Revenue",
#     "balance": 50000
#   }
# ]
```

### Get Single Account
```bash
curl http://localhost:5001/api/accounts/1
# Response:
# {
#   "id": "1",
#   "name": "Cash Account",
#   "type": "Asset",
#   "balance": 10000
# }
```

## Running the Application

### Start Both Services
```bash
# In one terminal
cd /home/dg/gledger-web
pnpm run dev:all
```

### Or Start Separately
```bash
# Terminal 1: Backend
cd /home/dg/gledger-web/apps/backend
npm run dev

# Terminal 2: Frontend
cd /home/dg/gledger-web
pnpm run dev
```

## Service URLs
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Backend Health**: http://localhost:5001/health

## Mock Data Available
The backend includes mock data for:
- **accounts**: Cash Account (Asset, balance: 10000) and Sales Account (Revenue, balance: 50000)
- **transactions**: Opening balance and Sales transactions

You can modify the mock data in `apps/backend/server.js` in the `mockData` variable.

## Next Steps
1. Verify frontend loads on http://localhost:3000
2. Test API calls from frontend
3. Add more mock data as needed
4. When ready, replace with actual Gledger backend service
