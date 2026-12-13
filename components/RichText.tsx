import React from "react";
import { Components, TinaMarkdown, TinaMarkdownContent } from "tinacms/dist/rich-text";
import { A, H1, H2, H3, P, Strong } from "./Typography";

const components: Components<{}> = {
  h1: (props) => <H1 {...props} />,
  h2: (props) => <H2 {...props} />,
  h3: (props) => <H3 {...props} />,
  h4: (props) => <H3 {...props} />,
  h5: (props) => <H3 {...props} />,
  h6: (props) => <H3 {...props} />,
  a: (props) => <A {...props} href={props?.url} />,
  p: (props) => <P {...props} />,
  bold: (props) => <Strong {...props} />,
};

export const RichText: React.FC<{ content: TinaMarkdownContent | null | undefined }> = ({ content }) => (
  <TinaMarkdown components={components} content={content} />
);
