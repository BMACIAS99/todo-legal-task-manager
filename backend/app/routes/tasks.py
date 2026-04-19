from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.task import Task
from app.schemas.task_schema import task_schema, tasks_schema, task_update_schema
from flask_jwt_extended import jwt_required, get_jwt_identity
from marshmallow import ValidationError

tasks_bp = Blueprint('tasks', __name__)


def _current_user_id() -> int:
    return int(get_jwt_identity())


@tasks_bp.route('', methods=['GET'])
@jwt_required()
def get_tasks():
    current_user_id = _current_user_id()
    sort_order = request.args.get('sort', 'desc').lower()
    query = Task.query.filter_by(user_id=current_user_id)

    if sort_order == 'asc':
        query = query.order_by(Task.created_at.asc())
    else:
        query = query.order_by(Task.created_at.desc())

    tasks = query.all()

    return jsonify(tasks_schema.dump(tasks)), 200


@tasks_bp.route('', methods=['POST'])
@jwt_required()
def create_tasks():
    current_user_id = _current_user_id()
    raw = request.get_json()
    if raw is None:
        return jsonify({'error': 'Se requiere cuerpo JSON.'}), 400

    try:
        if isinstance(raw, list):
            if len(raw) == 0:
                return jsonify([]), 201
            payloads = [task_schema.load(item) for item in raw]
        else:
            payloads = [task_schema.load(raw)]
    except ValidationError as e:
        return jsonify({'errores_validacion': e.messages}), 400

    created: list[Task] = []
    for data in payloads:
        task = Task(
            user_id=current_user_id,
            title=data['title'],
            description=data.get('description'),
            due_date=data.get('due_date'),
        )
        db.session.add(task)
        created.append(task)

    db.session.commit()

    dumped = tasks_schema.dump(created)
    if len(dumped) == 1:
        body = dict(dumped[0])
        body['message'] = 'Tarea creada correctamente.'
        return jsonify(body), 201
    return jsonify({
        'tasks': dumped,
        'message': f'Se crearon {len(dumped)} tareas correctamente.',
    }), 201


@tasks_bp.route('/<int:task_id>', methods=['PUT'])
@jwt_required()
def update_task(task_id: int):
    current_user_id = _current_user_id()
    task = Task.query.filter_by(id=task_id, user_id=current_user_id).first()
    if task is None:
        return jsonify({'error': 'Tarea no encontrada.'}), 404

    raw = request.get_json()
    if raw is None:
        return jsonify({'error': 'Se requiere cuerpo JSON.'}), 400

    try:
        data = task_update_schema.load(raw)
    except ValidationError as e:
        return jsonify({'errores_validacion': e.messages}), 400

    if not data:
        return jsonify({'error': 'No hay campos para actualizar.'}), 400

    if 'title' in data:
        task.title = data['title']
    if 'description' in data:
        task.description = data['description']
    if 'due_date' in data:
        task.due_date = data['due_date']

    db.session.commit()

    body = dict(task_schema.dump(task))
    body['message'] = 'Tarea actualizada correctamente.'
    return jsonify(body), 200


@tasks_bp.route('/<int:task_id>', methods=['DELETE'])
@jwt_required()
def delete_task(task_id: int):
    current_user_id = _current_user_id()
    task = Task.query.filter_by(id=task_id, user_id=current_user_id).first()
    if task is None:
        return jsonify({'error': 'Tarea no encontrada.'}), 404

    db.session.delete(task)
    db.session.commit()

    return jsonify({'message': 'Tarea eliminada correctamente.'}), 200
