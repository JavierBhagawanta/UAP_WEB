#!/bin/bash
# API Testing Script untuk JB14 GYM & FITNESS
# Run dengan: bash test-api.sh

API_BASE="http://localhost:8000/api"
TOKEN=""

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║  JB14 GYM & FITNESS - API Testing Script                 ║"
echo "╚═══════════════════════════════════════════════════════════╝"

# 1. TEST REGISTER
echo ""
echo "📝 1. Testing REGISTER..."
echo "---"

REGISTER_RESPONSE=$(curl -s -X POST $API_BASE/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@'$(date +%s)'.com",
    "password": "password123"
  }')

echo "Response: $REGISTER_RESPONSE"
USER_EMAIL=$(echo $REGISTER_RESPONSE | grep -o '"email":"[^"]*' | cut -d'"' -f4)

if [ -z "$USER_EMAIL" ]; then
  echo "❌ Register failed!"
  exit 1
else
  echo "✅ Register success! Email: $USER_EMAIL"
fi

# 2. TEST LOGIN
echo ""
echo "🔐 2. Testing LOGIN..."
echo "---"

LOGIN_RESPONSE=$(curl -s -X POST $API_BASE/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "'$USER_EMAIL'",
    "password": "password123"
  }')

echo "Response: $LOGIN_RESPONSE"
TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"access_token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "❌ Login failed!"
  exit 1
else
  echo "✅ Login success!"
  echo "Token: ${TOKEN:0:50}..."
fi

# 3. TEST ME (GET CURRENT USER)
echo ""
echo "👤 3. Testing GET CURRENT USER (ME)..."
echo "---"

ME_RESPONSE=$(curl -s -X GET $API_BASE/me \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $ME_RESPONSE"

if echo "$ME_RESPONSE" | grep -q "name"; then
  echo "✅ Get current user success!"
else
  echo "❌ Get current user failed!"
  exit 1
fi

# 4. TEST LOGOUT
echo ""
echo "🚪 4. Testing LOGOUT..."
echo "---"

LOGOUT_RESPONSE=$(curl -s -X POST $API_BASE/logout \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $LOGOUT_RESPONSE"

if echo "$LOGOUT_RESPONSE" | grep -q "message"; then
  echo "✅ Logout success!"
else
  echo "❌ Logout failed!"
  exit 1
fi

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║  ✅ ALL TESTS PASSED!                                     ║"
echo "╚═══════════════════════════════════════════════════════════╝"
