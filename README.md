# Website

This website is viewable at [dashellfinn.me](https://dashellfinn.me).

If you make your own website from this source code, great! Go nuts!

## Run locally

From the repository root, run a static file server with Python. The site has no build step or npm install.

```sh
python -m http.server 8080 --bind 0.0.0.0
```

Open [localhost:8080](http://localhost:8080).

## Where to edit

| File | What it contains |
| --- | --- |
| `index.html` | Homepage content, including the `intro-block`, About Me, projects, experience, skills, contact, and footer. The browser can display this content before JavaScript runs. |
| `scripts/index.js` | Homepage scrolling, navigation between the homepage and writeups, and URL handling. It reuses the homepage markup from `index.html` when Vue mounts. |
| `scripts/index.css` | Homepage styles, layout, and transitions between views. |
| `scripts/writeups.js` and `scripts/writeups.css` | Writeup content, expand and collapse behavior, image loading, and styles. The writeup JavaScript loads on demand. |
| `scripts/entry.js` | Bundled Vue and Nuxt runtime, app startup, and deferred loading of the 3D scene. |
| `scripts/scene.js` | Bundled Three.js and the custom forest scene, including the camera, path, foliage, and leaves. Search for `class ThreeScene` to find the site-specific scene code. |
| `scripts/vue.js` | Helper for managing page metadata. |
| `images/`, `fonts/`, and `resume.pdf` | Images, local Poppins fonts, and the linked résumé. |
| `_payload.json` | Empty static Nuxt payload for the homepage. |

## 3D rendering

The 3D scene loads separately after the page can paint. The renderer holds a still frame while the writeups view is open and resumes animating when you return to the homepage. In `scripts/scene.js`, `_getPixelRatio()` caps canvas resolution at 1.5 times the CSS size per axis, and `addLeafFall()` sets the falling-leaf count to 500 below 900 CSS pixels wide and 1,000 on wider screens.