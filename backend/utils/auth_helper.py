from flask import request, jsonify
from functools import wraps
from services.supabase_service import get_supabase_client

def require_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization")
        if not auth_header or not auth_header.startswith("Bearer "):
            return jsonify({"error": "Missing or invalid authorization token"}), 401
        
        token = auth_header.split(" ")[1]
        supabase = get_supabase_client()
        try:
            # Verify the token with Supabase Auth
            user_response = supabase.auth.get_user(token)
            # Add user details to request context
            request.user = user_response.user
        except Exception as e:
            return jsonify({"error": f"Authentication failed: {str(e)}"}), 401
            
        return f(*args, **kwargs)
    return decorated
