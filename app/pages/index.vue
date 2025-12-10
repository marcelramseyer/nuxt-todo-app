<script setup>
const { todos, addTodo, toggleTodo, removeTodo } = useTodos()
const text = ref("")
const submit = () => {
    if (text.value.trim()) {
        addTodo(text.value.trim())
        text.value = ""
    }
}
</script>



<template>
    <div class="max-w-md mx-auto p-6">
        <h1 class="text-2xl font-bold mb-4">Nuxt To-Do</h1>

        <form @submit.prevent="submit" class="flex gap-2 mb-4">
            <input v-model="text" class="border p-2 flex-1" placeholder="Neue Aufgabe..." />
            <button class="bg-black text-white px-4 py-2">Add</button>
        </form>

        <ul class="space-y-2">
            <li v-for="t in todos" :key="t.id" class="flex justify-between items-center">
                <label class="flex items-center gap-2">
                    <input type="checkbox" :checked="t.done" @change="toggleTodo(t.id)" />
                    <span :class="{ 'line-through text-gray-500': t.done }">{{ t.text }}</span>
                </label>
                <button @click="removeTodo(t.id)" class="text-red-500">✕</button>
            </li>
        </ul>
    </div>
</template>