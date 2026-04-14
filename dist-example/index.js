import { __webpack_require__ } from "./rslib-runtime.js";
import * as __rspack_external__parse_e428c1be from "./parse.js";
import * as __rspack_external__quote_f655e3bc from "./quote.js";
__webpack_require__.add({
  "./node_modules/shell-quote/index.js"(
    __unused_rspack_module,
    exports,
    __webpack_require__
  ) {
    exports.quote = __webpack_require__("./quote");
    exports.parse = __webpack_require__("./parse");
  },
  "./parse"(module) {
    module.exports = __rspack_external__parse_e428c1be;
  },
  "./quote"(module) {
    module.exports = __rspack_external__quote_f655e3bc;
  },
});
const singleComment = Symbol("singleComment");
const multiComment = Symbol("multiComment");
const stripWithoutWhitespace = () => "";
const stripWithWhitespace = (string, start, end) =>
  string.slice(start, end).replace(/[^ \t\r\n]/g, " ");
const isEscaped = (jsonString, quotePosition) => {
  let index = quotePosition - 1;
  let backslashCount = 0;
  while ("\\" === jsonString[index]) {
    index -= 1;
    backslashCount += 1;
  }
  return Boolean(backslashCount % 2);
};
function stripJsonComments(
  jsonString,
  { whitespace = true, trailingCommas = false } = {}
) {
  if ("string" != typeof jsonString)
    throw new TypeError(
      `Expected argument \`jsonString\` to be a \`string\`, got \`${typeof jsonString}\``
    );
  const strip = whitespace ? stripWithWhitespace : stripWithoutWhitespace;
  let isInsideString = false;
  let isInsideComment = false;
  let offset = 0;
  let buffer = "";
  let result = "";
  let commaIndex = -1;
  for (let index = 0; index < jsonString.length; index++) {
    const currentCharacter = jsonString[index];
    const nextCharacter = jsonString[index + 1];
    if (!isInsideComment && '"' === currentCharacter) {
      const escaped = isEscaped(jsonString, index);
      if (!escaped) isInsideString = !isInsideString;
    }
    if (!isInsideString)
      if (isInsideComment || currentCharacter + nextCharacter !== "//")
        if (
          isInsideComment === singleComment &&
          currentCharacter + nextCharacter === "\r\n"
        ) {
          index++;
          isInsideComment = false;
          buffer += strip(jsonString, offset, index);
          offset = index;
          continue;
        } else if (
          isInsideComment === singleComment &&
          "\n" === currentCharacter
        ) {
          isInsideComment = false;
          buffer += strip(jsonString, offset, index);
          offset = index;
        } else if (
          isInsideComment ||
          currentCharacter + nextCharacter !== "/*"
        ) {
          if (
            isInsideComment === multiComment &&
            currentCharacter + nextCharacter === "*/"
          ) {
            index++;
            isInsideComment = false;
            buffer += strip(jsonString, offset, index + 1);
            offset = index + 1;
            continue;
          } else if (trailingCommas && !isInsideComment) {
            if (-1 !== commaIndex) {
              if ("}" === currentCharacter || "]" === currentCharacter) {
                buffer += jsonString.slice(offset, index);
                result += strip(buffer, 0, 1) + buffer.slice(1);
                buffer = "";
                offset = index;
                commaIndex = -1;
              } else if (
                " " !== currentCharacter &&
                "\t" !== currentCharacter &&
                "\r" !== currentCharacter &&
                "\n" !== currentCharacter
              ) {
                buffer += jsonString.slice(offset, index);
                offset = index;
                commaIndex = -1;
              }
            } else if ("," === currentCharacter) {
              result += buffer + jsonString.slice(offset, index);
              buffer = "";
              offset = index;
              commaIndex = index;
            }
          }
        } else {
          buffer += jsonString.slice(offset, index);
          offset = index;
          isInsideComment = multiComment;
          index++;
          continue;
        }
      else {
        buffer += jsonString.slice(offset, index);
        offset = index;
        isInsideComment = singleComment;
        index++;
      }
  }
  const remaining =
    isInsideComment === singleComment
      ? strip(jsonString, offset)
      : jsonString.slice(offset);
  return result + buffer + remaining;
}
const shell_quote = __webpack_require__("./node_modules/shell-quote/index.js");
const src_stripJsonComments = (command) => stripJsonComments(command);
const parseShellCommand = (command) => (0, shell_quote.parse)(command);
export { parseShellCommand, src_stripJsonComments as stripJsonComments };
