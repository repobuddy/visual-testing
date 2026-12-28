import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,C as n,b as r,w as i,y as a}from"./iframe-BQo8CHX8.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Reviewing Failures with Agents`}),`
`,c.jsx(t.h1,{id:`reviewing-failures-with-agents`,children:`Reviewing Failures with Agents`}),`
`,c.jsx(t.p,{children:`When an image snapshot fails, a coding agent often opens the baseline and the result and compares them.
Images are the most expensive input an agent reads.
This page shows what each view costs and the order in which an agent should look.`}),`
`,c.jsx(t.p,{children:`In short: read the error message, then open the review image instead of the full images.
When the message says the review image is not cropped, open the Actual or Difference image instead: they cost less.`}),`
`,c.jsx(t.h2,{id:`what-a-failure-gives-you`,children:`What a failure gives you`}),`
`,c.jsxs(t.p,{children:[`A failed `,c.jsx(t.code,{children:`toMatchImageSnapshot`}),` throws a message like this:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`Snapshot \`button/primary\` mismatched

Expected image to match but was differ by 133 pixels.

Options:    failureThreshold: 0 pixels
            comparisonMethod: pixel

Expected:   ./__vis__/linux/__baselines__/button.stories.tsx/primary.png
Actual:     ./__vis__/linux/__results__/button.stories.tsx/primary.png
Difference: ./__vis__/linux/__diffs__/button.stories.tsx/primary.png
Changed:    1 region: 106x37 at (0,0)
Review:     ./__vis__/linux/__diffs__/button.stories.tsx/primary.review.png (baseline, result, diff of each region)
`})}),`
`,c.jsxs(t.p,{children:[`When the two images have different sizes, the message also says
`,c.jsx(t.code,{children:`The image size changed from 1280x720 to 333x720.`})]}),`
`,c.jsx(t.p,{children:`The message is text and costs little.
It tells the agent how much changed, whether the layout changed size, where each changed region is, and where the images are.`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Changed:`}),` line lists each changed region as `,c.jsx(t.code,{children:`<width>x<height> at (<x>,<y>)`}),`.
The plugin finds the changed pixels, grows them by 16 px, and turns each connected area into one region.
Anti-aliasing differences are not counted.`]}),`
`,c.jsx(t.p,{children:`The review image places, for each region, the Expected crop, the Actual crop, and a diff crop next to each other.
The diff crop shows the baseline in gray at full contrast with the changed pixels in red,
so small text in the changed area stays readable.`}),`
`,c.jsxs(t.p,{children:[`Cropping does not help when the image size changed, there are more than 5 regions,
the regions cover more than half of the image, or no region is found.
The review image then places the whole Expected, Actual, and diff side by side, and the `,c.jsx(t.code,{children:`Review:`}),` line says why:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`Review:     ./__vis__/linux/__diffs__/button.stories.tsx/primary.review.png (baseline, result, diff of the whole image; not cropped, the image size changed)
`})}),`
`,c.jsxs(t.p,{children:[`The whole-image review is for a person browsing the `,c.jsx(t.code,{children:`__diffs__`}),` folder.
It holds three full images, so an agent spends fewer tokens on the Actual or Difference image alone.
`,c.jsx(t.code,{children:`reviewImage: 'full'`}),` writes the whole-image review for every failure.`]}),`
`,c.jsxs(t.p,{children:[`The regions are also written next to the diff, as `,c.jsx(t.code,{children:`primary.regions.json`}),`:
`,c.jsx(t.code,{children:`{ "width": 1280, "height": 720, "regions": [{ "x": 0, "y": 0, "width": 106, "height": 37 }] }`}),`.
Tools and UIs read this file to zoom to the changes; an agent gets the same data from the `,c.jsx(t.code,{children:`Changed:`}),` line.`]}),`
`,c.jsxs(t.p,{children:[`The Difference image is made by `,c.jsx(t.a,{href:`https://github.com/mapbox/pixelmatch`,rel:`nofollow`,children:`pixelmatch`}),` with its default colors:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`red pixels are pixels that changed.`}),`
`,c.jsx(t.li,{children:`yellow pixels are anti-aliasing differences. They do not count toward the failure.`}),`
`,c.jsx(t.li,{children:`gray is the baseline, faded, for context.`}),`
`]}),`
`,c.jsx(t.p,{children:`The faded baseline makes small text hard to read in the Difference image.
It shows where the change is, not always what it is.`}),`
`,c.jsx(t.h2,{id:`what-each-view-costs`,children:`What each view costs`}),`
`,c.jsxs(t.p,{children:[`Claude reads an image in 28 × 28 pixel patches, and each patch is one token:
`,c.jsx(t.code,{children:`⌈width / 28⌉ × ⌈height / 28⌉`}),`, after the image is scaled down to fit the model's limit
(2576 px on the long edge and 4784 tokens on current models).
See `,c.jsx(t.a,{href:`https://platform.claude.com/docs/en/build-with-claude/vision`,rel:`nofollow`,children:`Vision`}),` in the Claude docs.
Other models count image tokens differently, but most charge more for larger images.`]}),`
`,c.jsx(t.p,{children:`For the 1280 × 720 page above, where a 106 × 37 area changed:`}),`
`,c.jsxs(`table`,{children:[c.jsx(`thead`,{children:c.jsxs(`tr`,{children:[c.jsx(`th`,{children:`What the agent opens`}),c.jsx(`th`,{children:`Image tokens`})]})}),c.jsxs(`tbody`,{children:[c.jsxs(`tr`,{children:[c.jsx(`td`,{children:`Expected and Actual`}),c.jsx(`td`,{children:`2,392`})]}),c.jsxs(`tr`,{children:[c.jsx(`td`,{children:`Difference only`}),c.jsx(`td`,{children:`1,196`})]}),c.jsxs(`tr`,{children:[c.jsx(`td`,{children:`Review image (106 × 119)`}),c.jsx(`td`,{children:`20`})]})]})]}),`
`,c.jsx(t.p,{children:`The Difference image is the same size as each snapshot, so it always costs half of the pair.
The review image holds only the changed region, three times, so its cost follows the size of the change, not of the page.`}),`
`,c.jsxs(t.p,{children:[`Across 109 failing comparisons from this repository (see `,c.jsx(t.a,{href:`#how-this-was-measured`,children:`How this was measured`}),`):`]}),`
`,c.jsxs(`table`,{children:[c.jsx(`thead`,{children:c.jsxs(`tr`,{children:[c.jsx(`th`,{children:`What the agent opens`}),c.jsx(`th`,{children:`Full pages (66)`}),c.jsx(`th`,{children:`Components (39)`}),c.jsx(`th`,{children:`Size changed (4)`})]})}),c.jsxs(`tbody`,{children:[c.jsxs(`tr`,{children:[c.jsx(`td`,{children:`Expected and Actual`}),c.jsx(`td`,{children:`79,396`}),c.jsx(`td`,{children:`28,902`}),c.jsx(`td`,{children:`6,032`})]}),c.jsxs(`tr`,{children:[c.jsx(`td`,{children:`Difference only`}),c.jsx(`td`,{children:`39,698 (2.0× less)`}),c.jsx(`td`,{children:`14,451 (2.0× less)`}),c.jsx(`td`,{children:`4,784 (1.3× less)`})]}),c.jsxs(`tr`,{children:[c.jsx(`td`,{children:`Review image, or the fallback below when it is not cropped`}),c.jsx(`td`,{children:`667 (119× less)`}),c.jsx(`td`,{children:`350 (83× less)`}),c.jsx(`td`,{children:`3,016 (2.0× less)`})]})]})]}),`
`,c.jsx(t.p,{children:`Three things stand out:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`The plugin wrote a cropped review image for 101 of the 109 comparisons: all 66 full pages and 35 of the 39 components.
The largest one costs 20 tokens.`}),`
`,c.jsx(t.li,{children:`It did not crop 4 components because the change covers 84% of an 86 × 36 image.
The agent opens the Difference image instead, which costs 8 tokens each.`}),`
`,c.jsx(t.li,{children:`It did not crop all 4 size changes. The Difference image is padded to the larger image and most of it shows the padding,
so the agent opens only the Actual image.`}),`
`]}),`
`,c.jsx(t.h2,{id:`what-the-agent-should-do`,children:`What the agent should do`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`1. Read the error message first.`}),`
It gives the pixel count, any size change, the changed regions, and the image paths.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`2. Open the review image.`}),`
For each region, it shows Expected, Actual, and the changed pixels in red, side by side.
Do not open the full Expected, Actual, or Difference images unless the review image leaves the question open.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`3. If the message says the review image is not cropped, read why, and open one full image instead.`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`The image size changed: open only the Actual image.
A size change means the layout changed, and the Actual image shows the new layout.`}),`
`,c.jsx(t.li,{children:`Too many regions, or the regions cover most of the image: open the Difference image.
Note where the red pixels are, then open Expected and Actual only if the Difference image does not show what changed.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`4. If there is no `,c.jsx(t.code,{children:`Review:`}),` line, the review image is turned off (`,c.jsx(t.code,{children:`reviewImage: false`}),`).`]}),`
The `,c.jsx(t.code,{children:`Changed:`}),` line still gives each region.
Crop Expected and Actual to those regions with any image tool the environment has, and open the crops,
for example `,c.jsx(t.code,{children:`magick primary.png -crop 106x37+0+0 +repage primary.crop.png`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`5. Decide what the change is.`}),`
Update the baseline (run the tests with `,c.jsx(t.code,{children:`-u`}),`) only when the change is what the task intended.
If the content is the same and only the edges of text or shapes differ, it is rendering drift
(fonts, operating system, browser). Report it instead of updating the baseline.
Anything else is a regression to fix or report.`]}),`
`,c.jsx(t.h2,{id:`add-it-to-your-agent-instructions`,children:`Add it to your agent instructions`}),`
`,c.jsxs(t.p,{children:[`Paste this into your `,c.jsx(t.code,{children:`AGENTS.md`}),`, `,c.jsx(t.code,{children:`CLAUDE.md`}),`, or similar file:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-md`,children:`## Image snapshot failures

When a \`toMatchImageSnapshot\` assertion fails:

1. Read the error message first. It gives the pixel difference, any size change,
   the changed regions (\`Changed:\`), and the image paths.
2. Open the review image (\`Review:\`), not the full images.
   For each region it shows Expected, Actual, and the changed pixels in red.
3. If the message says the review image is not cropped:
   - the image size changed: open only the Actual image.
   - otherwise: open the Difference image. Red pixels changed.
     Yellow pixels are anti-aliasing and do not count.
4. Update the baseline (\`-u\`) only when the change is what the task intended.
   Report anything else.
`})}),`
`,c.jsx(t.h2,{id:`turning-the-review-image-off`,children:`Turning the review image off`}),`
`,c.jsxs(t.p,{children:[`The review image is on by default.
Set `,c.jsx(t.code,{children:`reviewImage: false`}),` in `,c.jsx(t.a,{href:`https://github.com/repobuddy/visual-testing/blob/main/packages/vitest-plugin-vis/src/config/vis.mdx`,rel:`nofollow`,children:c.jsx(t.code,{children:`vis()`})}),`
or in a `,c.jsx(t.code,{children:`toMatchImageSnapshot()`}),` call to not write it.
The regions file and the `,c.jsx(t.code,{children:`Changed:`}),` line are still written.`]}),`
`,c.jsx(t.h2,{id:`how-this-was-measured`,children:`How this was measured`}),`
`,c.jsx(t.p,{children:`The image pairs come from this repository's committed baselines:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`116 tests that have both a `,c.jsx(t.code,{children:`linux`}),` and a `,c.jsx(t.code,{children:`win32`}),` baseline.
The Linux image is the baseline and the Windows image is the result.
107 of them differ, mostly in how text is rendered.`]}),`
`,c.jsx(t.li,{children:`2 baselines that a commit changed in place, where the image size changed.`}),`
`]}),`
`,c.jsx(t.p,{children:`The groups in the table are: size changed, when the two images differ in size;
full pages, 1280 px wide; and components, everything else.`}),`
`,c.jsx(t.p,{children:`For each pair, the script pads both images to the same size, as this plugin does,
and runs the plugin's own code to compare them with default options,
find the changed regions, decide whether to crop the review image, and build the cropped one.
It then computes the token cost of each view with the formula above.
The 9 identical pairs are left out.`}),`
`,c.jsx(t.p,{children:`To reproduce, run from the repository root:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`node scripts/measure_diff_tokens.mjs . <out-dir>
`})}),`
`,c.jsxs(t.p,{children:[`It writes `,c.jsx(t.code,{children:`results.json`}),` and every image it measured, with the review images and region files, to `,c.jsx(t.code,{children:`<out-dir>`}),`.
See `,c.jsx(t.a,{href:`https://github.com/repobuddy/visual-testing/blob/main/scripts/measure_diff_tokens.mjs`,rel:`nofollow`,children:c.jsx(t.code,{children:`scripts/measure_diff_tokens.mjs`})}),`.`]}),`
`,c.jsx(t.p,{children:`Limits of this measurement:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`The token counts are computed from Anthropic's published formula, not read from API usage.`}),`
`,c.jsx(t.li,{children:`It measures cost, not whether the agent reaches the right decision from each view.`}),`
`,c.jsx(t.li,{children:`Most of the changes are small text-rendering differences, and every comparison has one changed region.
A change that spreads across a page gives a larger review image, or an uncropped one.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{s as default};