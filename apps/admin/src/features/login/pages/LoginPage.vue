<script setup lang="ts">
import type { AuthFormType } from "../types";
import AuthForm from "../components/AuthForm.vue";
import FlutedGlass from "../components/FlutedGlass.vue";

const formType = ref<AuthFormType>("signIn");
</script>

<template>
  <div class="flex h-full bg-panel">
    <main class="flex min-w-0 flex-1 flex-col overflow-y-auto p-6">
      <AppLogo />
      <div class="m-auto w-full max-w-90 py-8">
        <AuthForm v-model:type="formType" />
      </div>
    </main>
    <FlutedGlass class="flex-1 max-lg:hidden" />
  </div>
</template>
