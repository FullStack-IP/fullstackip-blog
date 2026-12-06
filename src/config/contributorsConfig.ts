import type { ContributorsConfig } from "../types/contributorsConfig";

// ============================================================================
// 贡献者统计页配置 - 对应页面 /contributors/
// Contributors Page Configuration
// ============================================================================
export const contributorsConfig: ContributorsConfig = {
	// 统计的 GitHub 仓库，格式为 owner/repo
	// 贡献者列表、头像与提交数在构建时从 GitHub API 拉取；
	// 未配置 GITHUB_TOKEN 环境变量时受匿名限流，拉取失败页面会降级为「暂无数据」提示
	repo: "FullStack-IP/fullstackip-blog",

	// GitHub 用户名 → 文章 frontmatter 里的 author 署名
	// 用于把每位贡献者与他创作的文章对应起来
	// 未在此配置的贡献者，默认按「署名与 GitHub 用户名相同」匹配
	members: {
		"rice-awa": "Fullstack",
	},
};
