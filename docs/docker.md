# Postgre no docker

- Usar a imagem da bitnami por questões elevadas de segurança
- Definir nome, usuário e senha do banco de dados
  docker run --name api-solid-pg -e POSTGRESQL_USERNAME=docker -e POSTGRESQL_PASSWORD=docker -e POSTGRESQL_DATABASE=apisolid -p 5432:5432 bitnami/postgresql
  - docker compose up -d
  - docker compose stop
