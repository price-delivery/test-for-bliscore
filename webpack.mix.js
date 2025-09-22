const mix = require('laravel-mix');
require('laravel-mix-polyfill');

if (mix.inProduction()) {
    mix.version();
}


mix.setPublicPath('assets/dist')
    .setResourceRoot('/assets/dist');

mix.autoload({
    jquery: ['$', 'jQuery'],
});

// Compile assets
mix.js('assets/js/app.js', 'app.js')
    .less('assets/less/style.less', 'style.css')
    .polyfill({
        enabled: true,
        useBuiltIns: "usage",
        targets: "> 0.5%, last 2 versions, not ie < 11, not dead"
    });