import { prisma } from '../../utils/prisma'

export default defineEventHandler(async () => {
  try {

    const inscripciones = await prisma.inscripcion.findMany({
      include: {
        evento: true
      }
    })

    return inscripciones

  } catch (error) {

    return createError({
      statusCode: 500,
      statusMessage: 'Error al obtener las inscripciones',
    })

  }
})