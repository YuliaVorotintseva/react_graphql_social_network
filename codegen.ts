import { type CodegenConfig } from "@graphql-codegen/cli";

import { URI } from "./src/shared/config/env";

const config: CodegenConfig = {
  schema: URI,
  documents: ["src/**/*.gql"],
  generates: {
    "./src/__generated__/": {
      preset: "client",
      presetConfig: {
        gqlTagName: "gql",
      },
    },
    "./src/shared/types/api-types.ts": {
      plugins: [
        "typescript",
        "typescript-operations",
        "typescript-react-apollo",
      ],
    },
  },
  overwrite: true,
  ignoreNoDocuments: true,
};

export default config;
