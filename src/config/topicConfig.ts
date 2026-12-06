import type { TopicConfig } from "../types/topicConfig";

export const topicConfig: TopicConfig = {
	topics: [
		{
			slug: "frontend",
			name: "前端",
			tag: "前端",
			description: "页面、样式、交互，以及浏览器里运行的一切。",
			icon: "material-symbols:web",
		},
		{
			slug: "backend",
			name: "后端",
			tag: "后端",
			description: "服务端、数据库、接口与部署。",
			icon: "material-symbols:dns",
		},
		{
			slug: "ai",
			name: "AI",
			tag: "AI",
			description: "大模型、Agent，以及用 AI 写代码。",
			icon: "material-symbols:neurology",
		},
		{
			slug: "mc",
			name: "MC",
			tag: "MC",
			description: "MC 相关内容。",
			icon: "material-symbols:extension",
		},
	],
};
