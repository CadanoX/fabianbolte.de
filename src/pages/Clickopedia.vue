<template>
  <project-component v-bind="data">
    <div>
      <p>
        Imagine a superpower that lets you retrieve immediate information about any
        object around you.
      </p>
      <p>
        Leading a team of 5, we took a pair of augmented reality glasses, and let people
        use a controller to point and click on objects around them. By projecting the location of
        the click onto the glasses' camera feed, we could run the camera's
        image together with the click location through Segment Anything. The
        segmentation mask allowed us to crop the object of interest out of the image and pass it
        through a LLaMa AI instance to get information about it. In order to match the theme of
        the hackathon, we predefined the AI prompt as "What would a space pirate do with this?".
        The LLM created a text response that we displayed in a spatialized dialog on the XR glasses.
        In addition, we used a basic text-to-speech feature in Android to verbalize the text.
        As a result, the user could click on any object in the room and get an AI-generated
        response as to what a space pirate would do with it.
      </p>
      <p>
        To make this into an actually useful application, the plan was to let the user ask custom
        questions about their surroundings. We also noticed that by applying the segmentation mask,
        we removed potentially useful context information about the environment the object was in.
        Therefore, skipping the segmentation and just passing the image with the click location
        directly into an LLM may have yielded more accurate responses.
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
        title: 'AI + XR Hackathon Winner',
        image: require('../../assets/images/clickopedia.png'),
        description: `I led a team of 5 to win a company-wide hackathon
        in 2025 using the camera feed of XR glasses, Segment Anything, LLaMa, and TTS.
        The theme of the hackathon was "space pirates", passed as a flavor to prompt the
        AI responses.`,
        video: "https://www.youtube-nocookie.com/embed/h-EPFimt-1s?playlist=h-EPFimt-1s"
      }
    };
  }
};
</script>

<style scoped></style>
