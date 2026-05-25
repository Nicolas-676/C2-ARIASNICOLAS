import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id) {
      return createError({
        statusCode: 400,
        statusMessage: 'ID no proporcionado',
      })
    }

    await prisma.inscripcion.delete({
      where: {
        id: Number(id)
      }
    })

    return { message: 'Inscripción eliminada correctamente' }
  } catch (error) {
    return createError({
      statusCode: 500,
      statusMessage: 'Error al intentar eliminar la inscripción',
    })
  }
})