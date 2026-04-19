from marshmallow import EXCLUDE, Schema, fields, validate


class TaskSchema(Schema):
    """"Schema for serializing and deserializing Task objects."""
    class Meta:
        unknown = EXCLUDE

    id = fields.Int(dump_only=True)
    title = fields.String(required=True, validate=validate.Length(min=1, max=150))
    description = fields.String(allow_none=True)
    due_date = fields.DateTime(allow_none=True)
    created_at = fields.DateTime(dump_only=True)
    user_id = fields.Int(dump_only=True)


task_schema = TaskSchema()
tasks_schema = TaskSchema(many=True)
task_update_schema = TaskSchema(partial=True)