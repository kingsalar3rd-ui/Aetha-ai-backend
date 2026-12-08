Aetha AI — full web app

Features


Chat connected to the existing Airforce-compatible backend

Model selector populated from /api/models

Browser-local chat history

Browser-local memory notes and personality settings

Image generation using available image models

Voice input through the browser SpeechRecognition API

Responsive dark/purple interface


Deploy on the existing Render service


Upload/commit these files to the root of kingsalar3rd-ui/Aetha-ai-backend:
server.js
package.json
public/index.html

Keep the Render start command as npm start.

In Render → Environment, set AIRFORCE_API_KEY to a newly generated provider key. Do not put the key in GitHub or in the HTML.

Trigger a deploy. Open the existing Render service URL.


Important


The memory, personality and chat history in this starter are stored in local browser storage on that device/browser. They are not synced across devices or users.

Voice input depends on browser support and microphone permission.

Image generation and chat requests may consume API credits.

The API key is only read by the server from the AIRFORCE_API_KEY environment variable.

