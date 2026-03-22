# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Authentication

Most endpoints require JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User

**POST** `/auth/register`

Register a new user account.

**Request Body:**

```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "securepassword123",
  "role": "USER"
}
```

**Role Options:** `USER`, `SELLER`, `AGENT`, `ADMIN`

**Response (201):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "clv...",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "USER"
    },
    "accessToken": "eyJhbGc..."
  }
}
```

**Error (400):**

```json
{
  "success": false,
  "error": "Email already registered"
}
```

---

### Login

**POST** `/auth/login`

Authenticate user and get JWT token.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "clv...",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "USER"
    },
    "accessToken": "eyJhbGc..."
  }
}
```

**Error (401):**

```json
{
  "success": false,
  "error": "Invalid email or password"
}
```

---

### Refresh Token

**POST** `/auth/refresh`

Get a new access token using refresh token.

**Request Body:**

```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGc..."
  }
}
```

---

## Properties Endpoints

### List Properties

**GET** `/properties`

List all properties with filters and pagination.

**Query Parameters:**

- `limit` - Items per page (default: 20, max: 100)
- `page` - Page number (default: 1)
- `type` - Property type (APARTMENT, HOUSE, VILLA, LAND, COMMERCIAL, OFFICE)
- `city` - Filter by city
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `bedrooms` - Number of bedrooms
- `bathrooms` - Number of bathrooms
- `minArea` - Minimum area in m²
- `maxArea` - Maximum area in m²
- `status` - Property status (AVAILABLE, SOLD, RENTED, UNDER_RENOVATION, OFF_MARKET)
- `sort` - Sort by (newest, price-low, price-high, popular)

**Example:**

```
GET /properties?city=Moscow&minPrice=1000000&maxPrice=5000000&type=APARTMENT&limit=20&page=1
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": "prop...",
        "title": "Luxury Apartment in Moscow",
        "price": 2500000,
        "type": "APARTMENT",
        "bedrooms": 3,
        "bathrooms": 2,
        "area": 120,
        "city": "Moscow",
        "imageUrl": "https://...",
        "latitude": 55.7558,
        "longitude": 37.6173
      }
    ],
    "total": 1250,
    "page": 1,
    "limit": 20,
    "totalPages": 63
  }
}
```

---

### Get Property Detail

**GET** `/properties/:id`

Get detailed information about a specific property.

**Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "prop...",
    "title": "Luxury Apartment in Moscow",
    "description": "Beautiful 3-bedroom apartment with modern amenities...",
    "price": 2500000,
    "type": "APARTMENT",
    "status": "AVAILABLE",
    "bedrooms": 3,
    "bathrooms": 2,
    "area": 120,
    "yearBuilt": 2020,
    "address": "123 Main Street",
    "city": "Moscow",
    "region": "Central",
    "zipCode": "101000",
    "latitude": 55.7558,
    "longitude": 37.6173,
    "amenities": ["Parking", "Gym", "Pool", "Security"],
    "videoUrl": "https://youtube.com/watch?v=...",
    "tourUrl": "https://...",
    "images": [
      {
        "id": "img...",
        "url": "https://...",
        "order": 0
      }
    ],
    "reviews": [
      {
        "id": "rev...",
        "rating": 5,
        "comment": "Great property!",
        "user": { "name": "John Doe" }
      }
    ]
  }
}
```

---

### Create Property (Seller/Agent only)

**POST** `/properties`

Create a new property listing.

**Required Auth:** Seller or Agent role

**Request Body:**

```json
{
  "title": "Luxury Apartment",
  "description": "Beautiful apartment...",
  "price": 2500000,
  "type": "APARTMENT",
  "bedrooms": 3,
  "bathrooms": 2,
  "area": 120,
  "yearBuilt": 2020,
  "address": "123 Main Street",
  "city": "Moscow",
  "region": "Central",
  "zipCode": "101000",
  "latitude": 55.7558,
  "longitude": 37.6173,
  "amenities": ["Parking", "Gym", "Pool"]
}
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "prop...",
    "title": "Luxury Apartment",
    "price": 2500000,
    "type": "APARTMENT",
    "createdAt": "2024-03-22T10:00:00Z"
  }
}
```

---

### Update Property

**PUT** `/properties/:id`

Update a property (only owner or admin).

**Response (200):**

```json
{
  "success": true,
  "data": {
    /* updated property */
  }
}
```

---

### Delete Property

**DELETE** `/properties/:id`

Delete a property (soft delete, only owner or admin).

**Response (200):**

```json
{
  "success": true,
  "message": "Property deleted successfully"
}
```

---

## Map Endpoints

### Get Clustered Properties

**GET** `/map/tiles`

Get properties clustered for map display.

**Query Parameters:**

- `zoom` - Zoom level (0-22)
- `north` - North latitude
- `south` - South latitude
- `east` - East longitude
- `west` - West longitude
- `type` - Filter by type (optional)
- `city` - Filter by city (optional)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "clusters": [
      {
        "id": "cluster_1",
        "latitude": 55.7558,
        "longitude": 37.6173,
        "count": 15,
        "averagePrice": 2500000,
        "properties": []
      }
    ],
    "unclustered": [
      {
        "id": "prop...",
        "latitude": 55.7558,
        "longitude": 37.6173,
        "title": "Apartment",
        "price": 2500000
      }
    ]
  }
}
```

---

## Favorites Endpoints

### Add to Favorites

**POST** `/favorites/:propertyId`

Save a property to favorites.

**Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "fav...",
    "propertyId": "prop...",
    "userId": "user...",
    "createdAt": "2024-03-22T10:00:00Z"
  }
}
```

---

### Remove from Favorites

**DELETE** `/favorites/:propertyId`

Remove property from favorites.

**Response (200):**

```json
{
  "success": true,
  "message": "Removed from favorites"
}
```

---

### Get User Favorites

**GET** `/favorites`

Get all user's favorite properties.

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "fav...",
      "property": {
        /* property data */
      },
      "createdAt": "2024-03-22T10:00:00Z"
    }
  ]
}
```

---

## Viewing Requests Endpoints

### Create Viewing Request

**POST** `/viewing-requests`

Request a property viewing.

**Request Body:**

```json
{
  "propertyId": "prop...",
  "requestedDate": "2024-04-15T14:00:00Z",
  "notes": "Available after 5 PM"
}
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "view...",
    "propertyId": "prop...",
    "status": "PENDING",
    "requestedDate": "2024-04-15T14:00:00Z",
    "createdAt": "2024-03-22T10:00:00Z"
  }
}
```

---

### Get User Viewing Requests

**GET** `/viewing-requests`

Get all user's viewing requests.

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "view...",
      "property": {
        /* property data */
      },
      "status": "PENDING",
      "requestedDate": "2024-04-15T14:00:00Z",
      "createdAt": "2024-03-22T10:00:00Z"
    }
  ]
}
```

---

## Reviews Endpoints

### Create Review

**POST** `/reviews`

Leave a review for a property.

**Request Body:**

```json
{
  "propertyId": "prop...",
  "rating": 5,
  "comment": "Amazing property!"
}
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "review...",
    "propertyId": "prop...",
    "rating": 5,
    "comment": "Amazing property!",
    "createdAt": "2024-03-22T10:00:00Z"
  }
}
```

---

## AI Endpoints

### Enhance Description

**POST** `/ai/enhance-description`

Use AI to improve property description.

**Request Body:**

```json
{
  "propertyId": "prop...",
  "description": "Nice apartment"
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "enhanced": "Luxurious modern apartment featuring high-end finishes, spacious living areas, and premium amenities..."
  }
}
```

---

### Estimate Price

**POST** `/ai/estimate-price`

AI price estimation for property.

**Request Body:**

```json
{
  "propertyId": "prop..."
}
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "estimatedPrice": 2750000,
    "confidence": 0.85,
    "reasoning": "Based on comparable properties in the area..."
  }
}
```

---

## Search Endpoint

### Free Text Search

**GET** `/search`

Search properties using free text.

**Query Parameters:**

- `q` - Search query
- `limit` - Results limit (default: 10)

**Example:**

```
GET /search?q=luxury+apartment+moscow&limit=20
```

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "prop...",
      "title": "Luxury Apartment in Moscow",
      "description": "...",
      "price": 2500000,
      "relevanceScore": 0.95
    }
  ]
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

### Common Status Codes

| Code | Meaning                              |
| ---- | ------------------------------------ |
| 200  | OK - Request succeeded               |
| 201  | Created - Resource created           |
| 400  | Bad Request - Invalid parameters     |
| 401  | Unauthorized - Missing/invalid token |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource not found       |
| 409  | Conflict - Resource already exists   |
| 500  | Server Error - Internal error        |

---

## Rate Limiting

- No rate limiting in development
- Production: 100 requests per minute per IP

---

## Example Requests

### Using cURL

```bash
# Get properties
curl "http://localhost:3000/api/properties?city=Moscow&limit=10"

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Add to favorites (requires token)
curl -X POST http://localhost:3000/api/favorites/prop123 \
  -H "Authorization: Bearer eyJhbGc..."
```

### Using JavaScript/Fetch

```javascript
// Get properties
const response = await fetch('http://localhost:3000/api/properties?city=Moscow&limit=10');
const data = await response.json();

// Login
const loginResponse = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123',
  }),
});
const {
  data: { accessToken },
} = await loginResponse.json();

// Use token in subsequent requests
const favResponse = await fetch('http://localhost:3000/api/favorites/prop123', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
});
```

---

## Pagination

Endpoints that support pagination use:

- `page` - Current page (1-indexed)
- `limit` - Items per page
- `total` - Total items
- `totalPages` - Total number of pages

**Example Response:**

```json
{
  "data": [...],
  "total": 1250,
  "page": 1,
  "limit": 20,
  "totalPages": 63
}
```

---

## Last Updated

2024-03-22
