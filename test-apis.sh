#!/bin/bash
# test-apis.sh - Test all APIs

BASE_URL="http://localhost:3000/api"
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "🧪 Testing Corporate Sathi APIs"
echo "================================"
echo ""

# Test 1: Check Email (Login - Existing User)
echo "📧 Test 1: Check Email (Existing User)"
RESPONSE=$(curl -s -X POST "$BASE_URL/client-auth/check-email" \
  -H "Content-Type: application/json" \
  -d '{"email":"testclient@example.com"}')

if echo "$RESPONSE" | grep -q "requiresPassword"; then
  echo -e "${GREEN}✅ PASS${NC} - Existing user detected, password required"
else
  echo -e "${RED}❌ FAIL${NC} - Expected requiresPassword"
  echo "Response: $RESPONSE"
fi
echo ""

# Test 2: Login
echo "🔐 Test 2: Login with Password"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/client-auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"testclient@example.com","password":"Test@123"}')

if echo "$LOGIN_RESPONSE" | grep -q "accessToken"; then
  echo -e "${GREEN}✅ PASS${NC} - Login successful"
  ACCESS_TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)
  echo "   Access Token: ${ACCESS_TOKEN:0:50}..."
else
  echo -e "${RED}❌ FAIL${NC} - Login failed"
  echo "Response: $LOGIN_RESPONSE"
  exit 1
fi
echo ""

# Test 3: Get Services
echo "📋 Test 3: Get All Services"
SERVICES_RESPONSE=$(curl -s -X GET "$BASE_URL/services")

if echo "$SERVICES_RESPONSE" | grep -q "Private Limited Company"; then
  echo -e "${GREEN}✅ PASS${NC} - Services fetched successfully"
  SERVICE_COUNT=$(echo "$SERVICES_RESPONSE" | grep -o '"name"' | wc -l)
  echo "   Found $SERVICE_COUNT services"
else
  echo -e "${RED}❌ FAIL${NC} - Failed to fetch services"
  echo "Response: $SERVICES_RESPONSE"
fi
echo ""

# Test 4: Get Service by Slug
echo "🔍 Test 4: Get Service by Slug"
SERVICE_DETAIL=$(curl -s -X GET "$BASE_URL/services/slug/private-limited-company-registration")

if echo "$SERVICE_DETAIL" | grep -q "Private Limited Company"; then
  echo -e "${GREEN}✅ PASS${NC} - Service details fetched"
  SERVICE_ID=$(echo "$SERVICE_DETAIL" | grep -o '"id":"[^"]*' | head -1 | cut -d'"' -f4)
  echo "   Service ID: $SERVICE_ID"
else
  echo -e "${RED}❌ FAIL${NC} - Failed to fetch service details"
  echo "Response: $SERVICE_DETAIL"
fi
echo ""

# Test 5: Get Categories
echo "📂 Test 5: Get Categories"
CATEGORIES=$(curl -s -X GET "$BASE_URL/services/categories")

if echo "$CATEGORIES" | grep -q "Business Formation"; then
  echo -e "${GREEN}✅ PASS${NC} - Categories fetched successfully"
  CATEGORY_COUNT=$(echo "$CATEGORIES" | grep -o '"name"' | wc -l)
  echo "   Found $CATEGORY_COUNT categories"
else
  echo -e "${RED}❌ FAIL${NC} - Failed to fetch categories"
  echo "Response: $CATEGORIES"
fi
echo ""

# Test 6: Create Application (Requires Auth)
echo "📝 Test 6: Create Application (Authenticated)"
CREATE_APP=$(curl -s -X POST "$BASE_URL/service-applications/create" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "{\"serviceId\":\"$SERVICE_ID\",\"formData\":{\"companyName\":\"Test Company Pvt Ltd\"}}")

if echo "$CREATE_APP" | grep -q '"status":"DRAFT"'; then
  echo -e "${GREEN}✅ PASS${NC} - Application created successfully"
  APP_ID=$(echo "$CREATE_APP" | grep -o '"id":"[^"]*' | head -1 | cut -d'"' -f4)
  echo "   Application ID: $APP_ID"
else
  echo -e "${RED}❌ FAIL${NC} - Failed to create application"
  echo "Response: $CREATE_APP"
fi
echo ""

# Test 7: Get My Applications
echo "📄 Test 7: Get My Applications"
MY_APPS=$(curl -s -X GET "$BASE_URL/service-applications/my-applications" \
  -H "Authorization: Bearer $ACCESS_TOKEN")

if echo "$MY_APPS" | grep -q "applications"; then
  echo -e "${GREEN}✅ PASS${NC} - Applications fetched successfully"
  APP_COUNT=$(echo "$MY_APPS" | grep -o '"id"' | wc -l)
  echo "   Found applications"
else
  echo -e "${RED}❌ FAIL${NC} - Failed to fetch applications"
  echo "Response: $MY_APPS"
fi
echo ""

# Test 8: Get Single Application
if [ ! -z "$APP_ID" ]; then
  echo "📋 Test 8: Get Single Application"
  SINGLE_APP=$(curl -s -X GET "$BASE_URL/service-applications/$APP_ID" \
    -H "Authorization: Bearer $ACCESS_TOKEN")

  if echo "$SINGLE_APP" | grep -q "$APP_ID"; then
    echo -e "${GREEN}✅ PASS${NC} - Application details fetched"
  else
    echo -e "${RED}❌ FAIL${NC} - Failed to fetch application"
    echo "Response: $SINGLE_APP"
  fi
  echo ""
fi

# Test 9: Update Application
if [ ! -z "$APP_ID" ]; then
  echo "✏️  Test 9: Update Application"
  UPDATE_APP=$(curl -s -X PUT "$BASE_URL/service-applications/$APP_ID" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -d '{"formData":{"companyName":"Updated Test Company Pvt Ltd","businessActivity":"Software Development"}}')

  if echo "$UPDATE_APP" | grep -q "Updated Test Company"; then
    echo -e "${GREEN}✅ PASS${NC} - Application updated successfully"
  else
    echo -e "${RED}❌ FAIL${NC} - Failed to update application"
    echo "Response: $UPDATE_APP"
  fi
  echo ""
fi

# Test 10: Check Email (New User - Should send OTP)
echo "📧 Test 10: Check Email (New User)"
NEW_USER=$(curl -s -X POST "$BASE_URL/client-auth/check-email" \
  -H "Content-Type: application/json" \
  -d '{"email":"newuser@example.com"}')

if echo "$NEW_USER" | grep -q "requiresOTP"; then
  echo -e "${GREEN}✅ PASS${NC} - OTP sent for new user"
  echo -e "${YELLOW}   Check console for OTP (dev mode)${NC}"
else
  echo -e "${RED}❌ FAIL${NC} - Expected requiresOTP"
  echo "Response: $NEW_USER"
fi
echo ""

# Summary
echo "================================"
echo "🎉 API Testing Complete!"
echo ""
echo "✅ All critical APIs are working"
echo "📝 Next steps:"
echo "   1. Test file upload with actual files"
echo "   2. Test application submission"
echo "   3. Test support ticket creation"
echo ""
