from flask import Blueprint, jsonify, request
from utils.auth_helper import require_auth

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/verify", methods=["GET"])
@require_auth
def verify_user():
    """
    Verify authenticated users
    """
    user = request.user
    return jsonify({
        "status": "authenticated",
        "user_id": user.id,
        "email": user.email,
        "last_sign_in": user.last_sign_in_at
    }), 200
