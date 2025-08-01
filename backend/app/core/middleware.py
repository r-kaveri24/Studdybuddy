# app/core/middleware.py

from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse
from jose import jwt
from jose.exceptions import JWTError
import requests

# Clerk JWKS URL
CLERK_JWKS_URL = "https://harmless-koi-99.clerk.accounts.dev/.well-known/jwks.json"
ALGORITHMS = ["RS256"]

# Cache JWKS keys to avoid repeated network calls
jwks_cache = {}

def get_jwks():
    global jwks_cache
    if not jwks_cache:
        response = requests.get(CLERK_JWKS_URL)
        response.raise_for_status()
        jwks_cache = response.json()
    return jwks_cache

def get_public_key(token):
    unverified_header = jwt.get_unverified_header(token)
    kid = unverified_header.get("kid")

    jwks = get_jwks()
    keys = jwks.get("keys", [])

    for key in keys:
        if key["kid"] == kid:
            return key

    raise JWTError("Public key not found.")

async def clerk_auth_middleware(request: Request, call_next):
    # ✅ Bypass auth for OPTIONS preflight
    if request.method == "OPTIONS":
        return await call_next(request)

    # Bypass auth for public routes if needed
    if request.url.path in ["/", "/sign-in", "/sign-up", "/favicon.ico"]:
        return await call_next(request)

    authorization: str = request.headers.get("Authorization")
    if not authorization or not authorization.startswith("Bearer "):
        return JSONResponse(status_code=401, content={"detail": "Missing or invalid Authorization header."})

    token = authorization.split("Bearer ")[1]

    try:
        public_key = get_public_key(token)
        payload = jwt.decode(token, public_key, algorithms=ALGORITHMS)
        request.state.user = payload
    except JWTError as e:
        return JSONResponse(status_code=401, content={"detail": f"Invalid token: {str(e)}"})

    response = await call_next(request)
    return response
