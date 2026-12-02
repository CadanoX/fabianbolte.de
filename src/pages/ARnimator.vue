<template>
  <project-component v-bind="data">
    <div>
      <p>
        The goal of this project was to use our hands to directly interact with digital objects
        in augmented reality. By tracking the position and rotation of all the bones in the hand,
        visualizing the tracked hands, and adding physics calculations to the digital scene, I
        was able to imitate simple physical interactions, like we are used to from the real world,
        in the digital space.
      </p>
      <p>
        The original idea behind this project was to create digital stop-motion animation.
        Allowing stop-motion artists to move digital figures into varying poses with their hands
        and saving the scene as animation keyframes.
        For this purpose, I added a keyframe editor, and as a cherry on top, the ability
        to record physics-based interactions with automatic keyframe creation allowing playback.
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
        title: 'Hand Interactions in Augmented Reality',
        image: require('../../assets/images/arnimator.png'),
        description: `
        On the computer, we use a mouse to point, click, and move objects around.
        In the real world, we interact with objects of different shapes and sizes with our hands.
        Augmented reality sits in-between a digital world and the real world, but most user
        experiences are designed around a computer-like interaction with light beams
        shooting out of our hands or controllers and the click of buttons or tapping of fingers
        leading to grabbing or releasing content. In this project, we aim to use our hands
        for intuitive interactions in a mixed-reality world.`,
        video: "https://www.youtube-nocookie.com/embed/n0O_jr1BdLk?playlist=n0O_jr1BdLk"
      }
    };
  }
};
</script>

<style scoped></style>
