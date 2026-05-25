<template>
    <div class="p-10 max-w-lg mx-auto bg-white rounded shadow">
        <h1 class="text-2xl font-bold mb-4">Crear Evento</h1>
        <form @submit.prevent="crearEvento" class="flex flex-col gap-4">
            <input v-model="form.nombre" placeholder="Nombre" class="border p-2" required />
            <input v-model="form.fecha" type="date" class="border p-2" required />
            <input v-model="form.hora" type="time" class="border p-2" required />
            <input v-model="form.lugar" placeholder="Lugar" class="border p-2" required />
            <input v-model="form.imagen" placeholder="URL Imagen" class="border p-2" required />
            <input v-model="form.valor" type="number" placeholder="Valor ($)" class="border p-2" required />
            <button type="submit" class="bg-blue-600 text-white p-2 rounded">Guardar Evento</button>
        </form>
    </div>
</template>

<script setup>
// IMPORTANTE: El objeto 'form' debe incluir TODAS las llaves que usas en el formulario
const form = ref({
    nombre: '',
    fecha: '',
    hora: '',
    lugar: '',
    imagen: '',
    valor: 0
})

async function crearEvento() {
    try {
        console.log("Enviando datos:", form.value); // Debug: ver qué se está enviando
        await $fetch('/api/eventos', {
            method: 'POST',
            body: form.value
        });
        alert('¡Evento creado exitosamente!');
        // Opcional: limpiar formulario tras éxito
        form.value = { nombre: '', fecha: '', hora: '', lugar: '', imagen: '', valor: 0 };
    } catch (error) {
        console.error("Error al guardar:", error);
        alert('Hubo un error al guardar. Revisa la consola (F12).');
    }
}
</script>