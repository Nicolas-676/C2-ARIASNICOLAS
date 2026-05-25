// server/api/eventos/index.post.ts
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { nombre, fecha, hora, lugar, imagen, valor } = body

    // Validación básica
    if (!nombre || !fecha || !lugar) {
      return createError({
        statusCode: 400,
        statusMessage: 'Faltan campos obligatorios',
      })
    }

    const nuevoEvento = await prisma.evento.create({
      data: {
        nombre,
        fecha,
        hora,
        lugar,
        imagen,
        valor: Number(valor)
      }
    })

    return { message: 'Evento creado con éxito', nuevoEvento }
  } catch (error) {
    return createError({
      statusCode: 500,
      statusMessage: 'Error al procesar el evento en el servidor',
    })
  }
})