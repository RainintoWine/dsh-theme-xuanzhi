/**
 * 宋律·宣纸 —— host face.
 *
 * 颜色走 ctx.theme.overrideTokens()，样式层是客户端注入的 <style>，
 * 宿主这一侧不需要注册设置命名空间，也不需要读写配置，所以只有一个空 apply。
 */
export function apply() {}
