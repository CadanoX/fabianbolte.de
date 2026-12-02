<template>
  <project-component v-bind="data">
    <div>
      <p>
        I led the front-end development of an XR application that guides a user through the steps of
        creating a 3D digital mesh from a real-world object. The app asks the user to place
        a box around the object to indicate its rough position and size. This helps the algorithms
        in the background to separate the object of interest from its surroundings and floor.
        I added visual indicators to the box that tell the user which parts of the objects have
        already been scanned and which parts require that the user walks around the object and
        looks at it from other angles.
      </p><p />
      <p>
        The camera feed from the augmented reality glasses is sent to a server that handles the
        visual compute to generate the 3D mesh. In a later iteration, we sent intermediated meshes
        back from the server to the XR glasses so that the user could inspect the current quality
        of the mesh and look at it from more angles in locations where refinement was needed.
      </p>
      <p>
        I also added a little indicator at the edge of the XR display when the object to scan was
        outside of the users' field of view and asked the user to turn and look at the object to
        continue the scanning process. The indicators location along the display edge was computed
        based on the user's current location and direction of view, and the location of the scanned
        object.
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
        title: 'Object Scanner',
        image: require('../../assets/images/object_scanning.png'),
        description: `Create 3D meshes by walking around objects.`,
        video: "https://www.youtube-nocookie.com/embed/Ul3IVO2iMLo?playlist=Ul3IVO2iMLo"
      }
    };
  }
};
</script>

<style scoped></style>
