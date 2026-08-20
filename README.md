# m2-w4-d2-homework-fixed

Fixed version of the Vue homework.

The popup now works through the required Vue methods when Vue loads, and it also has a small
native-JavaScript fallback so opening `index.html` locally still gives a working popup if the
Vue CDN cannot load.

Implemented requirements:
- profile image uses `v-bind:src`
- profile image is clickable
- floating author box shows name, foodie level, and bio
- close button dismisses the box
- Vue methods are used
- no extra Vue components are created
