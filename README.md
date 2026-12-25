# Soham Dutta · Developer portfolio

[Explore the live portfolio](https://revvedupsoham.vercel.app) · [View my résumé](resume.pdf)

I build web applications, AI tools and gesture interfaces. This site brings together five projects, my internships and ways to reach me.

## Selected work

- **Flowdesk** tracks IT service requests from first report to resolution.
- **EvalScribe** explores handwriting recognition for exam responses.
- **DataMind** lets people query a database in plain English.
- **AuraOS** translates hand gestures into desktop controls.
- **CropConnect** models agricultural data in a relational database.

## Design and implementation

The mountain landscape shifts from sunset to night as you scroll. Native scrolling drives the page, while JavaScript eases the motion of individual layers and project cards. The About Me portrait uses CSS framing and orbital animation, with a glow that follows the sunset and night themes. The site respects reduced-motion preferences and includes a manual pause control.

## Run locally

Clone the repository and run the following from its root with Python 3 installed.

```sh
python -m http.server 4173
```

Open [localhost:4173](http://localhost:4173). The site uses static HTML, CSS and JavaScript with no build step or API keys. Deploy by serving the repository root on a static host.

## Source guide

| File | Purpose |
| --- | --- |
| index.html | Page structure, introduction and contact links |
| app.js | Project data, illustrations, internships and interactions |
| motion.js | Scroll easing, project transitions and portrait motion |
| style.css and motion.css | Layout, responsive styling, animation and reduced motion |
| resume.pdf | Downloadable résumé |

The self-hosted fonts are [DM Sans](dm-sans-LICENSE.txt) and [Space Grotesk](space-grotesk-LICENSE.txt). Their SIL Open Font License files are included.
