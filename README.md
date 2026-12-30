# MOTHER 4.0 · Pyramid Bakti

A bilingual virtual presenter for **Bahasa Melayu and English**. Choose a host, add a picture or a topic, and preview the presentation before bringing it into OBS.

![MOTHER Host Studio showing Airi greeting viewers in Bahasa Melayu, the avatar gallery and presentation controls](./mother-studio.png)

*Airi plays the built-in Malay greeting in preview mode. The demo runs without an AI model.*

## Try the demo on Pop!_OS

With Python 3.9 or later installed, open a terminal in the project folder and run

```bash
bash Start.sh
```

Open [Host Studio](http://127.0.0.1:8765), select a language and click **Play demo**. Keep the terminal open while presenting. Press Ctrl+C to stop the studio.

## Present a topic

1. Choose a portrait or load a compatible Live2D model.
2. Enter a topic or upload a picture. Review the image description before starting commentary.
3. Choose the language, voice and camera framing. Select **Start AI** to begin.
4. Select **Open OBS window** for a separate portrait stage. Capture that window in OBS at 1080 × 1920 and test the audio before going live.

## Set up local AI

Install [Ollama](https://ollama.com/download/linux), then run the setup script from the project folder.

```bash
bash Setup.sh
```

The script checks eSpeak NG and Ollama and downloads the Gemma 3 4B model if missing. Allow several gigabytes for the model.

For Live2D setup, the optional Open-LLM-VTuber server and privacy settings, see the [full operator guide](./README.txt). The studio does not sign in to TikTok or start a broadcast automatically.

## Credits

Developed by Pyramid Bakti using [Open-LLM-VTuber](https://github.com/Open-LLM-VTuber/Open-LLM-VTuber) components. See [credits](./Credits.txt) and [upstream notices](./upstream/) for component and artwork terms.
