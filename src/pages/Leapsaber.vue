<template>
  <project-component v-bind="data">
    <div>
      <p>
        Beat Saber is a VR game on Quest headsets that plays music and spawns boxes to the rhythm
        of the music. The boxes move towards the player, who holds a laser sword to hit the boxes
        and earn points. The data to describe when and where boxes should appear for a specific song
        and a specific difficulty is stored in a JSON file. In order to replicate this game, I wrote
        logic to read the data from json, and according to the data spawn boxes at the right position,
        distance, and speed to match the music on the headset.
      </p>
    </div>
  </project-component>
</template>

<script>
import ProjectComponent from '../components/ProjectComponent.vue';
export default {
  components: { ProjectComponent },
  data() {
    return {
      data: {
        title: 'Leap Saber',
        image: require('../../assets/images/leapsaber.png'),
        description: `I made a clone of the famous Beat Saber game to run on Magic Leap 2.
        This game exposed high input latency as an issue and became a benchmark for the ML2
        controller team to measure against.`,
        video: "https://www.youtube-nocookie.com/embed/0P4OxfP6hkM?playlist=0P4OxfP6hkM"
      }
    };
  }
};
</script>

<style scoped></style>
