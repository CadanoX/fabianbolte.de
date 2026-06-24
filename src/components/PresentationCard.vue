<template>
  <v-card
    width="100%"
    height="100%"
    dark
    hover
  >
    <youtube
      v-if="video"
      :src="video"
      flex
    />
    <v-card-title
      class="no-pointer"
      v-text="title"
    />
    <v-card-text
      class="no-pointer"
      v-text="description"
    />
  </v-card>
</template>

<script>

import Youtube from './Youtube.vue';

export default {
  components: {
    Youtube
  },
  props: {
    video: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    },
  }
};
</script>

<style scoped>
.no-pointer {
    cursor: default;
}
</style>
