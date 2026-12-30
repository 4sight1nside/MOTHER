MOTHER 4.0   /   Open-LLM-VTuber integration for Pop!_OS
Pyramid Bakti • local anime presenter

QUICK START
Extract the entire ZIP. In the MOTHER directory open a terminal and run
  bash Start.sh
Go to http://127.0.0.1:8765 if your browser does not open. Keep that terminal open.
Choose Bahasa Melayu or English and press Play demo to hear the built-in greeting.
This sample works without Ollama, an online service or a Live2D rig.
Use Ctrl+C in the terminal to end the local service.

FIRST AI SESSION
Use Python 3.9+ and a desktop browser. Install Ollama if needed
  https://ollama.com/download/linux
Run the one-time setup from the same directory
  bash Setup.sh
It checks for eSpeak NG, uses apt to install it if missing, checks the Ollama
service, downloads gemma3:4b if absent (several GB), and opens the studio.
If you have a different vision model, use bash Start.sh and enter its name instead.
Run only one studio instance at a time. No Node.js or Python package install is needed.

1. Pick a host, language and voice. Airi is the default, Ren is analytical
   and Hana is playful. Choose eSpeak NG for local synthetic voices.
2. Add a JPEG, PNG or WebP under 16 MB or enter a topic. Review notes when
   replacing pictures. The app keeps notes and clears the previous description.
3. Expand Image description and select Analyse picture to preview and correct
   the model's interpretation. A filled description skips vision. Otherwise
   Start AI analyses the picture once. The resized photo goes to local Ollama.
4. Press Start AI for a continuous series of short segments. AI emotion reads
   tags from the reply. Auto cut changes framing each segment. Pause replays
   the current line on resume. Stop ends the show and clears pending playback.
   One segment is prepared ahead. A slow model can cause gaps. Exact repetition
   after retries stops playback. Similar ideas and inaccurate claims are possible.
5. Use Loop script to repeat your exact notes with a local voice. Captions only
   is silent. Test names, prices and pronunciation before a live session.
6. H toggles the stage, 1–9 and 0 select hosts, Q/W/E switch expressions,
   A/S/D switch framing, Space pauses and Esc stops. Click out of input fields
   first. Custom face accepts still art and lasts until page reload.

AVATAR ENGINE
Built-in portraits use layered 2D art. Speech volume drives the anime mouths
with eSpeak NG, sample playback and Server audio. Browser voices use timed motion.
These portraits are not Cubism models.

The WebGL2 renderer is built from Open-LLM-VTuber-Web. No third-party character
rig is included. Add your own trusted rig with suitable streaming permissions.
Copy the complete unpacked runtime into a subdirectory under models, for example
  models/MyHost/MyHost.model3.json
  models/MyHost/MyHost.moc3
Preserve all original file names, textures, expressions and motion folders.
Press Scan Live2D. Pick the model, adjust Zoom and Height and choose expressions.
Follow mood matches standard English expression names. If a rig uses numbers,
choose expressions manually. Mouth motion needs a LipSync group or ParamMouthOpenY.
A host button selects the voice/personality while a rig is active. Select Built-in
portraits to return. Trio is available for portrait hosts. One rig runs at a time.
Use a hardware-accelerated browser. Check paths if the model fails to load.

TWO COMMENTARY OPTIONS
Local Ollama is the simplest path. The included renderer and adapted upstream
emotion and TTS components work without a separate Open-LLM-VTuber installation.
The full upstream server is optional and is not installed by Setup.sh.

To connect an existing Open-LLM-VTuber server, start it separately on
127.0.0.1:12393. Select Open-LLM-VTuber server under Commentary engine.
The studio connects to /client-ws and requests a text response for each segment.
Choose Server audio to use that server's synthesised speech, or select eSpeak NG
to read its returned text locally. Set the server voice to match your language.
The model field in Studio applies to image analysis in this mode. Notes, recent
lines and image descriptions are sent to the server. Its configured providers may
receive text or store logs even when you select local playback. Use trusted models,
review privacy settings and disable agent tools for unattended text processing.
Each turn is a fresh connection, with recent lines supplied by the studio.
If the server is missing, choose Local Ollama. See Credits.txt for source links.

OBS
Open OBS window creates a separate visual stage. Allow pop-ups. In OBS use a
1080 x 1920 portrait canvas and capture MOTHER • Broadcast. Fit the image and
capture the studio browser audio once. Keep both windows open and do a short local
recording. Some compositors pause hidden windows. Keep the stage visible.
No TikTok login, stream key, chat reader or auto-broadcast is built in.
Review AI output, identify the AI host and supervise the session.

PRIVACY AND LIMITS
The web service binds to loopback. The models directory is served locally.
Keep credentials and unrelated files out of it. Use local Ollama models only.
Stage and history reset on reload. Consult Credits.txt and upstream notices
before streaming or redistributing. Use only model and voice assets you can use.
