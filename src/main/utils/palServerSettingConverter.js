const splitTopLevel = (input, delimiter) => {
  const parts = [];
  let start = 0;
  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];

    if (escaped) {
      escaped = false;
      continue;
    }

    if (quote) {
      if (character === '\\') escaped = true;
      else if (character === quote) quote = null;
      continue;
    }

    if (character === '"' || character === "'") quote = character;
    else if (character === '(') depth += 1;
    else if (character === ')') depth = Math.max(0, depth - 1);
    else if (character === delimiter && depth === 0) {
      parts.push(input.slice(start, index));
      start = index + 1;
    }
  }

  parts.push(input.slice(start));
  return parts;
};

const parseValue = (value) => {
  if (value === 'True' || value === 'False') return value === 'True';
  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value)) {
    return Number(value);
  }
  return value;
};

const palServerSettingConverter = {
  parse(input) {
    if (!input) return {};

    const trimmedInput = input.trim();
    const content =
      trimmedInput.startsWith('(') && trimmedInput.endsWith(')')
        ? trimmedInput.slice(1, -1)
        : trimmedInput;

    return splitTopLevel(content, ',').reduce((result, pair) => {
      const separatorIndex = pair.indexOf('=');
      if (separatorIndex < 1) return result;

      const key = pair.slice(0, separatorIndex).trim();
      const value = pair.slice(separatorIndex + 1).trim();
      result[key] = parseValue(value);
      return result;
    }, {});
  },
  format(inputJson) {
    if (inputJson) {
      // 初始化一個空的字符串來構建結果
      let result = '(';

      // 遍歷 JSON 對象的所有鍵值對
      const entries = Object.entries(inputJson).filter(
        ([, value]) => typeof value !== 'undefined',
      );

      entries.forEach(([key, value], index) => {
        // 轉換布爾值的表示
        if (typeof value === 'boolean') {
          value = value ? 'True' : 'False';
        }

        // 將鍵值對轉換為字符串，並添加到結果字符串
        result += `${key}=${value}`;

        // 如果不是最後一個元素，則添加逗號和空格
        if (index < entries.length - 1) {
          result += ',';
        }
      });

      // 在字符串末尾添加閉合括號
      result += ')';

      return result;
    }
  },
};
export default palServerSettingConverter;
