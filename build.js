import * as esbuild from "esbuild";
import { copy } from "esbuild-plugin-copy";

const isWatch = process.argv.includes("--watch");

const config = {
  entryPoints: ["src/ts/main.ts"],
  bundle: true,
  outfile: "public/js/bundle.js",
  sourcemap: true,
  minify: false,
  target: ["es2022"],
  platform: "browser",

  plugins: [
    copy({
      assets: [
        {
          from: ["./src/index.html"],
          to: ["./public"]
        },
        {
          from: ["./src/assets/**/*"],
          to: ["./public/assets"]
        }
      ]
    })
  ]
};

async function build() {
  if (isWatch) {
    const ctx = await esbuild.context(config);
    await ctx.watch();
    console.log("👀 Watching for changes...");
  } else {
    await esbuild.build(config);
    console.log("⚡ Build successful");
  }
}

build();