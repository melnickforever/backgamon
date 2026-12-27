export function getBasePath(env = process.env) {
  if (env.GITHUB_ACTIONS !== "true") {
    return "";
  }

  const repositoryName = env.GITHUB_REPOSITORY?.split("/")[1];
  return `/${repositoryName || "backgamon"}`;
}
