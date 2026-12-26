# Totality

A total solar eclipse you control. You stand on a snowy ridge above a sea of clouds, pull the Moon across the Sun, and the shadow arrives.

**[Watch it here](https://dahmounmiriam.github.io/totality/)**, with the sound on

![The Sun hidden behind the Moon, its white corona over a sea of clouds, and two people on a snowy ridge](preview.jpg)

- The light drains away, the last bead of Sun flashes like a diamond, stars come out, and sunset glows all along the horizon.
- Look closer during totality to see the loops of the Sun's magnetic field, the pink prominences at its edge, and the faint seas on the dark side of the Moon.
- Everything is calculated live: no photos, no 3D models, no recordings, no libraries. The sound is made in the browser too.

On 2 August 2027 it happens for real. The Moon's shadow will run from Cádiz to Tangier, Sfax, Luxor and Mecca, and near Luxor the Sun stays hidden for 6 minutes 23 seconds.

Never look at the partial phases of a real eclipse without certified eclipse glasses. Here you can stare as long as you like.

## Controls

Open the page above, or download `index.html` and open it. It needs a browser with WebGL 2 and nothing to install.

| | |
| --- | --- |
| Drag, or left and right arrows | move the Moon |
| Scroll, pinch, or up and down arrows | look closer |
| Double-click | zoom in or out |
| Space | pause or carry on |

If your device asks for reduced motion, the scene starts still, in totality.

## How it works

It is one file, `index.html`, written in plain JavaScript and WebGL 2.

| | |
| --- | --- |
| Sky | Sunlight is scattered through the air, and at each step the page works out how much of the Sun the Moon still covers from there. The sunset ring and the moving shadow come out of that. |
| Corona | A magnetic field is built from eleven harmonics and made to run straight out past 2.35 Sun radii. Each pixel follows its field line down to the surface and takes its brightness from there. |
| Clouds | A volume of 3D noise, lit by the Sun, the sky and the corona, and shaded by the mountains. |
| Mountains | Generated once at the start, with gullies carved down the slopes. |
| Sound | Wind, strings, a small choir and bells, made with the Web Audio API and led by the light. |

Some things are artistic licence: the Sun is drawn far larger than in a real sky, the shadow is narrower than a real one, and the horizon colours are warmed.

## Scripts

`npm i puppeteer-core`, then `node tools/test.mjs` uses every control and measures the sound, `node tools/snap.mjs` draws chosen moments, and `node tools/perf.mjs` reports frame times. They need Chrome.
