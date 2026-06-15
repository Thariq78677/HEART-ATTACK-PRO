from flask import Blueprint, jsonify, request
from utils.auth_helper import require_auth
from services.supabase_service import get_supabase_client
import logging

logger = logging.getLogger(__name__)
health_bp = Blueprint("health", __name__)

# --- HEART RATE ---
@health_bp.route("/heart-rate/latest", methods=["GET"])
@require_auth
def get_latest_heart_rate():
    supabase = get_supabase_client()
    try:
        response = supabase.table("heart_rate") \
            .select("*") \
            .eq("user_id", request.user.id) \
            .order("created_at", desc=True) \
            .limit(1) \
            .execute()
        
        record = response.data[0] if response.data else None
        return jsonify({"latest": record}), 200
    except Exception as e:
        logger.error(f"Error fetching latest HR: {str(e)}")
        return jsonify({"error": str(e)}), 500

@health_bp.route("/heart-rate/history", methods=["GET"])
@require_auth
def get_heart_rate_history():
    supabase = get_supabase_client()
    try:
        response = supabase.table("heart_rate") \
            .select("*") \
            .eq("user_id", request.user.id) \
            .order("created_at", desc=False) \
            .execute()
        return jsonify({"history": response.data}), 200
    except Exception as e:
        logger.error(f"Error fetching HR history: {str(e)}")
        return jsonify({"error": str(e)}), 500

# --- SpO2 ---
@health_bp.route("/spo2/latest", methods=["GET"])
@require_auth
def get_latest_spo2():
    supabase = get_supabase_client()
    try:
        response = supabase.table("spo2") \
            .select("*") \
            .eq("user_id", request.user.id) \
            .order("created_at", desc=True) \
            .limit(1) \
            .execute()
        
        record = response.data[0] if response.data else None
        return jsonify({"latest": record}), 200
    except Exception as e:
        logger.error(f"Error fetching latest SpO2: {str(e)}")
        return jsonify({"error": str(e)}), 500

@health_bp.route("/spo2/history", methods=["GET"])
@require_auth
def get_spo2_history():
    supabase = get_supabase_client()
    try:
        response = supabase.table("spo2") \
            .select("*") \
            .eq("user_id", request.user.id) \
            .order("created_at", desc=False) \
            .execute()
        return jsonify({"history": response.data}), 200
    except Exception as e:
        logger.error(f"Error fetching SpO2 history: {str(e)}")
        return jsonify({"error": str(e)}), 500

# --- ECG ---
@health_bp.route("/ecg", methods=["GET"])
@require_auth
def get_ecg_records():
    supabase = get_supabase_client()
    try:
        response = supabase.table("ecg_records") \
            .select("*") \
            .eq("user_id", request.user.id) \
            .order("created_at", desc=True) \
            .execute()
        return jsonify({"records": response.data}), 200
    except Exception as e:
        logger.error(f"Error fetching ECG records: {str(e)}")
        return jsonify({"error": str(e)}), 500

@health_bp.route("/ecg", methods=["POST"])
@require_auth
def save_ecg_record():
    data = request.get_json()
    if not data or "rhythm" not in data:
        return jsonify({"error": "rhythm parameter is required"}), 400
        
    supabase = get_supabase_client()
    try:
        insert_data = {
            "user_id": request.user.id,
            "rhythm": data.get("rhythm"),
            "status": data.get("status", "Normal"),
            "duration": data.get("duration", 30)
        }
        response = supabase.table("ecg_records").insert([insert_data]).execute()
        return jsonify({"status": "saved", "record": response.data[0]}), 201
    except Exception as e:
        logger.error(f"Error saving ECG: {str(e)}")
        return jsonify({"error": str(e)}), 500

# --- TEMPERATURE ---
@health_bp.route("/temperature", methods=["GET"])
@require_auth
def get_temperature_records():
    supabase = get_supabase_client()
    try:
        response = supabase.table("temperature_records") \
            .select("*") \
            .eq("user_id", request.user.id) \
            .order("created_at", desc=True) \
            .execute()
        return jsonify({"records": response.data}), 200
    except Exception as e:
        logger.error(f"Error fetching Temperature records: {str(e)}")
        return jsonify({"error": str(e)}), 500

@health_bp.route("/temperature", methods=["POST"])
@require_auth
def save_temperature_record():
    data = request.get_json()
    if not data or "celsius" not in data:
        return jsonify({"error": "celsius parameter is required"}), 400
        
    supabase = get_supabase_client()
    try:
        insert_data = {
            "user_id": request.user.id,
            "celsius": float(data.get("celsius")),
            "status": data.get("status", "Normal")
        }
        response = supabase.table("temperature_records").insert([insert_data]).execute()
        return jsonify({"status": "saved", "record": response.data[0]}), 201
    except Exception as e:
        logger.error(f"Error saving Temperature: {str(e)}")
        return jsonify({"error": str(e)}), 500
