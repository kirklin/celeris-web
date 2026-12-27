<script setup lang="ts">
import AnnouncementList from "../components/AnnouncementList.vue";
import AppCatalog from "../components/AppCatalog.vue";
import EventList from "../components/EventList.vue";
import FavoriteApps from "../components/FavoriteApps.vue";
import RecommendationList from "../components/RecommendationList.vue";
import TaskList from "../components/TaskList.vue";
</script>

<template>
  <PageContainer>
    <!-- What to open on the left, what to do today on the right -->
    <!-- 左侧是要打开的应用，右侧是今天要处理的事 -->
    <div class="grid grid-cols-1 items-start gap-3 md:gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div class="flex min-w-0 flex-col gap-3 md:gap-4">
        <FavoriteApps />
        <RecommendationList />
        <AppCatalog />
      </div>
      <div class="grid min-w-0 grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-1">
        <TaskList />
        <EventList />
        <AnnouncementList class="md:col-span-2 xl:col-span-1" />
      </div>
    </div>
  </PageContainer>
</template>
