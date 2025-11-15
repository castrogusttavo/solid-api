import type { FastifyReply, FastifyRequest } from "fastify";

export async function refresh(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  await request.jwtVerify({ onlyCookie: true });

  const { role } = request.user;

    const token = await reply.jwtSign({
      role
    }, {
      sign: {
        sub: request.user.sub,
      }
    })

    const refreshToken = await reply.jwtSign({
      role
    }, {
      sign: {
        sub: request.user.sub,
        expiresIn: "7d",
      }
    })

    return reply
      .setCookie("refreshToken", refreshToken, {
        path: "/",
        secure: true, // Só pode ser acessado por HTTPS
        sameSite: true, // Só pode ser acessado por sites confiáveis
        httpOnly: true, // Só pode ser acessado pelo servidor
      })
      .status(200).send({
      token,
    });
}
