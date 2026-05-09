import type { CollectionEntry } from "astro:content";

export const contentTypeOptions = [
	"essay",
	"guide",
	"concept",
	"case-study",
	"field-note",
	"til",
	"opinion",
	"playbook",
] as const;

export type ContentType = (typeof contentTypeOptions)[number];

export const contentTypeLabels: Record<ContentType, string> = {
	"case-study": "Case study",
	concept: "Concept",
	essay: "Essay",
	"field-note": "Field note",
	guide: "Guide",
	opinion: "Opinion",
	playbook: "Playbook",
	til: "TIL",
};

export function formatContentType(type: ContentType | undefined) {
	return contentTypeLabels[type ?? "essay"];
}

export function getPostContentType(post: CollectionEntry<"post">) {
	return post.data.contentType ?? "essay";
}

export function getPostsByContentType(posts: CollectionEntry<"post">[], type: ContentType) {
	return posts.filter((post) => getPostContentType(post) === type);
}

export function getPostsByTags(posts: CollectionEntry<"post">[], tags: string[]) {
	const targets = new Set(tags.map((tag) => tag.toLowerCase()));
	return posts.filter((post) => post.data.tags.some((tag) => targets.has(tag.toLowerCase())));
}

export function getSeriesPosts(posts: CollectionEntry<"post">[], seriesSlug: string) {
	return posts
		.filter((post) => post.data.series?.slug === seriesSlug)
		.sort((a, b) => (a.data.series?.order ?? 999) - (b.data.series?.order ?? 999));
}
