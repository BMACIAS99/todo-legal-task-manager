from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.user import User
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token
from datetime import timedelta
from ..schemas.user_schema import LoginSchema, RegisterSchema
from marshmallow import ValidationError

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    """
    Registers a new user.

    Validates incoming JSON against RegisterSchema and enforces unique email constraints.

    Returns:
        tuple:
            - 201 (Created): User successfully registered.
            - 400 (Bad Request): Schema validation failed.
    """
    data = request.get_json()
    
    try:
        data=RegisterSchema().load(data or {})
    except ValidationError as e:
        return jsonify({'errores_validacion': e.messages}), 400

    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'El usuario ya existe.'}), 400
    
    hashed_password = generate_password_hash(data['password'])

    new_user = User(
        name=data['name'],
        email=data['email'],
        password_hash=hashed_password
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({'message': 'Usuario registrado correctamente.'}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    """Authenticates a user and issues a JWT token.
    Validates incoming JSON against LoginSchema and checks credentials.
    Returns:
        tuple:
            - 200 (OK): Authentication successful, returns JWT token and user info.
            - 400 (Bad Request): Schema validation failed.
            - 401 (Unauthorized): Invalid credentials.
    """
    data = request.get_json()

    try:
        data = LoginSchema().load(data or {})
    except ValidationError as e:
        return jsonify({'errores_validacion': e.messages}), 400

    user = User.query.filter_by(email=data['email']).first()

    if not user or not check_password_hash(user.password_hash, data['password']):
        return jsonify({'error': 'Credenciales inválidas.'}), 401

    access_token = create_access_token(identity=str(user.id), expires_delta=timedelta(minutes=60))

    return jsonify({
        'message': 'Sesión iniciada correctamente.',
        'access_token': access_token,
        'user': RegisterSchema().dump(user)
    }), 200