import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { nombre, correo, rut, eventoId } = body

    if (!nombre || !correo || !rut || !eventoId) {
      return createError({
        statusCode: 400,
        statusMessage: 'Todos los campos son obligatorios',
      })
    }

    const nuevaInscripcion = await prisma.inscripcion.create({
      data: {
        nombre,
        correo,
        rut,
        eventoId: Number(eventoId)
      }
    })

    return { message: 'Inscripción realizada con éxito', nuevaInscripcion }
  } catch (error) {
    return createError({
      statusCode: 500,
      statusMessage: 'Error al procesar la inscripción en el servidor',
    })
  }
})