<template>
    <div class="max-w-6xl mx-auto p-5">

        <!-- Barra superior -->
        <div class="flex justify-end gap-3 mb-6">

            <NuxtLink to="/admin">
                <button
                    class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                    Crear Eventos
                </button>
            </NuxtLink>

            <NuxtLink to="/staff">
                <button
                    class="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-semibold transition">
                    Panel Staff
                </button>
            </NuxtLink>

        </div>

        <!-- Título -->
        <h1 class="text-4xl font-bold text-center text-gray-800 mb-8">
            Próximos Eventos
        </h1>

        <!-- Lista de eventos -->
        <div v-if="eventos && eventos.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <div v-for="evento in eventos" :key="evento.id"
                class="border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:scale-105 transition bg-white">

                <!-- Imagen -->
                <img :src="evento.imagen" alt="Imagen evento" class="w-full h-48 object-cover">

                <!-- Contenido -->
                <div class="p-4">

                    <h3 class="text-xl font-bold text-gray-800 mb-2">
                        {{ evento.nombre }}
                    </h3>

                    <p class="text-gray-600 text-sm mb-1">
                        📅 {{ evento.fecha }} - {{ evento.hora }}
                    </p>

                    <p class="text-gray-700 text-sm mb-1">
                        📍 {{ evento.lugar }}
                    </p>

                    <p class="text-sm text-gray-500 mb-3">
                        👥 {{ evento._count?.inscripciones || 0 }} inscritos
                    </p>

                    <div class="flex justify-between items-center">

                        <span class="text-green-600 font-bold text-lg">
                            ${{ evento.valor }}
                        </span>

                        <button @click="inscribirse(evento.id)"
                            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                            Inscribirse
                        </button>

                    </div>

                </div>

            </div>

        </div>

        <!-- Sin eventos -->
        <div v-else class="text-center mt-10">
            <p class="text-gray-500 text-lg">
                No hay eventos disponibles por el momento.
            </p>
        </div>

    </div>
</template>

<script setup>
const { data: eventos, refresh } = await useFetch('/api/eventos')

async function inscribirse(eventoId) {

    const nombre = prompt("Ingrese su nombre")
    const rut = prompt("Ingrese su rut")
    const correo = prompt("Ingrese su correo")

    if (!nombre || !rut || !correo) {
        alert("Todos los campos son obligatorios")
        return
    }

    try {

        await $fetch('/api/inscripciones', {
            method: 'POST',
            body: {
                nombre,
                rut,
                correo,
                eventoId
            }
        })

        alert("Inscripción realizada correctamente")

        refresh()

    } catch (error) {

        console.error(error)
        alert("Error al inscribirse")

    }
}
</script>