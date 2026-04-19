#!/bin/bash

sleep 5 
echo "Aplicando migraciones de base de datos..."
if [ ! -d "migrations" ]; then
    flask db init
    flask db migrate -m "Migración inicial automática"
fi

flask db upgrade

echo "Iniciando la aplicación Flask..."

exec flask run --host=0.0.0.0 --port=5000