<template>
  <project-component v-bind="data">
    <div>
      <p>
        The Magic Leap 2 augmented reality glasses feature a home menu that spawns
        in front of the user, and follows them as they walk through a room.
        It has a side bar for controlling display brightness, volume, wifi, bluetooth,
        notifications, and power settings, as well as a sortable, scrollable application
        list to launch applications and close active ones.
      </p>
      <p>
        I implemented the full functionality of the home menu, including JNI calls into the
        Android backend and event-receivers to react to Android activities, like packages
        being installed or uninstalled. I followed the exact UX specifications to
        create a pixel-perfect recreation of the provided Figma frames. The launcher had full support
        for controller-based and hand-based user interactions. The results showed that my
        implementation of the launcher in Godot was significantly more performant and more
        memory-efficient than the existing Unity implementation.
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
        title: 'Home Menu on XR Glasses',
        image: require('../../assets/images/xr_homemenu.png'),
        description: `I implemented an Android launcher for ML2 glasses in Godot and
        found it to decrease CPU usage by 50% and use 50% less memory than its Unity equivalent.`,
        video: "https://www.youtube-nocookie.com/embed/gVqc8-1m9SM?playlist=gVqc8-1m9SM"
      }
    };
  }
};
</script>

<style scoped></style>
