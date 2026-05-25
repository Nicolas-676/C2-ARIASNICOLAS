// server/api/eventos/index.get.ts
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async () => {
  try {

    const eventos = await prisma.evento.findMany({
      include: {
        _count: {
          select: {
            inscripciones: true
          }
        }
      }
    })

    return eventos

  } catch (error) {

    return createError({
      statusCode: 500,
      statusMessage: 'Error al obtener los eventos',
    })

  }
})