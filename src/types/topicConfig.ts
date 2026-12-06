export type Topic = {
	// 路由片段：/topics/<slug>/
	slug: string;
	// 展示名称
	name: string;
	// 关联的文章标签
	tag: string;
	description: string;
	// astro-icon 图标名
	icon: string;
};

export type TopicConfig = {
	topics: Topic[];
};
