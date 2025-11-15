# Estratégias de autenticação

- Basic Auth

Envia credenciaias via HTTPS (TLS) (metadados)
> Transaciona email e senha entre as requisições

- JWT: JSON Web Token (stateless token)

Cria um token JWT após autenticação bem-sucedida (não modificável)
> header.payload.signature
  >> header: contém informações sobre o token, como tipo, algoritmo de criptografia, etc.
  >> payload: contém informações do usuário, como email, nome, etc.
  >> signature: é uma palavra-chave única que garante a autenticidade do token.

Login => JWT => Header (Cabeçalho) => Authorization: Bearer <token: JWT>
