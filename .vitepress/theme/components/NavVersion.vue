<script setup lang="ts">
import { ref } from 'vue'
import VPNavMenuGroup from 'vitepress/dist/client/theme-default/components/VPNavMenuGroup.vue'

const props = defineProps({
    currentVersion: String,
})

let docVersions = ref( globalThis['versions'] || [{text: props.currentVersion, link: '/'}] );

</script>

<template>
    <ClientOnly>
    <VPNavMenuGroup
        :item="{ text: currentVersion, items: docVersions }"
    />
    </ClientOnly>
</template>
