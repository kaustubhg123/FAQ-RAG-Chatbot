from passlib.hash import bcrypt
import jwt

SECRET = "faq_secret"

def hash_password(password):
    return bcrypt.hash(password)

def verify_password(password, hashed):
    return bcrypt.verify(password, hashed)

def create_token(data):
    return jwt.encode(data, SECRET, algorithm="HS256")