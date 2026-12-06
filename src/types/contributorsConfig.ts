export type ContributorsConfig = {
	// GitHub 仓库，格式为 owner/repo
	repo: string;
	// GitHub 用户名 → 文章 frontmatter 里的 author 署名
	// 未配置的贡献者按「署名与 GitHub 用户名相同」匹配
	members: Record<string, string>;
};
