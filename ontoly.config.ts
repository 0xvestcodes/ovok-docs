import { defineOntolyConfig } from "@0xsarwagya/ontoly-cli";

export default defineOntolyConfig({
  outputDir: ".ontoly",
  plugins: [],
} satisfies Parameters<typeof defineOntolyConfig>[0]);
