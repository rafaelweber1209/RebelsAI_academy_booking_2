#!/bin/bash

echo "================================"
echo "🧪 NOTION CONNECTION TEST SCRIPT"
echo "================================"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ ERROR: .env file not found!"
    echo "   Please create .env with your Notion credentials"
    exit 1
fi

echo "✅ .env file found"
echo ""

# Load environment variables
source .env

# Check if required variables are set
echo "Checking environment variables..."
echo ""

if [ -z "$NOTION_API_KEY" ]; then
    echo "❌ NOTION_API_KEY not set in .env"
else
    echo "✅ NOTION_API_KEY is set"
    echo "   (showing first 10 chars: ${NOTION_API_KEY:0:10}...)"
fi

if [ -z "$NOTION_DATABASE_ID" ]; then
    echo "❌ NOTION_DATABASE_ID not set in .env"
else
    echo "✅ NOTION_DATABASE_ID is set"
    echo "   Value: $NOTION_DATABASE_ID"
fi

echo ""
echo "================================"
echo "🌐 Testing Notion API Connection"
echo "================================"
echo ""

# Test the API key by calling Notion's user endpoint
echo "Testing API token validity..."
echo ""

RESPONSE=$(curl -s -w "\n%{http_code}" -X GET "https://api.notion.com/v1/users/me" \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Notion-Version: 2022-06-28")

HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

echo "HTTP Status Code: $HTTP_CODE"
echo ""

if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ API KEY IS VALID!"
    echo ""
    echo "User Info:"
    echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
else
    echo "❌ API KEY IS INVALID"
    echo ""
    echo "Error Response:"
    echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
    echo ""
    echo "💡 TIPS:"
    echo "   1. Check that you copied the API key correctly (starts with 'ntn_')"
    echo "   2. Make sure the integration is shared with your database"
    echo "   3. Visit https://www.notion.com/my-integrations to verify"
fi

echo ""
echo "================================"
echo "✅ TEST COMPLETE"
echo "================================"
