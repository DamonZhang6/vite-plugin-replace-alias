const REG_REPLACE_ALIAS =
  /(?:import\s*(?:[\w*{}\n\r\t, ]+ from\s*|\((?:.*))?)[`'"]@([^`'"]+)[`'"]\)?|(?:(?:require|url)\s*\([`'"]?|src\s*=\s*[`'"])@([^`'"\)]+)[`'"]?\)?/g;

// 解析别名路径
const pathCache = {};
const resolveAlias = (alias, prefix, matchReg) => {
  if (typeof alias !== 'string') return `@${alias}`;

  if (pathCache[alias]) return pathCache[alias];

  let resolvedPath = `@${alias}`;

  if (matchReg.test(alias)) resolvedPath = `${prefix}${alias}`;

  pathCache[alias] = resolvedPath;

  return resolvedPath;
};

const replaceCode = (code, prefix, matchReg) => {
  if (typeof code !== 'string') return code;

  return code.replace(REG_REPLACE_ALIAS, (match, pathAlias1, pathAlias2) => {
    const pathAlias = pathAlias1 || pathAlias2;
    const resolvedPath = resolveAlias(pathAlias, prefix, matchReg);

    return match.replace(`@${pathAlias}`, resolvedPath);
  });
};

/**
 * 通过路径匹配替换引用别名
 * @param {object} config 配置参数
 * @param {string} [config.path='test'] 用于区分匹配的路径,默认值'test'
 * @param {string} [config.prefix='@test'] 用于替换alias的前缀,默认值'@test'
 * @param {RegExp} [config.matchReg] 匹配alias的正则,默认值 /^(?:api|assets|views|\/)/
 * @returns
 */
export default function customAliasPlugin({
  path = 'test',
  prefix = '@test',
  matchReg = /^(?:api|assets|views|\/)/,
} = {}) {
  return {
    name: 'vite-plugin-replace-alias',
    transform(code, id) {
      if (/\.(js|jsx|vue|ts|tsx)$/.test(id) && id.includes(path)) code = replaceCode(code, prefix, matchReg);

      return { code };
    },
  };
}
