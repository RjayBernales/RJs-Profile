# Promotional films

Run `npm ci` and `npm run dev` in this directory for Remotion Studio. The five project films below each have six named scenes at 1920 × 1080 and 30 fps. See the ZERO films section for the two additional compositions.

| Composition | Source | Story |
| --- | --- | --- |
| ELPMS | [Elpms.tsx](src/Elpms.tsx) | A night walk, campus readings and a data request |
| FieldFix | [FieldFix.tsx](src/FieldFix.tsx) | A simulated subscription mismatch, approval and recovery |
| TechBazaarPH | [TechBazaar.tsx](src/TechBazaar.tsx) | A phone and headphones go from product shelf to order confirmation |
| PondWise | [PondWise.tsx](src/PondWise.tsx) | Morning feeding, water checks and a task in the demo tilapia pond |
| RJsPortfolio | [Portfolio.tsx](src/Portfolio.tsx) | RJ’s introduction, project examples and contact invitation |

[Film.tsx](src/Film.tsx) supplies shared motion, transitions and audio. Keep its cut frames aligned with the scene boundaries if you change timing. [scripts/score.py](scripts/score.py) regenerates the bundled music using Python, NumPy and FFmpeg. No music generation step is needed for normal renders.

Project screenshots are in public/promo. The f1–f4 product PNGs come from [Tech Bazaar PH](https://github.com/RjayBernales/TechBazaar-PH/tree/HEAD/assets/imgs). Demo prices are from its SQL seed. The portrait, silhouette, monogram and dashboard stills are from the portfolio. The FieldFix sequence illustrates the simulator. The campus comparison uses sample readings. PondWise uses the demo records seeded by its app.js. To regenerate only its music, run `python3 scripts/score.py PondWise` from reel/.

## Render the five promotional masters

Run these commands from reel/. Each render replaces the matching file in the Promotional video folder. The website uses separate media in the repository root’s public directory.

```sh
npm run lint
npx remotion render ELPMS "../Promotional video/ELPMS_Promotional_Rebuild_V4.mp4" --concurrency=2 --crf=17 --x264-preset=veryfast --jpeg-quality=95
npx remotion render FieldFix "../Promotional video/FieldFix_Promotional_Rebuild.mp4" --concurrency=2 --crf=17 --x264-preset=veryfast --jpeg-quality=95
npx remotion render TechBazaarPH "../Promotional video/TechBazaar_Promotional_Rebuild.mp4" --concurrency=1 --crf=17 --x264-preset=veryfast --jpeg-quality=95
npx remotion render PondWise "../Promotional video/PondWise_Promotional_Rebuild.mp4" --concurrency=2 --crf=17 --x264-preset=veryfast --jpeg-quality=95
npx remotion render RJsPortfolio "../Promotional video/Portfolio_Promotional_Rebuild_V2.mp4" --concurrency=2 --crf=17 --x264-preset=veryfast --jpeg-quality=95
```

The older 16-second LPMAS composition remains registered separately. The 32-second lpmas.mp4 in Promotional video is a separate finished film.

## ZERO films

Both cuts run 30 seconds at 1920 × 1080 and 30 fps. The files in public/zero are the source media for these compositions. Run these commands from reel/ to replace the two masters.

```sh
npx remotion render ZeroDesktop "../Promotional video/ZERO_Desktop.mp4" --concurrency=2 --crf=16 --x264-preset=veryfast --jpeg-quality=96
npx remotion render ZeroContinent "../Promotional video/Zero_Continent.mp4" --concurrency=1 --crf=16 --x264-preset=veryfast --jpeg-quality=96 --offthreadvideo-cache-size-in-bytes=134217728
```

[ZeroDesktop.tsx](src/ZeroDesktop.tsx) uses the dashboard preview from ~/ZERO. [ZeroCore.tsx](src/ZeroCore.tsx) adapts its seeded particle renderer to the Remotion frame clock. The Cedar deadline, export notification and weekly update are illustrative examples. The film does not access private project memory or run desktop tasks.

[ZeroContinent.tsx](src/ZeroContinent.tsx) presents a fictional bridge commission as a design preview. The arch drawing illustrates the handoff between communities. The camera footage was rendered from the four realm models in ~/Documents/zero-continent-rpg/assets/models. The renderer uses the flattened GLB layout from that package. It does not need a running simulation backend.

### Optional media regeneration

The MP4 source shots and instrumental audio are included. To change camera paths, edit the shots list in [continent.py](scripts/continent.py) and run `python3 scripts/continent.py` with ModernGL, Pillow, NumPy, FFmpeg and EGL available. Pass shot numbers to regenerate selected shots, for example `python3 scripts/continent.py 0 7`. To regenerate the original scores, run `python3 scripts/zero_music.py` with NumPy and FFmpeg.

## Five project promos

Each composition runs for 30 seconds at 1920 × 1080 and 30 fps. [Spot.tsx](src/Spot.tsx) sets the scene timing. The media in public/promo/series includes the four supplied images from Promotional video/img assets and project photos and cover art from the linked repositories.

| Composition | Source and demonstration |
| --- | --- |
| [OpportuNet](src/OpportuNet.tsx) | [Company Website](https://github.com/OpportuNet/Company-Website) provides the sample jobs, pay and qualifications. These listings illustrate the search flow. |
| [BooKeeper](src/BooKeeper.tsx) | [Files](https://github.com/BooKeeper-IT41/Files) provides the covers and bookstore workflow. The order is illustrative. |
| [SmartSedimentSense](src/Sediment.tsx) | [Smart Sediment Monitoring](https://github.com/Smart-SedimentSense-Buoy/Smart-Sediment-Monitoring) informs the simulated readings and alert. The blueprint comes from the supplied images. |
| [BluCarb](src/BluCarb.tsx) | [BluCarb](https://github.com/KPR-HACKATHON/BluCarb) and both supplied screenshots show demo sites. The comparison uses sample carbon estimates. |
| [SagipAni](src/SagipAni.tsx) | [Sagip-Ani](https://github.com/Sagip-Ani/Sagip-Ani-Waste-to-Worth-Exchange) provides the farm photos and exchange workflow. The pickup request is an example. |

Run from reel/ to rebuild the five videos. The instrumental tracks are included. To regenerate them separately, run `python3 scripts/score.py series` with NumPy and FFmpeg available.

```sh
for id in OpportuNet BooKeeper SmartSedimentSense BluCarb SagipAni; do
  npx remotion render "$id" "../Promotional video/${id}_Promotional_Rebuild.mp4" --concurrency=1 --crf=17 --x264-preset=veryfast --jpeg-quality=95 --disallow-parallel-encoding
done
```

## TRL Assessment Tool

[TRLAssessment.tsx](src/TRLAssessment.tsx) illustrates Team Hayag’s APCTT assessor. The example on page 8, the sensor measurements and the chart are fictional. The sequence explains how a reviewer can distinguish lab evidence from a plan for field trials. It does not show live inference or an organizer score. No submission archives, participant credentials or reports are needed for rendering.

From reel/, use `python3 scripts/score.py TRL` to regenerate the music if needed. The 30-second master uses the following command.

```sh
npx remotion render TRLAssessment "../Promotional video/TRLAssessment_Promotional_Rebuild.mp4" --concurrency=1 --crf=17 --x264-preset=veryfast --jpeg-quality=95
```
