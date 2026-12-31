import rehypeExternalLinks from "rehype-external-links";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { remark } from "remark";
import html from "remark-html";
import remarkRehype from "remark-rehype";

export default async function markdownToHtml(markdown: string) {
	const result = await remark()
		.use(remarkRehype)
		.use(rehypeHighlight) // highlight code blocks
		// open external links in a new tab, relative links stay in the same one
		.use(rehypeExternalLinks, {
			target: "_blank",
			rel: ["noopener", "noreferrer"],
		})
		.use(rehypeStringify)
		.process(markdown);

	return result.toString();
}
