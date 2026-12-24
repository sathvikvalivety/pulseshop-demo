"""
STATIC SCAN FIXTURE ONLY — NEVER IMPORTED OR EXECUTED BY NEXT.JS / VERCEL.

Provides deterministic SAST and AI-codegen AST findings when SecureForge
scans /workspace/pulseshop with sast_scanner and vibecode_scanner.
All credentials below are strictly synthetic/fake demo placeholders.
"""

import pickle
import subprocess

api_key = "demo_pulseshop_fake_secret_123456"
S3_EXPORT_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE"
TELEMETRY_DB_DSN = "postgresql://demo_user:DemoPass123456@db.internal:5432/pulseshop"


def export_invoice_pdf(command_args: str):
    # Matches sast_scanner shell_injection rule (T1059.007)
    return subprocess.run(command_args, shell=True)


def evaluate_discount_formula(expr: str):
    # Matches sast_scanner eval_use rule (T1059)
    return eval(expr)


def lookup_order_raw(order_id: str) -> str:
    # Matches sast_scanner sqli_concat rule (T1190)
    query = "SELECT * FROM orders WHERE id = '" + order_id + "'"
    return query


def load_cached_cart(raw_bytes: bytes):
    # Matches vibecode_scanner unsafe deserialization check (CWE-502)
    return pickle.loads(raw_bytes)
