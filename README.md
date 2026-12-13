# Sean Webster's professional portfolio

GitHub Pages: https://retsbew3.github.io/portfolio/

This is a static website. There is no installation or build step. GitHub Pages serves the files from the root of `main`.

## Maintain the page

1. Open `portfolio-config.js` on GitHub and choose **Edit** (the pencil).
2. Paste the public or unlisted video URLs between the quotation marks:
   - `projectDemo`: a walkthrough of the completed editor (already linked).
   - `before`: the smiley face demonstration before enhancement (already linked).
   - `after`: the smiley face demonstration after enhancement (already linked).
   - `codeReview`: your original code review (already linked).
3. The four public project links are configured. Update these when publishing a new version:
   - `originalSource`: a publicly accessible location for the original source.
   - `originalDownload`: your original project ZIP or another public download.
   - `enhancedSource`: a publicly accessible location for the enhanced source.
   - `enhancedDownload`: your enhanced project ZIP or another public download.
4. Commit the changes to `main`. GitHub Pages will update automatically.
5. Open the published site while signed out and check every video, project link, and Word download.

Keep quotation marks, commas, and braces in place. Leave a value empty to retain its labeled placeholder. An example video setting is `projectDemo: "https://youtu.be/YOUR_VIDEO_ID"`; replace the entire URL with your own. All four supplied video links are configured.

The website supports YouTube, Vimeo, and direct `.mp4`, `.webm`, or `.ogv` video links. Other video-hosting links are presented as watch links. Enable captions on hosted videos where available. Directly hosted videos can use optional WebVTT caption URLs in `captions`. For large videos and project archives, use appropriate external hosting and paste the link here.

Project links can also be relative paths. For example, after adding your original archive to `downloads/original-project.zip`, set `originalDownload` to `"downloads/original-project.zip"`. Relative paths work under the `/portfolio/` GitHub Pages project URL.

The original and enhanced source folders are publicly available in `retsbew3/CS-499-Capstone` at the `final-submission` tag. Runnable Windows packages are attached to that public release. The page's source/download links are also rendered directly in its HTML so they remain usable without JavaScript.

## Make small text edits

Edit `index.html` for the introduction, narrative wording, captions, and project descriptions. The major sections have stable IDs:

| Section | ID |
| --- | --- |
| Professional self-assessment | `about` |
| Project overview | `capstone` |
| Project demo | `project-demo` |
| Smiley face before-and-after videos | `demonstration` |
| Software design narrative | `design` |
| Algorithms narrative | `algorithms` |
| Database narrative | `databases` |
| Original code review | `code-review` |
| Project and document downloads | `downloads` |

The page's appearance is in the `<style>` block near the top of `index.html`. Video and project-link behavior is in `portfolio.js`; routine finalization only needs `portfolio-config.js`.

The self-assessment appears first as readable page text. All three enhancement narratives are also readable on the page. Matching Word versions are in `downloads/`. Their original milestone cover information is retained; duplicated ending sections in the supplied self-assessment have been removed, and the narratives have received small final wording corrections. If you make substantive text changes, update the corresponding Word copy too.

## Final submission

The page provides four video slots: the project demo, the smiley face before and after demonstrations (side by side on desktop, stacked on mobile), and the original code review as the final video. All four videos are linked. All four project source/download links are configured. Word downloads are already included. Review your introduction and narratives in your own voice before submission. Submit the required static course files separately along with the GitHub Pages URL; publishing this page does not submit your assignment.

Keep code-review material distinct from the demonstrations: the review explains the original code and enhancement plan; the project demo shows the completed editor, and the two smiley face demos compare the editing workflows.

## Verification performed during preparation

The preparation checks cover local navigation and download targets, document-text consistency, responsive layout, and video/link configuration behavior. The public release contains both named Windows ZIPs, and the configured source links refer to the final submission snapshot. Check the published page after future link changes. When changing `portfolio-config.js`, also update the script version query in `index.html` so returning visitors receive the new configuration. Keep the four project-link HTML fallbacks in sync with the configuration.
