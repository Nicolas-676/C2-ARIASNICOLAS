<template>
    <div class="min-h-screen bg-gray-900 text-gray-100 font-sans p-6">
        <div class="max-w-6xl mx-auto">

            <header class="flex justify-between items-center mb-10 border-b border-gray-800 pb-5">
                <div>
                    <h1 class="text-4xl font-extrabold text-amber-500 tracking-tight">Panel de Administración 🛠️</h1>
                    <p class="text-gray-400 mt-1">Control de asistentes registrados en Smart Events</p>
                </div>
                <NuxtLink to="/"
                    class="bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold py-2.5 px-5 rounded-lg border border-gray-700 transition duration-200">
                    ← Volver al Portal
                </NuxtLink>
            </header>

            <div class="bg-gray-800 rounded-xl border border-gray-700 shadow-xl overflow-hidden">
                <div class="p-6 border-b border-gray-700 flex justify-between items-center">
                    <h2 class="text-xl font-bold text-white">Lista de Personas Inscritas</h2>
                    <span
                        class="bg-amber-500/10 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-amber-500/20">
                        {{ inscripciones.length }} Registros totales
                    </span>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr
                                class="bg-gray-900 text-gray-400 text-xs font-semibold uppercase tracking-wider border-b border-gray-700">
                                <th class="py-4 px-6">Nombre</th>
                                <th class="py-4 px-6">Rut</th>
                                <th class="py-4 px-6">Correo</th>
                                <th class="py-4 px-6">Evento Destino</th>
                                <th class="py-4 px-6 text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-700 text-sm">
                            <tr v-if="inscripciones.length === 0">
                                <td colspan="5" class="py-10 text-center text-gray-500 font-medium">
                                    No hay personas inscritas en ningún evento actualmente.
                                </td>
                            </tr>
                            <tr v-for="inscripcion in inscripciones" :key="inscripcion.id"
                                class="hover:bg-gray-700/40 transition">
                                <td class="py-4 px-6 font-semibold text-white">{{ inscripcion.nombre }}</td>
                                <td class="py-4 px-6 text-gray-300">{{ inscripcion.rut }}</td>
                                <td class="py-4 px-6 text-gray-300">{{ inscripcion.correo }}</td>
                                <td class="py-4 px-6">
                                    <span
                                        class="bg-indigo-950 text-indigo-400 text-xs font-medium px-2.5 py-1 rounded border border-indigo-900">
                                        {{ inscripcion.evento ? inscripcion.evento.nombre : 'Sin Evento' }}
                                    </span>
                                </td>
                                <td class="py-4 px-6 text-center">
                                    <button @click="eliminarInscripcion(inscripcion.id)"
                                        class="bg-red-950 hover:bg-red-900 text-red-400 hover:text-red-300 font-medium py-1.5 px-3.5 rounded-lg border border-red-900/50 text-xs transition duration-200">
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const inscripciones = ref([])

// Trae todas las inscripciones desde la API (REQ04)
const cargarInscripciones = async () => {
    try {
        inscripciones.value = await $fetch('/api/inscripciones')
    } catch (error) {
        console.error('Error al cargar la lista:', error)
    }
}

// Borra la inscripción seleccionada por ID (REQ05)
const eliminarInscripcion = async (id) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta inscripción?')) return

    try {
        await $fetch(`/api/inscripciones/${id}`, {
            method: 'DELETE'
        })
        // Refresca la lista inmediatamente después de borrar
        await cargarInscripciones()
    } catch (error) {
        alert('Error al intentar eliminar el registro.')
    }
}

onMounted(() => {
    cargarInscripciones()
})
</script>