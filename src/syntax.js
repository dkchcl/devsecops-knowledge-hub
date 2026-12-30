import { common } from 'lowlight'
import powershell from 'highlight.js/lib/languages/powershell'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
// Small Terraform/HCL grammar for common declarations, comments and literals.
function hcl(hljs) {
  return {
    name: 'HCL',
    aliases: ['terraform', 'tf'],
    keywords: {
      keyword: 'terraform resource data provider variable output locals module moved import check lifecycle dynamic for_each count for in if',
      literal: 'true false null',
      type: 'string number bool list map set object tuple any'
    },
    contains: [
      hljs.HASH_COMMENT_MODE, hljs.C_LINE_COMMENT_MODE, hljs.C_BLOCK_COMMENT_MODE,
      hljs.QUOTE_STRING_MODE, hljs.NUMBER_MODE,
      {className:'attribute', begin:/[A-Za-z_][\w-]*(?=\s*=)/},
      {className:'built_in', begin:/\b(?:var|local|each|count|path|terraform|self)\b(?=\.)/}
    ]
  }
}
function kusto(hljs) {
  return {
    name: 'Kusto Query Language', aliases: ['kql'],
    keywords: 'where project extend summarize by order sort asc desc take limit count join let distinct render union and or not',
    contains: [hljs.C_LINE_COMMENT_MODE, hljs.QUOTE_STRING_MODE, hljs.APOS_STRING_MODE, hljs.NUMBER_MODE]
  }
}
export const highlightOptions = { languages: { ...common, hcl, kusto, powershell, dockerfile } }
