<template>
  <project-component v-bind="data">
    <div>
      <p>
        In order to input text into augmented reality glasses, a virtual keyboard displays
        buttons that can be pressed through controller or hand input. I lay the ground work by implementing
        automatic layout generation from existing keyboard config files, implementing performant
        key animation (key pushes into the z-plane when pressed), as well as interaction handles
        to position the keyboard based on the user's needs. I later added both indirect hand interactions,
        where a laser shoots out of the user's hand and tapping the thumb and index finger together simulates
        a click, as well as direct hand interactions where the digital button can be physically pushed
        through the user's hand-tracked finger tip and a button press happens when the push exceeds a certain
        threshold.
      </p>
      <p>
        While the above image displays an earlier state of the keyboard, later iterations
        supported different locales like Japanese and Arabic, that required switching between
        different keyboard layouts, as well as switching text direction from LTR to RTL.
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
        title: 'XR Keyboard',
        image: require('../../assets/images/xr_keyboard.png'),
        description: `I spearheaded the implementation of a virtual keyboard for Android SystemUI on Magic Leap 2.`,
        video: "https://www.youtube-nocookie.com/embed/XPJqee5vxco?playlist=XPJqee5vxco"
      }
    };
  }
};
</script>

<style scoped></style>
