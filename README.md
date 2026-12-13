# Sean Webster's professional portfolio

GitHub Pages: https://retsbew3.github.io/portfolio/

This is a static website. There is no installation or build step. GitHub Pages serves the files from the root of `main`.

## Finish the page

1. Open `portfolio-config.js` on GitHub and choose **Edit** (the pencil).
2. Paste the public or unlisted video URLs between the quotation marks:
   - `beforeAfter`: your combined before-and-after demonstration.
   - `codeReview`: your original code review.
3. Fill in the four project links:
   - `originalSource`: a publicly accessible location for the original source.
   - `originalDownload`: your original project ZIP or another public download.
   - `enhancedSource`: a publicly accessible location for the enhanced source.
   - `enhancedDownload`: your enhanced project ZIP or another public download.
4. Commit the changes to `main`. GitHub Pages will update automatically.
5. Open the published site while signed out and check every video, project link, and Word download.

Keep quotation marks, commas, and braces in place. Leave a value empty to retain its labeled placeholder. An example video setting is `beforeAfter: "https://youtu.be/YOUR_VIDEO_ID"`; replace the entire URL with your own. No demo URLs are supplied by default.

The website supports YouTube, Vimeo, and direct `.mp4`, `.webm`, or `.ogv` video links. Other video-hosting links are presented as watch links. Enable captions on hosted videos where available. Directly hosted videos can use optional WebVTT caption URLs in `captions`. For large videos and project archives, use appropriate external hosting and paste the link here.

Project links can also be relative paths. For example, after adding your original archive to `downloads/original-project.zip`, set `originalDownload` to `"downloads/original-project.zip"`. Relative paths work under the `/portfolio/` GitHub Pages project URL.

An original source repository was private when this page was prepared. Do not treat an owner-only working link as proof that visitors can access it. Supply a public source location or public source archive; the page does not change repository visibility.

## Make small text edits

Edit `index.html` for the introduction, narrative wording, captions, and project descriptions. The major sections have stable IDs:

| Section | ID |
| --- | --- |
| Professional self-assessment | `about` |
| Project overview | `capstone` |
| Before-and-after video | `demonstration` |
| Software design narrative | `design` |
| Algorithms narrative | `algorithms` |
| Database narrative | `databases` |
| Original code review | `code-review` |
| Project and document downloads | `downloads` |

The page's appearance is in the `<style>` block near the top of `index.html`. Video and project-link behavior is in `portfolio.js`; routine finalization only needs `portfolio-config.js`.

The self-assessment appears first as readable page text. All three enhancement narratives are also readable on the page. Matching Word versions are in `downloads/`. Their original milestone cover information is retained; duplicated ending sections in the supplied self-assessment have been removed, and the narratives have received small final wording corrections. If you make substantive text changes, update the corresponding Word copy too.

## Final submission

The page remains a draft until the two videos and four project links are supplied. Word downloads are already included. Review your introduction, the AI-assistance acknowledgment, and the narratives in your own voice before submission. Submit the required static course files separately along with the GitHub Pages URL; publishing this page does not submit your assignment.

Keep code-review material distinct from the final demonstration: the review explains the original code and enhancement plan; the demonstration shows the completed editor.

## Verification performed during preparation

The preparation checks cover local navigation and download targets, document-text consistency, responsive layout, and video/link configuration behavior. The final video streams and project URLs need checking after they are added.
