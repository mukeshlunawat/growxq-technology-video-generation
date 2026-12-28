// Lets Remotion (run from Tools and downloads\growxq-remotion) resolve its packages for sources that live in this folder.
const TOOLS = process.cwd().replace(/\\/g, '/') + '/node_modules'; // run Remotion from the growxq-remotion folder
const { Config } = require(TOOLS + '/@remotion/cli/dist/config/index.js');
Config.overrideWebpackConfig((c) => ({ ...c, resolve: { ...c.resolve, modules: [TOOLS, 'node_modules'] }, resolveLoader: { ...c.resolveLoader, modules: [TOOLS, 'node_modules'] } }));
