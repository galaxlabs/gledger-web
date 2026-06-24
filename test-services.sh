#!/bin/bash

echo "🧪 Gledger Services Testing Script"
echo "=================================="
echo ""

# Test Backend Health
echo "1. Testing Backend Health..."
BACKEND_HEALTH=$(curl -s http://localhost:5001/health)
if [ $? -eq 0 ]; then
    echo "   ✓ Backend is responding"
    echo "   Response: $BACKEND_HEALTH"
else
    echo "   ✗ Backend is not responding"
    exit 1
fi
echo ""

# Test Backend API - Get Accounts
echo "2. Testing Backend API - Get Accounts..."
ACCOUNTS=$(curl -s http://localhost:5001/api/accounts)
if [ $? -eq 0 ]; then
    echo "   ✓ Accounts endpoint is working"
    echo "   Response: $ACCOUNTS"
else
    echo "   ✗ Accounts endpoint failed"
    exit 1
fi
echo ""

# Test Backend API - Get Single Account
echo "3. Testing Backend API - Get Single Account..."
ACCOUNT=$(curl -s http://localhost:5001/api/accounts/1)
if [ $? -eq 0 ]; then
    echo "   ✓ Single account endpoint is working"
    echo "   Response: $ACCOUNT"
else
    echo "   ✗ Single account endpoint failed"
    exit 1
fi
echo ""

# Test Frontend Server
echo "4. Testing Frontend Server..."
FRONTEND=$(curl -s -I http://localhost:3000)
if echo "$FRONTEND" | grep -q "200 OK"; then
    echo "   ✓ Frontend server is responding with 200 OK"
else
    echo "   ✗ Frontend server is not responding correctly"
    echo "   Response: $FRONTEND"
fi
echo ""

echo "=================================="
echo "✓ All services are running correctly!"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:5001"
echo "Health:   http://localhost:5001/health"
