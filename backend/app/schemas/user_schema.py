from marshmallow import Schema, fields, validate

class RegisterSchema(Schema):
    """Schema for validating user registration data."""
    name = fields.String(required=True, validate=validate.Length(min=2, max=100))
    email = fields.Email(required=True)
    password = fields.String(required=True, validate=validate.Length(min=6, max=100), load_only=True)

class LoginSchema(Schema):
    email = fields.Email(required=True)
    password = fields.String(required=True, load_only=True)