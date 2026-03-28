const Koa = require('koa');
const KoaRouter = require('@koa/router');
const { koaBody } = require('koa-body');
const serve = require('koa-static');
const path = require('path');

const app = new Koa();
const router = new KoaRouter();

// 静态文件服务 - 优先于路由
app.use(serve(`${path.resolve(__dirname, '..')}/static`));

// 中间件
app.use(koaBody());

// 日志中间件
app.use(async (ctx, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  console.log(`${ctx.method} ${ctx.url} - ${ms}ms`);
});

// 路由
// router.get('/', (ctx) => {
//   ctx.body = 'Hello, Koa Server!';
// });

router.get('/api/health', (ctx) => {
  ctx.body = { status: 'ok', timestamp: new Date().toISOString() };
});

app.use(router.routes());
app.use(router.allowedMethods());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
